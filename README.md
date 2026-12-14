# VOLT MARKET

**A responsive, multi-page e-commerce storefront built as a JavaScript Level Two assignment.**

VOLT MARKET is an electronics and lifestyle storefront demonstration. It brings together account registration and login, a searchable product catalogue, user-specific shopping carts, and a simulated checkout in a consistent editorial dark interface.

> **Project status:** Assignment/demo application. Authentication, cart data, and orders are stored in the browser. There is no production backend, real payment processing, or fulfilment service.

## Features

### Core functionality

- **User authentication:** Register and log in with a demo account. Account records are stored in browser `localStorage`.
- **Route guards:** Storefront pages check the current login state and redirect signed-out visitors to the login page. A safe return destination is preserved when possible.
- **Dynamic product catalogue:** Displays 12 sample products across Audio, Phones, Computers, Wearables, Accessories, and Fashion.
- **Combined search and category filtering:** Search terms and the selected category work together to narrow the catalogue.
- **Per-user persistent cart:** Each signed-in account has its own cart. Cart contents and quantities persist in the same browser.
- **Simulated checkout:** Collects demo checkout details, creates a local order, clears the completed cart, and displays an itemized confirmation with product names, quantities, unit prices, line subtotals, and the final total.
- **Order history:** Customers can review orders saved to their local account.

### Bonus features

- Password visibility toggle on authentication forms.
- Product quick-view modal.
- Customer order history.
- Animated authentication feedback and subtle page-entry/cart interactions.
- Responsive layouts and reduced-motion support.

## Technology stack

| Technology | How it is used |
|---|---|
| HTML5 | Semantic multi-page structure and forms. |
| CSS3 | Responsive layouts, the VOLT visual system, transitions, and interactive styling. |
| Vanilla JavaScript | Authentication flow, route checks, catalogue rendering, filtering, cart state, checkout, and order history. |
| Bootstrap 5 | CDN stylesheet included on selected pages for framework styling support. |
| Animate.css | CDN animations for restrained entrance and feedback effects. |
| Tailwind CSS | **Not currently loaded by the committed pages.** The final interface uses custom CSS and selected Bootstrap styling; Tailwind is not an active runtime dependency. |

The primary visual direction uses an editorial dark palette, including an Obsidian background (`#0B101B`) and neon-lime accent (`#D4FF00`).

## Project pages

| File | Purpose |
|---|---|
| `index.html` | Home page and featured product catalogue. |
| `404.html` | Custom VOLT MARKET not-found page for static hosting. |
| `shop.html` | Product browsing, search, and category filters. |
| `product.html` | Product details selected by URL query parameter. |
| `cart.html` | Shopping cart, quantity changes, and item removal. |
| `checkout.html` | Demo checkout and order confirmation. |
| `login.html` | Existing customer login. |
| `signup.html` | New customer registration. |
| `signin.html` | Compatibility URL that redirects to `login.html`. |
| `about.html` | About the VOLT MARKET concept. |
| `contact.html` | Demo contact form interaction. |

## Project structure

```text
volt-market/
├── index.html
├── 404.html                # Custom static-host not-found page
├── shop.html
├── product.html
├── cart.html
├── checkout.html
├── login.html
├── signup.html
├── signin.html
├── about.html
├── contact.html
├── assets/
│   ├── css/
│   │   ├── multipage.css
│   │   └── styles.css
│   ├── js/
│   │   ├── products.js       # Product catalogue data
│   │   ├── core.js           # Shared helpers and storage utilities
│   │   ├── auth.js           # Signup, login, logout, and order history
│   │   ├── auth-guard.js     # Storefront route checks
│   │   ├── commerce.js       # Product cards, cart, wishlist, quick view
│   │   ├── shared.js         # Shared header and theme behaviour
│   │   ├── landing.js        # Homepage interactions
│   │   ├── shop.js           # Search and category filtering
│   │   ├── product.js        # Product detail interactions
│   │   ├── cart.js           # Cart page rendering and controls
│   │   ├── checkout.js       # Simulated order placement
│   │   ├── contact.js        # Contact form demo
│   │   ├── about.js          # About page effects
│   │   └── account.js        # Legacy compatibility redirect
│   └── images/
│       ├── accessories/
│       ├── audio/
│       ├── fashion/
│       ├── gaming/
│       ├── laptops/
│       ├── smartphones/
│       └── smartwatches/
├── docs/
│   ├── multipage-review.md
│   └── storefront-blueprint.md
├── tests/
│   ├── multipage.spec.cjs
│   ├── site-structure.test.cjs
│   └── store-utils.test.cjs
├── .github/
│   └── workflows/
│       └── ci.yml
├── package.json
├── playwright.config.cjs
└── README.md
```

## Custom 404 page

The root-level `404.html` provides a branded not-found experience for static hosts that support custom error documents, including GitHub Pages, Netlify, and Vercel. It uses relative links to the storefront and login pages, so it also works when the project is served from a subdirectory. Preview it locally at [http://localhost:8100/404.html](http://localhost:8100/404.html).

## Run locally

You do not need a backend server to preview the storefront. Use either option below from the repository root.

### Option 1: Python local server

1. Open a terminal in the project folder.
2. Run:

   ```bash
   python3 -m http.server 8100
   ```

3. Open [http://localhost:8100](http://localhost:8100) in your browser.
4. Press `Ctrl + C` in the terminal to stop the server.

### Option 2: VS Code Live Server

1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html` and select **Open with Live Server**.
4. Use the local URL opened by the extension.

## Verification and tests

The project includes Node.js checks and Playwright browser tests. Node.js 20 or later is recommended.

Install the development dependency:

```bash
npm install
```

Run JavaScript syntax checks and the Node test suite:

```bash
npm run verify
```

Install the Playwright Chromium browser if needed, then run the browser tests:

```bash
npx playwright install chromium
npm run test:browser
```

## Demo data and security notes

- Product descriptions, images, ratings, and NGN prices are sample catalogue data, not verified stock or live offers.
- Demo account records, including passwords, are stored in browser `localStorage`. Do not use a real password or sensitive personal information.
- The route guard is a client-side navigation check, **not secure authorization**. Browser storage can be changed or bypassed. A real application needs server-side authentication and authorization.
- Cart contents and order history are local to the browser and are not synchronized across devices.
- Checkout is simulated. It does not process payments, contact a payment provider, submit an order to a server, or arrange delivery.
- The contact form is a front-end demonstration and does not send messages.

## Assignment scope

This project demonstrates multi-page HTML structure, responsive CSS, DOM manipulation, JavaScript functions, arrays and objects, form validation, browser storage, filtering, and a simulated shopping workflow. It is an educational storefront project, not a production commerce platform.
