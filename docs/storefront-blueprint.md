# VOLT MARKET — Storefront Design Blueprint

## Product direction

VOLT MARKET is a single-page storefront concept. Keep the current HTML/CSS/vanilla-JavaScript architecture: the navigation, collection sections and catalogue live on the main page, while focused shopping tasks use Bootstrap offcanvas panels and dialogs. Splitting this small demo into multiple HTML pages would add routing and state complexity without improving the current journey.

## Visual system

| Element | Default | Purpose |
| --- | --- | --- |
| Primary surface | Obsidian `#090d12` | Deep, technical canvas |
| Panels | `#101820` / `#151f29` | Layered product and control surfaces |
| Accent | `#D4FF00` | Focus, selected states and key actions |
| Primary type | Manrope | Product and editorial headings |
| Technical type | DM Mono | Labels, prices, indices and metadata |

### Theme variants

- **Obsidian:** dark graphite surfaces and Volt lime accent; default presentation.
- **Arctic:** cool light surfaces with blue accent.
- **Luxe:** warm neutral surfaces with muted bronze accent.
- **Neo:** deep violet surfaces with lavender accent.

### Layout directions

- **Obsidian Future:** dimensional hero and structured product grid.
- **Arctic Minimal:** cleaner spacing and lighter visual weight.
- **Editorial Tech:** asymmetrical collections and editorial product rhythm.

All themes and layout directions must preserve the same content, navigation and shopping behaviour.

## Page and section blueprint

| Area | Role | Required behaviour |
| --- | --- | --- |
| Announcement + header | Brand context and primary navigation | Theme, direction, search, account, wishlist, bag and responsive menu remain available. |
| Hero | Establish the brand and primary action | Four featured products, working slide controls and a direct route to the catalogue. |
| Manifesto + marquee | Explain the point of view | Motion pauses on hover/focus and respects reduced-motion preferences. |
| Collections | Provide three discovery paths | Audio, phones and computing links filter or lead into the catalogue. |
| Shop | Main product discovery surface | Six category filters, search, sorting, product details, wishlist and add-to-bag. |
| Volt standard | Explain the demo experience | Clearly label illustrative catalogue data, prices and simulated checkout. |
| Closing + newsletter | Final action | Newsletter interaction is explicitly local/demo-only; no email is sent. |
| Footer | Navigation and project disclosure | Links remain valid and demo limitations are visible. |

## Shopping interaction surfaces

- **Product details:** Bootstrap modal; sample catalogue notice is visible for every product.
- **Bag:** Bootstrap offcanvas; item quantity, removal, subtotal and checkout entry point.
- **Wishlist:** Bootstrap offcanvas; saved items can be removed or added to the bag.
- **Account:** native dialog; local browser-only demo profile.
- **Checkout:** dynamically created native dialog; simulated order only.
- **Order confirmation/history:** native dialogs backed by browser-local demo data.
- **Admin dashboard:** local demonstration only; never represent it as secure administration.

## Responsive and accessibility rules

- Preserve the 320px minimum layout width and test at 390px, 768px, 1024px and desktop widths.
- Keep navigation usable with keyboard and touch; the mobile menu must expose its expanded state.
- Every authored image needs useful alternative text and explicit dimensions where practical.
- In-page navigation targets must exist; IDs must remain unique.
- Maintain visible keyboard focus and respect `prefers-reduced-motion`.
- Product filters and search must expose empty states and keep the selected count accurate.
- Dialogs and offcanvas panels must have accessible names and close controls.

## Release acceptance checklist

- `npm run verify` passes on Node 20+.
- Chromium smoke tests cover the landing page, themes, hero, category/search, product details, wishlist, bag and simulated checkout.
- Local image and in-page link checks pass.
- Manual review confirms layout and controls at phone, tablet and desktop widths.
- No production payment, inventory, authentication, delivery or newsletter claim is made without a real backend.
- Changes remain on the redesign branch until the user has reviewed them; do not merge into `main` automatically.
