# Optimum Nutrition — Interactive E-commerce Product Landing Page

**Academic Final Year Project (Projet de Fin d'Études, PFE)**: design and front-end development of an interactive product landing page, inspired by the Optimum Nutrition Gold Standard 100% Whey product.

> **Disclaimer: unofficial academic project.** This website is an academic demonstration produced for a final-year project. It is **not** an official Optimum Nutrition website or store, and it is not affiliated with, sponsored by or endorsed by Optimum Nutrition. Optimum Nutrition, ON, Gold Standard, their logos and the product images belong to their respective owners and are used only as product references. Prices, the Black Friday offer and the customer reviews shown on the page are **fictional**. Nothing is sold, and no order or payment can be made.

**Live demo:** `https://mostafa-be.github.io/gold-standard-whey-concept/` (available once GitHub Pages is enabled; see [Deployment](#9-deployment-github-pages))

---

## Table of contents

1. [Project overview](#1-project-overview)
2. [Objectives](#2-objectives)
3. [Scope](#3-scope)
4. [Technologies](#4-technologies)
5. [Architecture](#5-architecture)
6. [Implemented features](#6-implemented-features)
7. [Design decisions](#7-design-decisions)
8. [Running the project locally](#8-running-the-project-locally)
9. [Deployment (GitHub Pages)](#9-deployment-github-pages)
10. [Limitations and future work](#10-limitations-and-future-work)
11. [Credits and trademarks](#11-credits-and-trademarks)

---

## 1. Project overview

The project reproduces the user experience of a modern e-commerce product page for a single sports-nutrition product: a whey protein sold in 8 flavours and 2 tub sizes. The visitor can:

- explore the product through an animated hero, an interactive label and benefit sections;
- choose a **flavour** and a **size**, and immediately see the matching tub image, price and label weight;
- read the **nutrition facts, ingredients and allergens** of the exact variant selected;
- browse usage instructions, sample reviews and an FAQ.

The interface is written in **French**, uses French number formatting (decimal commas, spaced thousands, `−20 %`), and works on screens from 360 px phones to wide desktops.

## 2. Objectives

1. **Design** a premium visual identity (a black and gold palette with editorial typography) suited to a performance-nutrition product.
2. **Build** a fully interactive product configurator in vanilla JavaScript, with no framework, where every view stays consistent with the selected variant.
3. **Present product information accurately.** Each of the 15 flavour and size variants carries its own label data: net weight, servings, scoop size, nutrition facts, ingredients, allergens and UPC.
4. **Apply accessibility best practices**: semantic HTML, WAI-ARIA patterns for radio groups, tabs and accordions, full keyboard support, and reduced-motion support.
5. **Optimise loading** with modern image formats, responsive image sizes, lazy loading and a prioritised hero image.
6. **Deploy** the result as a static website on GitHub Pages.

## 3. Scope

**In scope**
- Product presentation, storytelling sections and responsive layout
- Interactive flavour and size selection with dynamic images and pricing
- Variant-specific nutrition information, ingredients and allergens
- E-commerce UI patterns: price display, struck-through regular price, promotion banner and badges (with fictional values)
- Accessibility, performance and SEO metadata

**Out of scope (intentionally)**
- Cart, checkout, payment, accounts and order processing. This is an unofficial academic demonstration, so the page deliberately offers no way to buy.
- A back-end, database or content management system
- Real prices, real customer reviews or real commercial terms (delivery, returns)

## 4. Technologies

| Area | Technology | Purpose |
| --- | --- | --- |
| Structure | **HTML5** | Semantic page structure, French language (`lang="fr"`), meta tags |
| Styling | **Tailwind CSS** (Play CDN) + **custom CSS** (`styles.css`) | Utility classes for layout; design tokens, components, animations and responsive rules in custom CSS |
| Behaviour | **Vanilla JavaScript** (ES2020+, no dependencies) | Data model, configurator, tabs, accordion, animations |
| Browser APIs | IntersectionObserver, `HTMLImageElement.decode()`, Web Animations API, `matchMedia`, `sessionStorage` | Scroll reveals, flicker-free image swaps, reduced-motion support, dismissible banner |
| Typography | Google Fonts: Anton, Manrope, Instrument Serif, JetBrains Mono | Display titles, body text, editorial accents, technical labels |
| Images | WebP (full size + small `-sm` versions) | Lightweight product imagery |
| Hosting | **GitHub Pages** | Static hosting, served directly from the `main` branch |
| Version control | **Git / GitHub** | Source history and publication |

## 5. Architecture

```
.
├── index.html          # Page structure, sections, meta tags
├── styles.css          # Design tokens (CSS variables), components, animations, breakpoints
├── script.js           # Product data model (STORE) + all interactions
├── favicon.ico
├── .nojekyll           # Serve files as-is on GitHub Pages
└── assets/img/
    ├── brand/          # Favicons, product brand logo (reference)
    ├── product/        # One front-of-pack image per flavour and size (+ small versions)
    ├── flavor/         # Flavour photography
    └── lifestyle/      # Lifestyle photography
```

**Single source of truth.** All product content lives in one `STORE` object in `script.js`: flavours, sizes, per-variant packs, nutrition records, the promotion, reviews and FAQ. The interface is rendered from this data. As a result:

- changing one value, such as a price or the promotion, updates every place it appears (hero, configurator, call-to-action, announcement bar);
- a variant that does not exist, such as Mocha Cappuccino in 2 lb, is simply absent from the data, and the interface disables it automatically;
- the promotion can be switched off everywhere by setting `promo: null`.

**Page sections:**
1. Hero
2. Key figures
3. Product presentation with an interactive label
4. Benefits
5. Preparation ritual
6. Product configurator
7. Product details (tabs)
8. Reviews
9. About the project
10. FAQ
11. Call to action
12. Footer

## 6. Implemented features

### 6.1 Interactive flavour selector
- 8 flavours, each shown with its **own tub thumbnail** and a short description taken from its label.
- Built as an accessible **radio group** (`role="radio"`, `aria-checked`) with a **roving tabindex**: arrow keys move between flavours and wrap around at the ends.
- The full-size image of a flavour is **preloaded on hover or focus**, so selecting it feels instant.

### 6.2 Size selector
- 2 lb and 5 lb tubs, each showing its **real printed net weight** and **number of servings**, which differ by flavour. For example, the Cookies & Cream "2 lb" tub holds 1.85 lb (837 g) and 27 servings.
- Each size shows its sale price and struck-through regular price.
- Sizes that do not exist for a flavour are **disabled** (`aria-disabled`) with the label "Indisponible dans cette saveur", and the keyboard skips them. If the visitor switches to a flavour that lacks the current size, the selector moves to a size that exists.

### 6.3 Dynamic product images
- The main image always shows the **exact tub of the selected flavour and size**, with alternative text describing it.
- New images are decoded off-screen before being swapped in, so the previous image never flickers. A token check discards outdated swaps when the visitor clicks quickly.
- **Hover zoom** follows the pointer. On touch screens the zoom works by tap, and on keyboard with Enter or Space.

### 6.4 Pricing and promotion (fictional values)
- Sale prices are **calculated** from a regular price and a single promotion setting (Black Friday −20 %), with the saving and the **price per serving** derived automatically.
- A **sliding announcement bar** loops seamlessly:
  - it pauses on hover and focus;
  - it is replaced by a static message rotation when reduced motion is requested;
  - it can be dismissed for the session.

### 6.5 Nutrition information
- A **Nutrition Facts table** rebuilt for every one of the 15 variants: calories, macronutrients, % daily values and the footnote specific to that label.
- An **ingredient list** with "at a glance" ingredient chips, the **allergen statement** ("Contient : lait, soja"), and a **caffeine statement** that appears only for the flavour that contains coffee.
- Every panel states which variant it describes, so the information always matches the selected tub.
- Presented in accessible **tabs** (Description, Nutrition facts, Ingredients, Usage) with arrow-key, Home and End navigation and an animated indicator.

### 6.6 Product storytelling
- **Interactive label:** hotspots on the tub open short explanations (protein blend, protein per serving, and more).
- Animated **counters** for key figures, **scroll-reveal** animations, a three-step preparation guide, benefit and lifestyle sections.
- **Sample reviews** with star ratings, clearly announced as fictional on the page.
- An **FAQ** accordion that answers product questions and states that the site is unofficial.

### 6.7 Responsive design and user experience
- Mobile-first layout with dedicated breakpoints. On phones, the product image appears right after the headline.
- A **sticky header** that hides when scrolling down, reappears when scrolling up, and highlights the active section in the navigation.
- A full-screen **mobile menu** that closes with Escape.
- **Unofficial-project notices:** in the hero ("Concept non officiel"), under the prices in the configurator, in the FAQ, and as a full-width line at the bottom of the footer.

### 6.8 Accessibility
- Semantic landmarks, a single `h1`, and a "skip to content" link.
- Keyboard support for all interactive components (radio groups, tabs, accordion, zoom, hotspots, menu), with visible focus styles.
- `aria-live` regions announce flavour changes, and every image carries descriptive alternative text.
- `prefers-reduced-motion` is respected: intro animations, the ticker, counters and image transitions are reduced or disabled.

### 6.9 Performance and metadata
- WebP images with explicit `width` and `height` to avoid layout shift, small versions for thumbnails, lazy loading below the fold, and a **preloaded, high-priority hero image**.
- No JavaScript framework and no build step: three files that a browser can load directly.
- **Social sharing:** Open Graph and Twitter/X card metadata with a dedicated 1200×630 preview image (`assets/img/social/og-image.jpg`), absolute URLs and a canonical link, so links shared on Facebook, LinkedIn, WhatsApp or X show a rich preview.
- The page is set to **`noindex`** so search engines never present this unofficial project as the brand's own page.

## 7. Design decisions

| Decision | Rationale |
| --- | --- |
| **Black and gold palette** with metallic gradients | Conveys a premium, performance-oriented identity consistent with the product's "Gold Standard" positioning |
| **Typography pairing:** Anton (display), Manrope (text), Instrument Serif (accents), JetBrains Mono (labels) | Strong, condensed headlines for impact; a highly legible body font; monospaced labels for a technical, "nutrition label" feel |
| **Vanilla JavaScript, no framework** | Keeps the project lightweight, shows command of the core web platform, and deploys anywhere as static files |
| **Data-driven rendering from a single `STORE` object** | Guarantees consistency between images, prices and label data, and makes the content easy to maintain |
| **Variant-accurate data** (label weight and servings rather than the nominal "2 lb") | The information shown must match the real tub the visitor selected |
| **Disable unavailable variants instead of hiding them** | The visitor understands why a size is not selectable, which avoids confusion |
| **WAI-ARIA patterns** for selectors, tabs and accordion | Makes custom components usable with a keyboard and screen readers |
| **French localisation and typography** | Matches the target audience: French copy, decimal commas, spaced thousands (`1 390 DH`), a non-breaking space before `%` |
| **Visible, permanent disclaimers and no purchase flow** | Ethical and legal clarity: the project uses a real brand for academic purposes and must never be mistaken for an official store |

## 8. Running the project locally

No installation or build step is required.

```bash
# Option 1: open index.html directly in a browser

# Option 2: serve the folder (recommended), e.g. with Python 3
python -m http.server 8000
# then open http://localhost:8000
```

An Internet connection is needed for Tailwind CSS (CDN) and Google Fonts.

## 9. Deployment (GitHub Pages)

1. Create an **empty** GitHub repository named `gold-standard-whey-concept`. Do not add a README, `.gitignore` or license, so the first push doesn't conflict.
2. Connect the local project and push the `main` branch:
   ```bash
   git remote add origin https://github.com/mostafa-be/gold-standard-whey-concept.git
   git push -u origin main
   ```
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, then **Branch: `main`**, folder **`/ (root)`**, and click **Save**.
5. After a minute or two, the site is available at `https://mostafa-be.github.io/gold-standard-whey-concept/`.

All asset paths are relative, so the site works under the repository sub-path without configuration. The `.nojekyll` file tells GitHub Pages to serve the files as they are.

## 10. Limitations and future work

- **Tailwind Play CDN.** It is suited to prototypes. A production version would compile Tailwind with its CLI to ship only the CSS actually used and to remove the runtime script.
- **No transactional features.** A real e-commerce version would require a cart, checkout, payment integration, a back-end and the brand owner's authorisation. These are deliberately excluded here.
- **Fictional content.** Prices, the promotion and the reviews are placeholders that demonstrate the interface.
- **Possible extensions:**
  - automated end-to-end tests;
  - a multilingual version (French, English, Arabic);
  - restoring a multi-image gallery per flavour;
  - a compiled, minified production build.

## 11. Credits and trademarks

- **Product information and imagery:**
  - Product information (nutrition facts, ingredients, allergens, net weights and UPC codes) is transcribed from Optimum Nutrition's US product labels.
  - Pack images and the logo are © Optimum Nutrition.
  - Both are used only as product references for this non-commercial academic project. No affiliation or endorsement is implied.
- **Fonts:** Google Fonts (Anton, Manrope, Instrument Serif, JetBrains Mono), under the SIL Open Font License.
- **Design and development:** the author of this repository, as part of their final-year project.
- **Copyright:** © 2026 — Optimum Nutrition Product Landing Page. All rights reserved. This notice (shown at the bottom of the footer) covers only the **original project code and design**. It does not cover Optimum Nutrition's trademarks, logos or product images, which remain the property of their respective owners.
