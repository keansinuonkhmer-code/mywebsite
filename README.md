# ShopCar

A responsive multi-page front-end car marketplace built with HTML, CSS, and Vanilla JavaScript.

## Live Demo
- Website: https://mywebsite-main-three.vercel.app
- Seller Contact: https://t.me/sinuonkean

## Pages & Files
- `index.html` — Main catalog, live search, price filters, saved panel, about section, and chat bot
- `detail.html` — Selected car details and cart actions
- `deals.html` — Featured car deals
- `cart.html` — Cart management and quantity/total calculation
- `script.js` — Product data, filtering, `localStorage` persistence, and dark mode sync
- `style.css` — Responsive layout, modals, drawers, and dark theme

## Features
- Search and filter cars by price (`All`, `Cheap`, `Expensive`)
- Save cars and manage cart items with `localStorage` (`cartCars`, `savedCars`, `selectedCar`, `theme`)
- Synchronized dark/light mode across pages
- Local image fallback handling (`car.jpg`)
