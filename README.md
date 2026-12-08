# Gold Standard 100% Whey — Landing Page Concept

> **Unofficial concept.** This is a portfolio design project. It is not affiliated with, sponsored by or endorsed by Optimum Nutrition. Optimum Nutrition, ON, Gold Standard, their logos and the product images belong to their respective owners and are used only as product references. Prices, the Black Friday offer and the reviews on the page are fictional: nothing is sold on this site.

A premium, responsive product landing page for Optimum Nutrition Gold Standard 100% Whey, built in French with plain HTML, CSS and JavaScript.

**Live demo:** `https://YOUR-USERNAME.github.io/gold-standard-whey-concept/` (after GitHub Pages is enabled, see below)

## Features

- **Flavour selector.** 8 flavours, each with its own pack image, short description and label data.
- **Size selector.** 2 lb and 5 lb, using the net weight and servings printed on each tub. Sizes that don't exist for a flavour are disabled.
- **Product image.** The main image always shows the selected flavour and size, with hover zoom.
- **Nutrition facts, ingredients and allergens.** They switch with the selected variant and are transcribed from the manufacturer's US labels.
- **Black Friday promotion (design demonstration).** It includes a sliding announcement bar, struck-through prices and badges. All of these are driven by a single `promo` setting in `script.js`.
- **Other sections:** a product story, an interactive label with hotspots, benefits, a usage guide, fictional sample reviews and an FAQ.
- **Responsive and accessible.**
  - The layout adapts from 360 px phones to wide desktops.
  - Flavour and size selection, the tabs and the FAQ work from the keyboard.
  - The page respects reduced-motion settings.
- **No build step.** The page is plain static files, using Tailwind CSS from its CDN plus custom CSS.

## Tech stack

| Part | Choice |
| --- | --- |
| Markup | HTML5 (French, `lang="fr"`) |
| Styling | Tailwind CSS Play CDN + `styles.css` |
| Scripts | Vanilla JavaScript (`script.js`, no dependencies) |
| Fonts | Google Fonts (Anton, Manrope, Instrument Serif, JetBrains Mono) |
| Hosting | GitHub Pages (static) |

## Project structure

```
.
├── index.html          # Page markup and SEO/social meta tags
├── styles.css          # Design tokens, components, animations, responsive rules
├── script.js           # Product data (STORE) and all interactions
├── favicon.ico
├── .nojekyll           # Serve files as-is on GitHub Pages (no Jekyll processing)
└── assets/
    └── img/
        ├── brand/      # Favicons and the Optimum Nutrition logo (product reference)
        ├── product/    # Front-of-pack image for each flavour and size (+ small versions)
        ├── flavor/     # Flavour photography
        └── lifestyle/  # Lifestyle photography
```

## Run locally

No installation is needed. Open `index.html` in a browser, or serve the folder:

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy to GitHub Pages

1. On GitHub, create an **empty** repository named `gold-standard-whey-concept`. Don't add a README, `.gitignore` or license, so the first push doesn't conflict.
2. Connect this folder to it and push the `main` branch:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/gold-standard-whey-concept.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Source: Deploy from a branch**, then **Branch: `main`**, folder **`/ (root)`**, and click **Save**.
5. After a minute or two, the site is live at `https://YOUR-USERNAME.github.io/gold-standard-whey-concept/`.

All asset paths are relative, so the page works under the `/gold-standard-whey-concept/` sub-path without any configuration. Optionally, after the site is live, fill in the commented `og:url` and `og:image` tags at the top of `index.html` with your Pages URL so link previews show the product image.

The page sets `noindex, nofollow`, so search engines leave it out of results and it is never mistaken for the brand's own site. Keep that setting for as long as the page uses the brand's name and images.

## Customisation

- **Promotion:** in `script.js`, edit `promo: { name, short, pct }`, or set `promo: null` to remove the Black Friday design everywhere.
- **Prices (fictional):** in `script.js`, edit `sizes` (regular prices in MAD; the sale price is calculated).
- **Flavours, label data and FAQ:** these live in the `STORE` object at the top of `script.js`.

## Credits and trademarks

- Product information, pack images and the logo: © Optimum Nutrition. They are used for this non-commercial portfolio concept only as product references, and no endorsement is implied.
- Design and code: the author of this repository.
