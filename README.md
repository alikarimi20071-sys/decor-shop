# Clay & Cloud - handmade decor shop

Express API (Node 13 compatible) + React 18 + Tailwind 3 (Vite 2).

## Run (Node 13)
    npm install
    npm run build      # installs client deps and builds client/dist
    npm start          # http://localhost:3000

The server uses only Node 13 syntax (no `?.`/`??`). Build the client once
(any Node >= 12.2 works for Vite 2.9), then only `client/dist` + `server` are needed at runtime.

## Dev
    npm start                # API on :3000
    npm run dev:client       # Vite on :5173, proxies /api

## Use in your own Vite/Next project
Copy `client/src/components/*.jsx` and `client/src/CartContext.jsx`.
In Next, add 'use client' at the top of each component and wrap the app with CartProvider.
Orders are saved to server/orders.json. Replace the product images in client/public/images.
