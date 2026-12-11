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

- Each signed-in user has a separate shopping bag and order history. Wishlist and theme preferences persist in browser LocalStorage.
- Four visual themes: Obsidian, Arctic, Luxe and Neo.
- Shared 53-product catalogue and local product imagery.
- Beginner-friendly JavaScript implementation using function declarations, arrays, objects, loops, conditions and DOM event properties.
- Responsive navigation and layouts.
- Accessible landmarks, skip navigation, labelled controls and reduced-motion support.
- Bootstrap 5 and Animate.css are included alongside the custom design system.

## Important demo limitations

- Product names, images, ratings, specifications and NGN prices are illustrative sample data. They are not verified listings, quotes or inventory.
- Cart, wishlist, theme and demo profile data stay in the current browser only.
- Login is a classroom simulation. User records and passwords are stored in browser LocalStorage and are not secure authentication. Never use real passwords or sensitive information.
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

The storefront uses small, classic JavaScript files. Every page loads the shared files in this order: `products.js`, `core.js`, `commerce.js`, then `shared.js`. Pages with interactive content load their own page script last.

- `products.js` — shared 53-product catalogue.
- `core.js` — DOM helpers, money formatting, safe HTML, browser storage, product lookup and toast notifications.
- `commerce.js` — shared product cards, cart, wishlist and cart-count functions.
- `shared.js` — header, theme and scroll-reveal behaviour.
- `landing.js` — homepage featured products and hero carousel.
- `shop.js` — catalogue search, category filters and sorting.
- `product.js` — individual product details and quantity selection.
- `cart.js` — cart rendering, quantity updates and item removal.
- `checkout.js` — demo checkout and local sample order.
- `auth.js` — classroom signup, login, logout, route protection and user-specific order history.
- `account.js` — legacy profile demo page.
- `contact.js` — contact-form preview.
- `about.js` — scroll-reveal setup for the static About page.

All scripts use classic deferred loading, so shared functions remain available to page scripts without introducing JavaScript modules at this learning stage. The About page uses a small page-specific script only to initialize its scroll-reveal effects; its content is otherwise static.

## Project structure

```text
index.html
shop.html
product.html
cart.html
checkout.html
about.html
contact.html
login.html and signup.html
assets/
  css/
    styles.css
    multipage.css
  js/
    products.js
    core.js
    commerce.js
    shared.js
    landing.js
    shop.js
    product.js
    cart.js
    checkout.js
    account.js
    contact.js
    about.js
tests/
  store-utils.test.cjs
  site-structure.test.cjs
  multipage.spec.cjs
.github/workflows/ci.yml
package.json
```

## Branch workflow

Work is developed on feature branches and reviewed before merging. The default `main` branch is not changed directly. Pull requests and pushes to active feature branches run the verification workflow.
