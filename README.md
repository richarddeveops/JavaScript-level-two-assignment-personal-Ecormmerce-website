# VOLT MARKET

**A responsive, multi-page e-commerce storefront built with static HTML, CSS, and vanilla JavaScript.**

VOLT MARKET is an electronics and lifestyle storefront concept created for a JavaScript Level Two assignment. It brings together account registration and login, a searchable product catalogue, user-specific shopping carts, and a simulated checkout in a consistent editorial dark interface.

This is an educational front-end demonstration. Account records, cart contents, and orders are stored in the browser. There is no production backend, real payment processing, live inventory, or fulfilment service.

## Features

- **Account registration and login:** Create a demo account and sign in using browser storage.
- **Route guards:** Protected storefront pages redirect signed-out visitors to the login page.
- **Product catalogue:** Browse 12 sample products across Electronics, Fashion, and Accessories.
- **Combined search and category filtering:** Search terms and the selected category work together.
- **Per-user shopping carts:** Each signed-in account has an isolated cart that persists in the same browser.
- **Cart management:** Review items, adjust quantities, and remove products.
- **Simulated checkout:** Review an itemized order summary with product names, quantities, unit prices, line subtotals, and the final total.
- **Order history:** Review orders saved to the current local account.
- **Bonus interactions:** Password visibility controls, product quick view, wishlist, switchable visual themes, animated feedback, responsive layouts, and reduced-motion support.
- **Custom not-found page:** A branded `404.html` page provides links back to the storefront and account login.

## Project structure

```text
volt-market/
├── index.html
├── shop.html
├── product.html
├── cart.html
├── checkout.html
├── login.html
├── signup.html
├── signin.html
├── about.html
├── contact.html
├── 404.html
├── favicon.svg
├── README.md
└── assets/
    ├── css/
    │   ├── multipage.css
    │   └── styles.css
    ├── js/
    │   ├── products.js
    │   ├── core.js
    │   ├── auth.js
    │   ├── auth-guard.js
    │   ├── commerce.js
    │   ├── shared.js
    │   ├── landing.js
    │   ├── shop.js
    │   ├── product.js
    │   ├── cart.js
    │   ├── checkout.js
    │   ├── contact.js
    │   ├── about.js
    │   └── account.js
    └── images/
        ├── accessories/
        ├── audio/
        ├── fashion/
        ├── gaming/
        ├── laptops/
        ├── smartphones/
        └── smartwatches/
```

## Run locally

Open the project folder in Visual Studio Code, right-click `index.html`, and choose **Open with Live Server**.

Alternatively, open a terminal in the project root and run:

```bash
python3 -m http.server 8100
```

Then visit [http://localhost:8100](http://localhost:8100) in your browser. Stop the server with `Ctrl + C`.

