# VOLT MARKET — Multi-page Electronics Storefront Concept

VOLT MARKET is a responsive, multi-page electronics storefront concept built with semantic HTML, CSS and vanilla JavaScript. It is a portfolio/demo project, not a live retailer or production commerce service.

## Storefront pages

1. **Landing** — brand introduction, hero feature, collections and featured products.
2. **Shop** — 53 illustrative catalogue listings, category filters, live search and sorting.
3. **Product** — dedicated product detail route using `product.html?id=PRODUCT_ID`.
4. **Cart** — editable quantities, item removal and order summary.
5. **Checkout** — customer and delivery form with a simulated order confirmation.
6. **About** — the VOLT MARKET story and design principles.
7. **Contact** — a demo contact form that previews but does not send messages.
8. **Sign in / Register** — local demo profile interface; no server authentication.

## Shared storefront features

- Cart, wishlist and theme preferences persist across page navigation using browser LocalStorage.
- Four visual themes: Obsidian, Arctic, Luxe and Neo.
- Shared 53-product catalogue and local product imagery.
- Beginner-friendly JavaScript implementation using function declarations, arrays, objects, loops, conditions and DOM event properties.
- Responsive navigation and layouts.
- Accessible landmarks, skip navigation, labelled controls and reduced-motion support.
- Bootstrap 5 and Animate.css are included alongside the custom design system.

## Important demo limitations

- Product names, images, ratings, specifications and NGN prices are illustrative sample data. They are not verified listings, quotes or inventory.
- Cart, wishlist, theme and demo profile data stay in the current browser only.
- Sign-in is not secure authentication. The demo stores a profile name and email only; passwords are discarded and never verified.
- Checkout creates a local sample order. No payment is processed, order is submitted to a server, or delivery is arranged.
- The contact form only previews a demo interaction. It does not send or store messages.
- Do not enter real payment credentials or sensitive personal information.

A real commerce launch would require verified seller and product data, backend APIs, secure authentication, database persistence, server-side validation, inventory management, payment-provider integration, privacy controls and fulfilment operations.

## Run locally

Requires Node.js 20+ for verification. From the repository root:

```bash
python3 -m http.server 8100
```

Open http://localhost:8100.

## Verify

```bash
npm install
npm run verify
npx playwright install chromium
npm run test:browser
```

The Node suite checks the page architecture, catalogue integrity, local image references and demo disclosures. Playwright checks cross-page navigation, search/filtering, product details, shared cart and wishlist state, checkout, account registration and contact-form behaviour.

## JavaScript structure

- `assets/js/products.js` contains the shared 53-product catalogue.
- `assets/js/multipage.js` contains shared browser storage, product rendering, search, filters, sorting, cart, wishlist, checkout, demo account, contact form, themes and page effects.
- Both scripts load with `defer`, in that order, on all eight pages. The storefront uses classic scripts so the product catalogue is available to the main file without introducing JavaScript modules at this learning stage.

## Project structure

```text
index.html
shop.html
product.html
cart.html
checkout.html
about.html
contact.html
signin.html
assets/
  css/
    styles.css
    multipage.css
  js/
    multipage.js
    products.js
tests/
  store-utils.test.cjs
  site-structure.test.cjs
  multipage.spec.cjs
.github/workflows/ci.yml
package.json
```

## Branch workflow

Work is developed on feature branches and reviewed before merging. The default `main` branch is not changed directly. Pull requests and pushes to active feature branches run the verification workflow.
