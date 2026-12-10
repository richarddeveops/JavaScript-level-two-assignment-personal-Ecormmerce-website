# VOLT MARKET multi-page review map

## Public storefront routes

- `/` — landing page and featured products
- `/shop.html` — searchable, filterable catalogue
- `/product.html?id=1` — product detail route (replace `1` with a catalogue ID)
- `/cart.html` — shared shopping bag
- `/checkout.html` — simulated checkout
- `/about.html` — brand story
- `/contact.html` — demo contact interaction
- `/signin.html` — local demo sign-in and registration

## Shared browser state

The front-end stores cart rows, wishlist product IDs, theme choice and the demo profile in browser LocalStorage. This allows state to survive page navigation on the same browser. Clearing browser site data resets the demo.

## Review sequence

1. Open the landing page and use a collection link to enter the shop.
2. Filter by a department and search for a product.
3. Open a product detail page, change quantity and add it to the bag.
4. Open the cart in a separate page and change quantity or remove an item.
5. Complete the simulated checkout with fictional details.
6. Register a local demo profile and switch visual themes.
7. Submit the contact form and confirm it only displays a preview message.

No payment, authentication service, inventory API, contact delivery or fulfilment backend is connected.