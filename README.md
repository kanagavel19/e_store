# E-Store India

A responsive Indian marketplace-style storefront built with HTML, CSS and vanilla JavaScript ES modules.

## Features
- Modular JavaScript architecture and hash-based client-side routing
- 92-product sample catalog spanning men's, women's and kids' clothing (including men's and women's innerwear), jewellery, electronics, home, vehicle, toys, gaming, sports, books, beauty, baby, garden and pet departments
- Product prices and cart totals formatted in Indian Rupees (INR)
- Marketplace-style navigation, department shortcuts, global search and category filtering
- Product details, category filtering, search and price sorting
- Shopping cart with quantity controls and LocalStorage persistence
- Demo checkout flow (no real payments)
- Responsive layouts and lazy-loaded product images
- Accessible labels, semantic page structure and loading/error states

## Run locally
Because the app uses JavaScript modules, serve it through a local web server:
1. Extract the ZIP and open the `E-Store` folder in VS Code.
2. Install/enable the **Live Server** extension (or use any static HTTP server).
3. Right-click `index.html` and choose **Open with Live Server**.
4. Product data is included in the frontend catalog. Product photography uses remote image URLs and may require internet access; unavailable images show a local inline placeholder.

## Deploy to Vercel
1. Create a GitHub repository named `e-store`.
2. Upload all files and folders in this project to the repository root.
3. Sign in to Vercel and choose **Add New → Project**.
4. Import the `e-store` GitHub repository.
5. Framework preset: **Other**. Build command: leave empty. Output directory: `.`.
6. Deploy. Vercel will provide a public URL.
7. Test Home, Shop, product details, cart persistence and the demo checkout on the deployed URL.

## Deploy to GitHub Pages
- The `main` branch is configured to publish this static storefront through GitHub Actions.
- After the first successful **Deploy to GitHub Pages** workflow run, visit `https://kanagavel19.github.io/e_store/`.
- The workflow can also be started manually from the repository's **Actions** tab.

## Deploy to Netlify
1. Sign in to Netlify and choose **Add new site → Import an existing project**.
2. Connect GitHub and select `e-store`.
3. Build command: leave empty. Publish directory: `.`.
4. Deploy and test the generated public URL.

## Project structure
```text
E-Store/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── api.js
│   ├── cart.js
│   ├── products.js
│   ├── router.js
│   └── storage.js
└── README.md
```

## Notes
- Product catalog: `js/api.js`
- Cart is stored in the browser under `estore-cart-v1`.
- Checkout is a demonstration only; no payment gateway or backend order processing is connected.
- Product entries and prices are sample data for this educational demo.
- Before claiming production readiness, add a secure backend, authentication, server-side validation, payment provider integration, automated tests, monitoring and a privacy policy.
