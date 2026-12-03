/* Cut’n Curl — photo loader.
   Every photo spot on the site is a named slot (data-photo="slot-name").
   Save your own photo as  images/slot-name.jpg  and it replaces the stock photo automatically.
   Add  ?photo-labels  to any page address to see the slot name on every photo. */
(() => {
  "use strict";
  const ALT = {"hero-main": "A stylist at work in the Cut’n Curl salon", "salon-front": "The entrance to Cut’n Curl salon in Sripally, Bardhaman", "salon-interior": "Inside the Cut’n Curl salon", "styling-stations": "Styling chairs and mirrors at Cut’n Curl", "men-haircut": "A men’s haircut in progress at Cut’n Curl", "ladies-hair-styling": "Ladies’ hair styling at Cut’n Curl", "facial": "A facial treatment at Cut’n Curl", "manicure": "A manicure at Cut’n Curl", "beard-trim": "A beard trim at Cut’n Curl", "hair-colour": "Hair colouring at Cut’n Curl", "hair-treatment": "A hair spa treatment at Cut’n Curl", "pedicure": "A pedicure at Cut’n Curl", "nail-art": "Nail art and extensions at Cut’n Curl", "reception": "The reception area at Cut’n Curl", "team": "The Cut’n Curl team", "stylist-at-work": "A Cut’n Curl stylist at work", "skin-closeup": "Skin care at Cut’n Curl", "tools-closeup": "Scissors, combs and clippers at Cut’n Curl", "products-shelf": "Hair and skin care products at Cut’n Curl", "happy-client": "A client with a finished look at Cut’n Curl", "team-barber": "A Cut’n Curl barber at work", "team-stylist": "A Cut’n Curl hair stylist at work", "team-skin": "A Cut’n Curl skin and beauty specialist at work", "team-nails": "A Cut’n Curl nail technician at work"};
  const imgs = [...document.querySelectorAll("img[data-photo]")];
  const labels = /[?&]photo-labels/.test(window.location.search);

  if (labels) {
    const style = document.createElement("style");
    style.textContent = ".photo-badge{position:absolute;left:8px;top:8px;z-index:60;max-width:calc(100% - 16px);padding:5px 9px;border-radius:3px;font:700 12px/1.2 system-ui,sans-serif;color:#fff;background:#b20c19;pointer-events:none}.photo-badge.is-real{background:#157347}";
    document.head.appendChild(style);
  }
  const badge = (img, text, real) => {
    if (!labels) return;
    const host = img.parentElement;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    host.querySelectorAll(":scope > .photo-badge").forEach((b) => b.remove());
    const b = document.createElement("span");
    b.className = "photo-badge" + (real ? " is-real" : "");
    b.textContent = text;
    host.appendChild(b);
  };

  let pending = imgs.length;
  const finish = () => {
    if (--pending > 0) return;
    // Hide “illustrative photos” notes once every photo on the page is a real one
    const allReal = imgs.length && imgs.every((img) => img.dataset.real === "true");
    document.querySelectorAll("[data-placeholder-note]").forEach((note) => { note.hidden = allReal; });
  };

  imgs.forEach((img) => {
    const slot = img.dataset.photo;
    badge(img, slot + ".jpg · stock photo, replace me", false);
    const probe = new Image();
    probe.onload = () => {
      img.src = "images/" + slot + ".jpg";
      img.removeAttribute("srcset");
      if (ALT[slot] && !img.hasAttribute("data-keep-alt")) img.alt = ALT[slot];
      img.dataset.real = "true";
      badge(img, slot + ".jpg · your photo", true);
      finish();
    };
    probe.onerror = () => { img.dataset.real = "false"; finish(); };
    probe.src = "images/" + slot + ".jpg";
  });
})();
