# Cut’n Curl — Homepage

This ZIP contains the **homepage only** for Cut’n Curl. It combines the original black-and-red salon visual direction with a longer editorial homepage, improved readability, responsive layouts and more motion.

## Files
- `index.html` — homepage structure, SEO metadata, salon information and future-page navigation
- `style.css` — design system, responsive styling, typography, animation and reduced-motion support
- `script.js` — mobile navigation, scroll progress, reveal animations, WhatsApp appointment enquiry and gallery lightbox

## Preview
1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. Internet access is required for Google Fonts and the Unsplash images.

## This ZIP is the homepage only
The navigation is already arranged for these separate pages:
- `about.html`
- `services.html`
- `products.html`
- `gallery.html`
- `contact.html`

Those pages are intentionally **not included** in this homepage-only package. Their links will work once the corresponding page files are built and placed beside `index.html`.

## Content notes
- Business address: Sadarghat Rd, Sripally, Barabalidanga, Bardhaman, West Bengal 713103.
- Phone: +91 79085 18318.
- Monday–Thursday and Saturday–Sunday hours: 10:30 AM–9:30 PM.
- Friday hours are shown as “Please call to confirm” because the supplied Friday time was inconsistent.
- The 5.0/5 rating is presented as an early community rating supplied by the business. No review count or quotations have been invented.
- The homepage shows only a small number of price examples. The complete 92-entry price catalogue belongs on `services.html` and should retain the confirmation notes from the supplied catalogue.
- The appointment form opens WhatsApp with the visitor's details. It is an enquiry handoff, not a live booking system or confirmed appointment.
- The product section is a teaser only. It does not name or promise stock of any particular brand or product because no product inventory was supplied.

## Before launch
- Replace the text-and-scissors placeholder mark with the official salon logo.
- Replace illustrative Unsplash images with photographs of the actual salon, services and team, after confirming image rights.
- Confirm Friday opening hours and unclear catalogue wording with the salon.
- Build the separate pages listed above before publishing the complete navigation.
- Test the WhatsApp destination, phone number, map link and all prices on the final hosting domain.

## Usability fixes (v2)
Applies the 21-issue usability audit: gallery grid gap closed (SKIN tile spans two rows); type scale reduced to 10 tokens (`--fs-*`) and text colours to a small palette; sentence-case hero eyebrow and scroll hint; no text below 12px; more space above the scroll hint; consistent heading gaps; shorter Friday label; larger category-card sub-text; "View Full Service Menu" moved beside the price samples; price baselines aligned; "Visit the Gallery" aligned to the grid edge; directions link restyled to match the dividers; distinct section headings (no repeated "details"); location pin replaces the pulsing dot; tighter hours→phone gap; one "Book an Appointment" label; "Featured" badge on the Nanoplastia card; equal-weight footer links.

Not changed (needs content): the black-and-white "Ladies" card photo (#10) must be replaced with a colour photo of a person — update its `alt` text to match.

## About page (about.html)
Added `about.html` beside `index.html`. It reuses `style.css` and `script.js` (page-specific styles are in a small `<style>` block in its `<head>`), so the nav, booking modal and footer work the same way. Images are Unsplash placeholders already used elsewhere on the site; replace with real salon photos before launch.
- Friday hours are shown as "Call to confirm": the supplied record (10:30 AM – 9:30 AM) looks like a typo, so confirm with the owners before publishing.
- The 5.0/5 rating is described as an early community rating. No review count, quotes, founding date, owner or team details are stated because none were supplied.

## Inner pages (v3)
New pages: `services.html`, `products.html`, `gallery.html`, `contact.html` (plus `about.html`). They share `pages.css` and `pages.js` (service search, menu tabs, gallery filter, contact form) on top of `style.css` / `script.js`.
- **Services** reproduces all 92 catalogue prices exactly as supplied. Entries with unclear wording are marked † and listed in a "please confirm" table. Note: in the Unisex menu, Basic Manicure/Pedicure (₹800) cost more than Spa (₹600/₹700) — shown as printed; check with the salon.
- **Friday hours** are shown as "Call to confirm" everywhere until the owners confirm them.
- **Products** has no product list or brand claims (none supplied). It offers general care guides and says availability is confirmed by the salon.
- **Gallery / images** use nine Unsplash placeholders reused from the homepage; the gallery says photos are illustrative. Replace with real salon photos (and remove that note) before launch.
- **Contact form** opens WhatsApp with the message pre-filled (+91 79085 18318); it is an enquiry, not a booking system. The map is a Google Maps embed with a fallback link.
- **Fix in this version:** the earlier colour consolidation had turned 13 body-text colours on light backgrounds too pale; corrected (all dark-on-paper text is now at least 5.2:1 contrast).

## v4 — Products merged into Services, photo slots
- **products.html removed.** Its content now lives on the Services page under "Care at home" (`services.html#care-at-home`). Nav, footer and homepage links were updated.
- **Photo slots.** Every photo spot is a named slot (`data-photo="slot-name"`). Save your own photo as `images/slot-name.jpg` and `photos.js` swaps it in automatically — no code edits. Open `photo-guide.html` for the full shot list (20 slots, in priority order). Add `?photo-labels` to any page address to see which slot is where (red = stock, green = your photo).
- **More photos:** photo strips on each services menu, an "Inside the salon" strip and a team section on About, and an 18-photo gallery with a Team filter.
- The "photos are illustrative" notes hide themselves once every photo on that page is a real one.
- Homepage "Ladies" card now uses a colour photo instead of the black-and-white one.

## v5
- **Mobile quick actions moved:** the fixed bottom bar is gone. Call, WhatsApp and Book Now now sit in one row inside the hamburger menu, after Contact (`.nav-actions`, shown at ≤850px only). Tapping Book Now closes the menu and opens the booking form.
- **About page:** new "The barber’s chair" section (real men’s grooming prices from the catalogue) and a "Who to ask for" team section with four cards (barbers, hair stylists, skin & beauty, nail care). No individual names or bios are included because none were supplied; copy a `team-card` to add people later.
- **Photo slots:** now 24 (added `team-barber`, `team-stylist`, `team-skin`, `team-nails`). See `photo-guide.html`.

## v6
- Sample team profiles (4 people) and a barber mention added so no section is empty; all marked `data-sample` and listed in `SAMPLE-CONTENT.md` for replacement.
- Empty `alt` text on About-page photos filled in.
