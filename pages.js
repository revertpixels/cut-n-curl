(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // Services: highlight the tab for the menu currently in view
  const tabs = $$('.service-tabs a[href^="#"]');
  if (tabs.length && "IntersectionObserver" in window) {
    const byId = new Map(tabs.map((tab) => [tab.getAttribute("href").slice(1), tab]));
    const tabObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        tabs.forEach((tab) => tab.removeAttribute("aria-current"));
        byId.get(entry.target.id)?.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    byId.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) tabObserver.observe(section);
    });
  }

  // Services: live search across every price list
  const search = $("#serviceSearch");
  if (search) {
    const clear = $("#clearSearch");
    const status = $("#searchStatus");
    const empty = $("#noResults");
    const cards = $$(".price-card");
    const sections = $$(".price-section");
    const normalise = (text) => text.toLowerCase()
      .replace(/[’']/g, "")
      .replace(/,/g, "")
      .replace(/[^a-z0-9₹ ]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const run = () => {
      const query = normalise(search.value);
      let shown = 0;
      cards.forEach((card) => {
        const titleHit = query && normalise($("h3", card).textContent).includes(query);
        let cardShown = 0;
        $$(".price-list > div", card).forEach((row) => {
          const hit = !query || titleHit || normalise(row.textContent).includes(query);
          row.hidden = !hit;
          if (hit) cardShown += 1;
        });
        card.hidden = cardShown === 0;
        shown += cardShown;
      });
      sections.forEach((section) => {
        section.hidden = !$$(".price-card:not([hidden])", section).length;
      });
      if (empty) empty.hidden = !(query && shown === 0);
      if (status) {
        status.textContent = query
          ? (shown ? `${shown} matching service${shown === 1 ? "" : "s"} shown below.` : "No services match that search.")
          : "";
      }
    };

    search.addEventListener("input", run);
    clear?.addEventListener("click", () => {
      search.value = "";
      run();
      search.focus();
    });
  }

  // Gallery: category filter
  const filterBar = $("[data-filter-bar]");
  if (filterBar) {
    const wall = $("#galleryWall");
    const tiles = $$(".gallery-tile", wall);
    const status = $("#filterStatus");
    filterBar.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      $$("[data-filter]", filterBar).forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      const filter = button.dataset.filter;
      let count = 0;
      tiles.forEach((tile) => {
        const show = filter === "all" || tile.dataset.category === filter;
        tile.hidden = !show;
        if (show) count += 1;
      });
      wall.classList.toggle("is-filtered", filter !== "all");
      if (status) {
        status.textContent = `Showing ${count} photo${count === 1 ? "" : "s"}${filter === "all" ? "" : " in " + button.textContent.trim()}.`;
      }
    });
  }

  // Contact: enquiry form hands over to WhatsApp (not a live booking system)
  const contactForm = $("#contactForm");
  if (contactForm) {
    const note = $("#formNote");
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const data = new FormData(contactForm);
      const get = (key) => String(data.get(key) || "").trim();
      const lines = [
        "Hello Cut’n Curl, I have an enquiry.",
        "",
        `Name: ${get("name")}`,
        `Phone: ${get("phone")}`,
        get("topic") ? `About: ${get("topic")}` : "",
        get("message") ? `Message: ${get("message")}` : ""
      ].filter(Boolean);
      const url = `https://wa.me/917908518318?text=${encodeURIComponent(lines.join("\n"))}`;
      const opened = window.open(url, "_blank", "noopener,noreferrer");
      if (opened) {
        if (note) note.textContent = "WhatsApp should now be open with your message ready to send.";
        contactForm.reset();
      } else {
        window.location.href = url;
      }
    });
  }
})();
