# PolySun Thread website (English)

A free, static English website for JIANGYIN POLYSUN CO., LTD, built with plain HTML / CSS / JavaScript.
No build step, no dependencies — works with GitHub Pages out of the box.

## Pages
- `index.html` — Home
- `products.html` — Product catalog with category filters
- `product.html?id=...` — Product detail (rendered from `js/main.js`)
- `about.html` — About us
- `news.html` — News
- `contact.html` — Contact form (opens the visitor's mail app)

All product data lives in `PRODUCTS` inside `js/main.js`. Edit it there — the catalog and detail pages update automatically.

## Deploy to GitHub Pages (free)

1. Create a GitHub account at https://github.com (if you don't have one).
2. Create a new repository named `<your-username>.github.io`, set it to **Public**, leave "Add a README" unchecked.
3. Upload all files from this folder into the repository (you can drag the whole folder onto the GitHub upload page), or use Git:
   ```bash
   cd polysun-site
   git init
   git add .
   git commit -m "Add PolySun website"
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git branch -M main
   git push -u origin main
   ```
4. In the repository, go to **Settings → Pages**.
5. Under "Build and deployment", set **Source = Deploy from a branch**, branch = `main`, folder = `/ (root)`, then Save.
6. Wait 1–2 minutes. Your site is live at `https://<your-username>.github.io`.

> A project site also works: name the repo anything (e.g. `polysun-site`) and the URL becomes `https://<your-username>.github.io/polysun-site/`.

## Notes
- The email form uses `mailto:` — it opens the visitor's email app instead of sending from the server. For a real form backend, connect a free service such as Formspree or Netlify Forms.
- Product photos are loaded from the original site (www.polysunthread.com) via the `PRODUCT_IMAGES` map in `js/main.js`. To change a photo, edit the ID in that map. To add a product, add an entry to `PRODUCTS` and an ID to `PRODUCT_IMAGES`. The `images/` folder holds local backups of the same photos.
- Content is based on www.polysunthread.com. Make sure you own or have permission to use the text and images before publishing.
