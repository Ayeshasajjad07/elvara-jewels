# ÉLVARA JEWELS — React + Vite

A responsive multi-page jewellery storefront practice project.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open Terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (normally http://localhost:5173/).

## Pages
Home, Shop, Product Details, Cart, About, Journal (JSONPlaceholder API), Journal Details, Contact, and 404.

## Notes
- Cart state is managed with React Context and useMemo.
- Page and product animations use Framer Motion.
- Journal posts load from JSONPlaceholder, with loading, error, and refresh states.
- Jewellery photos use remote Unsplash image URLs. Internet access is needed for these photos. If an image cannot load, a local ÉLVARA fallback image is shown.
- Contact and checkout are demonstrations only. No messages or payments are sent or processed.
