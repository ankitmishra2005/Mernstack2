# Ankit_Task(28) — React Context API Shoe Store

A React sneaker shop that extends the previous shoe-store exercise with shared cart state using the React Context API.

## Features
- Product listing with image, name, category, description and price.
- Shared cart state using `createContext`, `useContext` and a `CartProvider`.
- Add products, increase/decrease quantity and remove products.
- Dynamic cart count and subtotal.
- Proceed to Payment navigation using React Router DOM.
- Payment page reads the same cart state from Context API.
- Back-to-shopping link so users can modify their cart.
- Credit-card form UI with basic required-field validation.
- Responsive layout.

## Run locally
1. Extract the ZIP and open the project folder in VS Code.
2. Open a terminal in that folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the localhost URL shown by Vite.

## Build
Run `npm run build`.

## Important payment note
The payment form is a front-end demonstration only. It does not connect to a payment gateway, transmit, or store card details. Use fictional sample details only. Real payment processing requires a secure backend and a compliant payment provider.

External Unsplash images and Google Fonts require an internet connection.
