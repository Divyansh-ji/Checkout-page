# Gront Checkout (React + Vite)

A minimal React project containing a checkout page built with plain external CSS (no Tailwind).

## Getting started

1) Install dependencies

```bash
npm install
```

2) Start the dev server

```bash
npm run dev
```

3) Open the printed local URL in your browser.

## Structure

- `src/components/CheckoutPage.jsx` – the checkout UI and logic
- `src/styles/checkout.css` – all styles (plain CSS)
- `src/App.jsx` – renders the checkout page
- `src/main.jsx` – application entry

## Notes

- The totals are computed from selected delivery and payment options using local component state.
- Replace placeholder alerts/labels with your real integrations as needed.



