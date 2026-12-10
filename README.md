# VOLT MARKET — Electronics Storefront Concept

VOLT MARKET is a responsive, single-page electronics storefront concept built with semantic HTML, CSS and vanilla JavaScript. It is a portfolio/demo project, not a live retailer or production commerce service.

## What the demo includes

- Editorial landing page with a CSS-driven four-product hero slider.
- Three collection entry points and a 53-item illustrative catalogue across six departments.
- Category filtering, live search and product sorting.
- Product detail modal with sample descriptions and specifications.
- Shopping bag with quantity controls, subtotal calculation and browser LocalStorage persistence.
- Wishlist, demo account interface, simulated checkout, order history and demo admin order-status controls.
- Four visual themes: Obsidian, Arctic, Luxe and Neo.
- Three layout directions: Obsidian Future, Arctic Minimal and Editorial Tech.
- Bootstrap 5 modal/offcanvas components, Animate.css entrances and responsive layouts.
- Keyboard focus styles, skip navigation, reduced-motion support and local image assets.

## Important demo limitations

- Product names, images, ratings, specifications and prices are illustrative sample data. They are not verified listings, quotes or inventory.
- Cart, wishlist, account and order data are stored locally in the current browser only.
- Account and admin interfaces are demonstrations, not secure authentication or access-controlled administration.
- Checkout is simulated. No payment is processed, order is submitted to a server, or delivery is arranged.
- The newsletter form only demonstrates a front-end interaction. It does not store or send an email address.
- Do not enter real payment credentials or sensitive personal information.

A real commerce launch would require verified product and seller data, backend APIs, secure authentication, database persistence, server-side validation, inventory management, payment-provider integration, privacy controls and fulfilment operations.

## Run locally

Requires a modern browser and Node.js 20+ for verification. Start a static server from the repository root:

```bash
python3 -m http.server 8100
```

Open http://localhost:8100.

## Verify

```bash
npm run verify
```

The verification suite checks JavaScript syntax, cart/catalogue utilities, document structure, in-page links, image references and product data integrity. Playwright runs Chromium smoke tests for themes, hero controls, category/search, product details, wishlist, bag, checkout and mobile navigation. For local browser tests, run `npm install`, then `npx playwright install chromium`, then `npm run test:browser`.

## Project structure

```text
index.html
assets/
  css/styles.css
  js/
    app.js
    products.js
tests/
  store-utils.test.cjs
  site-structure.test.cjs
.github/workflows/ci.yml
package.json
```

## Branch workflow

Work is developed on feature branches and reviewed before merging. The default `main` branch is not changed directly. Pull requests and pushes to active redesign branches run the verification workflow.
