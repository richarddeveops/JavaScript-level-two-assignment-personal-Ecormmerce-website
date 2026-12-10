# Volt Market — Electronics Store Demo

**Volt Market** is a responsive electronics storefront concept built with HTML, CSS and Vanilla JavaScript. It is designed as a complete frontend demonstration, with no framework or build step.

## Features

- Editorial storefront with featured collections and product cards.
- Electronics catalogue with category filtering, live search and sorting.
- Product detail dialog with specifications and ratings.
- Shopping cart with quantity controls, subtotal calculation and LocalStorage persistence.
- Wishlist saved locally in the browser.
- Demo checkout with delivery details and simulated payment options.
- Order history and a local demo admin order-status dashboard.
- Four switchable themes: Obsidian, Arctic, Luxe and Neo.
- Responsive layouts for desktop, tablet and mobile.
- Accessible labels, keyboard focus styles and reduced-motion support.

## Run locally

Requires a modern browser. For ES modules, use a local static server from the project root:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

No package installation is needed to run the storefront. Node.js 20+ is required only for the optional verification scripts.

## Verify

```bash
npm run verify
```

## Local demo data

The app stores cart, wishlist, account profile, theme choice and orders in LocalStorage using the `volt-` key prefix. Data belongs to the current browser and device. Clearing browser storage clears the demo data.

## Important limitations

- This is not a production e-commerce backend.
- Demo accounts are not secure authentication. No password is collected or stored.
- Admin controls are visible demo tools, not access-controlled administration.
- Checkout creates a simulated order only. It does not charge a card, initiate a bank transfer, or contact a courier.
- Inventory, pricing and product data are static demo content.
- Do not enter real payment credentials or sensitive personal information.

A production release would require a backend API, secure authentication, database, server-side validation, inventory controls, payment-provider integration and a delivery/fulfilment workflow.

## Architecture

```
index.html
assets/
  css/styles.css
  js/
    app.js
    store.js
    products.js
    details.js
    cart-utils.js
    checkout.js
    account-utils.js
    wishlist-utils.js
    orders.js
    admin.js
    themes.js
tests/
```

## Branch workflow

Feature branches are staged in dependency order. Each branch has its own pull request; the integration branch is the combined review target. The default `main` branch is intentionally left unchanged until review and approval.
