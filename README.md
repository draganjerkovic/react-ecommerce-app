# React Clothing Store

An online clothing store built with React and JavaScript as my final project for the Frontend JavaScript Development program at ITAcademy. Shoppers can browse women's, men's, and kids' clothing, choose sizes and colors, apply promo codes, and place orders through the Advanzia eSHOP API.

## Features

- Browse clothing by category and view product details.
- Choose a size, color, and quantity before adding an item to the cart.
- Change quantities, remove items, and keep the cart between visits using local storage.
- Apply promo codes and see the updated cart total.
- Create an account, sign in, and place an order at checkout.

## Tech Stack

- **Frontend** — React, JavaScript, and CSS
- **Routing** — React Router
- **State management** — React Context API
- **API integration** — Fetch API and Advanzia eSHOP REST API
- **Development and build** — Vite

## Getting Started

Use Node.js 20.19 or later in the 20.x series, or Node.js 22.12 or later.

```bash
git clone https://github.com/draganjerkovic/react-ecommerce-app.git
cd react-ecommerce-app
npm ci
npm run dev
```

Open the local URL shown in the terminal. On case-sensitive systems, change `/src/main.jsx` to `/src/Main.jsx` in `index.html` to match the entry filename.

The product catalog, registration, sign-in, and checkout require access to the Advanzia eSHOP API. Requests are handled in [`src/Clients/apiClient.js`](src/Clients/apiClient.js). The API specification is available in [`src/Pages/openapi.yaml`](src/Pages/openapi.yaml).

## Project Structure

| Path              | Purpose                                                                 |
| ----------------- | ----------------------------------------------------------------------- |
| `src/Pages/`      | Store pages, including the catalog, product details, cart, and checkout |
| `src/Components/` | Shared UI, including navigation, product cards, and cart items          |
| `src/Context/`    | Shared state for the cart, discounts, and selected product              |
| `src/Layout/`     | Common layout across pages                                              |
| `src/Clients/`    | API client                                                              |
| `src/css/`        | Page and component styles                                               |
| `public/images/`  | Store images and icons                                                  |

## Future Improvements

- Add an order history page for signed-in shoppers.
- Improve checkout feedback when an order fails or the API is unavailable.

## Screenshots

### Product Catalog

![Clothing catalog](screenshots/catalog.png)

### Checkout Cart

![Shopping cart](screenshots/checkout.png)
