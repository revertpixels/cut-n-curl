(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // Mobile navigation
  const menuButton = $(".menu-toggle");
  const nav = $("#primaryNav");

  function closeNav() {
    if (!menuButton || !nav) return;
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }

  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  $$(".primary-nav a, .primary-nav [data-book]").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("click", (event) => {
    if (nav?.classList.contains("open") &&
        !nav.contains(event.target) &&
        !menuButton.contains(event.target)) {
      closeNav();
    }
  });

  // Scroll progress
  const progress = $("#scrollProgress");
  let progressTicking = false;

  function updateProgress() {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
    progressTicking = false;
  }

  window.addEventListener("scroll", () => {
    if (!progressTicking) {
      window.requestAnimationFrame(updateProgress);
      progressTicking = true;
    }
  }, { passive: true });
  updateProgress();

  // Scroll reveal: elements remain visible when IntersectionObserver is unavailable.
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    revealItems.forEach((item, index) => {
      if (index % 4 === 1) item.classList.add("delay-1");
      if (index % 4 === 2) item.classList.add("delay-2");
      if (index % 4 === 3) item.classList.add("delay-3");
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Booking enquiry modal. The form opens WhatsApp with the visitor's details;
  // it does not create a confirmed appointment or write to a booking database.
  const modal = $("#bookingModal");
  const bookingForm = $("#bookingForm");
  const firstField = $('input[name="name"]', bookingForm);
  const dateField = $('input[name="date"]', bookingForm);
  let lastFocusedElement = null;

  function openBooking() {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    window.setTimeout(() => firstField?.focus(), 100);
  }

  function closeBooking() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    lastFocusedElement?.focus?.();
  }

  $$("[data-book]").forEach((button) => button.addEventListener("click", openBooking));
  $$("[data-close-modal]").forEach((button) => button.addEventListener("click", closeBooking));

  if (dateField) {
    const now = new Date();
    const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    dateField.min = localToday;
  }

  bookingForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    const formData = new FormData(bookingForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const date = String(formData.get("date") || "").trim();
    const time = String(formData.get("time") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const lines = [
      "Hello Cut’n Curl, I would like to enquire about an appointment.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      date ? `Preferred date: ${date}` : "",
      time ? `Preferred time: ${time}` : "",
      message ? `Message: ${message}` : ""
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/917908518318?text=${encodeURIComponent(lines.join("\n"))}`;
    const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    if (opened) {
      closeBooking();
    } else {
      // Fallback for browsers that block opening a new tab.
      window.location.href = whatsappUrl;
    }
  });

  // Gallery lightbox
  const lightbox = $("#lightbox");
  const lightboxImage = $("img", lightbox);
  const lightboxClose = $("#lightboxClose");
  let lightboxTrigger = null;

  function openLightbox(button) {
    const image = $("img", button);
    if (!image || !lightbox || !lightboxImage) return;
    lightboxTrigger = button;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt || "Gallery image";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lightboxImage) {
      lightboxImage.removeAttribute("src");
      lightboxImage.alt = "";
    }
    document.body.classList.remove("modal-open");
    lightboxTrigger?.focus?.();
  }

  $$("[data-lightbox]").forEach((button) => {
    button.addEventListener("click", () => openLightbox(button));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  // Shared Escape handling and minimal focus containment for dialogs.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (modal?.classList.contains("open")) closeBooking();
      if (lightbox?.classList.contains("open")) closeLightbox();
      closeNav();
    }

    const activeDialog = modal?.classList.contains("open") ? modal :
      (lightbox?.classList.contains("open") ? lightbox : null);

    if (event.key === "Tab" && activeDialog === modal) {
      const focusable = $$('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]', modal)
        .filter((item) => item.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Footer year
  const year = $("#currentYear");
  if (year) year.textContent = String(new Date().getFullYear());

  // If a future route has not been created yet, leave navigation as a normal
  // link to that page. Do not silently reroute it to a homepage section.
})();
