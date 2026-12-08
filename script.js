/* =========================================================
   Gold Standard 100% Whey — unofficial landing page concept
   - Academic final-year project (PFE), not affiliated with Optimum Nutrition
   - All content lives in STORE (single source of truth)
   - Nothing is sold: no cart, no checkout, no backend
   ========================================================= */
(() => {
  "use strict";

  // Very old browsers: show everything instead of waiting for scroll reveals
  if (!("IntersectionObserver" in window)) {
    document.documentElement.classList.add("is-loaded");
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("is-in"));
    window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  }

  /* ---------------------------------------------------------
     Data
     --------------------------------------------------------- */
  // Product images: official Optimum Nutrition front-of-pack renders, one per flavor and size,
  // alpha-cropped and resized only (never edited). Net weight and servings are read off each pictured label,
  // so the text always matches the tub on screen. A flavor/size without a verified image is not sold here.
  // upc: the variant's barcode in Optimum Nutrition's US product data. nf: its nutrition record (NUTRITION below).
  // panel: file name of Optimum Nutrition's Nutrition Facts image for that exact variant (where `nf` was transcribed
  // from: optimumnutrition.com/cdn/shop/files/<panel>). Kept for maintenance only, not shown on the page.
  const P = "assets/img/product/";
  const pack = (file, w, h, net, netLb, servings, upc, nf, panel) =>
    ({ src: `${P}${file}.webp`, sm: `${P}${file}-sm.webp`, w, h, net, netLb, servings, upc, nf, panel });
  // Extra gallery photos that belong to one flavor only (never shown for another flavor).
  const EXTRAS = {
    drc: [
      { id: "flavor", src: "assets/img/flavor/double-rich-chocolate.webp", w: 1500, h: 1060, alt: "Éclat de chocolat, photo de la saveur Double Rich Chocolate d'Optimum Nutrition", note: "Photo de la saveur · Optimum Nutrition", label: "Photo de la saveur" },
      { id: "use", src: "assets/img/lifestyle/scoop-prep.webp", w: 1500, h: 930, alt: "Athlète versant une mesurette de protéine whey chocolat dans un shaker", note: "Photo de préparation · Optimum Nutrition", label: "Photo de préparation" },
    ],
  };

  /* Valeurs nutritionnelles et ingrédients, transcrits (et traduits) du tableau Nutrition Facts américain
     d'Optimum Nutrition pour chaque variante (un enregistrement par tableau distinct).
     Row flags: b = bold, i = indented, ii = double indent, g = thick rule below. */
  const BLEND = "Mélange de protéines (isolat de protéines de lactosérum, concentré de protéines de lactosérum, protéines de lactosérum hydrolysées)";
  const FOOT = {
    a: "Source non significative de gras trans, de sucres ajoutés et de vitamine D.",
    b: "Source non significative de gras trans, de fibres alimentaires, de sucres ajoutés, de vitamine D et de fer.",
    c: "Source non significative de gras trans, de fibres alimentaires, de vitamine D et de fer.",
    d: "Source non significative de gras trans, de fibres alimentaires, de sucres ajoutés et de vitamine D.",
  };
  const facts = (fat, fatDv, chol, cholDv, carb, sugars, calcium, potassium, potDv, extra = {}) => [
    ["Matières grasses totales", fat, fatDv, "b"],
    ["Acides gras saturés", "1 g", "5%", "i"],
    ["Cholestérol", chol, cholDv, "b"],
    ["Sodium", "130 mg", "6%", "b"],
    ["Glucides totaux", carb, "1%", "b"],
    ...(extra.fiber ? [["Fibres alimentaires", "<1 g", "2%", "i"]] : []),
    ["Sucres totaux", sugars, "", "i"],
    ...(extra.added ? [["Dont 0 g de sucres ajoutés", "", "0%", "ii"]] : []),
    ["Protéines", "24 g", "48%", "bg"],
    ["Calcium", calcium, "10%", ""],
    ...(extra.iron ? [["Fer", extra.iron[0], extra.iron[1], ""]] : []),
    ["Potassium", potassium, potDv, ""],
  ];
  const NUTRITION = {
    drc: { serving: 31, kcal: 120, foot: FOOT.a,
      rows: facts("1,5 g", "2%", "55 mg", "18%", "3 g", "1 g", "130 mg", "200 mg", "4%", { fiber: true, iron: ["0,7 mg", "4%"] }),
      ingredients: `${BLEND}, cacao en poudre (traité aux alcalis), lécithine de tournesol et/ou de soja, arômes naturels et artificiels, acésulfame de potassium.` },
    emc: { serving: 32, kcal: 120, foot: FOOT.a,
      rows: facts("2 g", "3%", "55 mg", "18%", "3 g", "2 g", "130 mg", "200 mg", "4%", { fiber: true, iron: ["0,9 mg", "6%"] }),
      ingredients: `${BLEND}, cacao en poudre (traité aux alcalis), arômes naturels et artificiels, lécithine de tournesol et/ou de soja, crème végétale (huile de tournesol, maltodextrine, amidon de maïs modifié, phosphate dipotassique, phosphate tricalcique, tocophérols), sel, acésulfame de potassium, sucralose.` },
    vic: { serving: 31, kcal: 120, foot: FOOT.b,
      rows: facts("1,5 g", "2%", "55 mg", "18%", "4 g", "1 g", "130 mg", "150 mg", "4%"),
      ingredients: `${BLEND}, arômes naturels et artificiels, lécithine de tournesol et/ou de soja, gomme de cellulose, gomme xanthane, sel, sucralose, acésulfame de potassium.` },
    str: { serving: 31, kcal: 120, foot: FOOT.c,
      rows: facts("1,5 g", "2%", "60 mg", "20%", "3 g", "2 g", "140 mg", "130 mg", "2%", { added: true }),
      ingredients: `${BLEND}, arômes naturels et artificiels, lécithine de tournesol et/ou de soja, acide citrique, jus de betterave en poudre (colorant), sucralose.` },
    cc: { serving: 31, kcal: 120, foot: FOOT.b,
      rows: facts("1,5 g", "2%", "55 mg", "18%", "3 g", "2 g", "130 mg", "150 mg", "4%"),
      ingredients: `${BLEND}, arômes naturels et artificiels, brisures de biscuit (sucre, farine de riz, cacao [traité aux alcalis], huile de colza, sel), lécithine de tournesol et/ou de soja, mélange de gommes (gomme de guar, gomme d'acacia, gomme xanthane), sel, sucralose.` },
    fvc: { serving: 31, kcal: 120, foot: FOOT.b,
      rows: facts("1,5 g", "2%", "55 mg", "18%", "2 g", "2 g", "130 mg", "160 mg", "4%"),
      ingredients: `${BLEND}, arômes naturels et artificiels, lécithine de tournesol et/ou de soja, sel, acésulfame de potassium, sucralose.` },
    moc: { serving: 32, kcal: 130, foot: FOOT.d, caffeine: "Contient 15 mg de caféine par dose.",
      rows: facts("2 g", "3%", "55 mg", "18%", "3 g", "1 g", "130 mg", "200 mg", "4%", { iron: ["0,7 mg", "4%"] }),
      ingredients: `${BLEND}, cacao en poudre (traité aux alcalis), café en poudre, arômes naturels et artificiels, lécithine de tournesol et/ou de soja, acésulfame de potassium, sucralose.` },
    ban2: { serving: 31, kcal: 120, foot: FOOT.c,
      rows: facts("1,5 g", "2%", "55 mg", "18%", "4 g", "2 g", "140 mg", "150 mg", "4%", { added: true }),
      ingredients: `${BLEND}, arômes naturels et artificiels, lécithine de tournesol et/ou de soja, sel, acésulfame de potassium, sucralose.` },
    ban5: { serving: 31, kcal: 130, foot: FOOT.b,
      rows: facts("1,5 g", "2%", "55 mg", "18%", "4 g", "2 g", "130 mg", "160 mg", "4%"),
      ingredients: `${BLEND}, arômes naturels et artificiels, lécithine de tournesol et/ou de soja, sel, acésulfame de potassium, sucralose, jaune 5 (tartrazine).` },
  };
  const CONTAINS = "lait, soja."; // printed on every panel above

  const STORE = {
    currency: "DH",
    product: {
      brand: "Optimum Nutrition",
      name: "Gold Standard 100% Whey",
    },
    // Real Gold Standard flavor names (kept in English, as printed on the tubs). `packs` holds the verified image,
    // label and nutrition data per size. `about` describes the flavor from its own label only (no invented taste claims).
    flavors: [
      { id: "drc", name: "Double Rich Chocolate", color: "#5b3a29",
        about: "Whey chocolat au cacao en poudre traité aux alcalis : 120 kcal et 1 g de sucres par mesurette de 31 g.",
        packs: {
          "2lb": pack("gold-standard-100-whey-double-rich-chocolate-2lb", 954, 1600, "899 g", "1,98 lb", 29, "748927028614", "drc", "GSW_DRC_2lb_NFP.jpg"),
          "5lb": pack("gold-standard-100-whey-double-rich-chocolate-5lb", 1087, 1600, "2,29 kg", "5,05 lb", 74, "748927028669", "drc", "GSW_DRC_5lb_NFP.jpg"),
        } },
      { id: "emc", name: "Extreme Milk Chocolate", color: "#6b4632",
        about: "Cacao en poudre et base de crème végétale, mesurette de 32 g : 120 kcal et 2 g de sucres par dose.",
        packs: {
          "2lb": pack("gold-standard-100-whey-extreme-milk-chocolate-2lb", 955, 1600, "907 g", "2 lb", 28, "748927024135", "emc", "US_GSW_2LB_EMC_NFP.jpg"),
          "5lb": pack("gold-standard-100-whey-extreme-milk-chocolate-5lb", 1086, 1600, "2,27 kg", "5 lb", 71, "748927024142", "emc", "US_GSW_5LB_EMC_NFP.jpg"),
        } },
      { id: "vic", name: "Vanilla Ice Cream", color: "#eee5b4",
        about: "Whey vanille sans cacao, épaissie à la gomme de cellulose et à la gomme xanthane : 120 kcal et 1 g de sucres par mesurette de 31 g.",
        packs: {
          "2lb": pack("gold-standard-100-whey-vanilla-ice-cream-2lb", 953, 1600, "899 g", "1,98 lb", 29, "748927028652", "vic", "GSW_Van_Ice_Cream_2lb_NFP.jpg"),
          "5lb": pack("gold-standard-100-whey-vanilla-ice-cream-5lb", 1087, 1600, "2,26 kg", "5 lb", 73, "748927028706", "vic", "US_GSW_5LB_Vanilla_Ice_Cream_NFP.jpg"),
        } },
      { id: "str", name: "Delicious Strawberry", color: "#d8778b",
        about: "Colorée au jus de betterave et édulcorée au sucralose : 0 g de sucres ajoutés et 120 kcal par mesurette de 31 g.",
        packs: {
          "2lb": pack("gold-standard-100-whey-delicious-strawberry-2lb", 952, 1588, "907 g", "2 lb", 29, "748927028645", "str", "US_GSW_2LB_Strawberry_NFP.png"),
          "5lb": pack("gold-standard-100-whey-delicious-strawberry-5lb", 1087, 1600, "2,26 kg", "5 lb", 73, "748927028690", "str", "US_GSW_5LB_Strawberry_NFP.jpg"),
        } },
      { id: "cc", name: "Cookies & Cream", color: "#e6e2d8",
        about: "Avec des brisures de biscuit (sucre, farine de riz, cacao) : 120 kcal et 2 g de sucres par mesurette de 31 g. Le format 2 lb est un pot de 1,85 lb.",
        packs: {
          "2lb": pack("gold-standard-100-whey-cookies-and-cream-2lb", 954, 1600, "837 g", "1,85 lb", 27, "748927028638", "cc", "US_GSW_2LB_CookiesCream_NFP.jpg"),
          "5lb": pack("gold-standard-100-whey-cookies-and-cream-5lb", 1086, 1600, "2,1 kg", "4,65 lb", 68, "748927028683", "cc", "US_GSW_5LB_CookiesCream_NFP.jpg"),
        } },
      { id: "fvc", name: "French Vanilla Crème", color: "#e7b65a",
        about: "Whey vanille édulcorée à l'acésulfame de potassium et au sucralose : 120 kcal et 2 g de glucides par mesurette de 31 g.",
        packs: {
          "2lb": pack("gold-standard-100-whey-french-vanilla-creme-2lb", 954, 1600, "907 g", "2 lb", 29, "748927024111", "fvc", "GSW_French_Van_2lb_NFP.jpg"),
          "5lb": pack("gold-standard-100-whey-french-vanilla-creme-5lb", 1087, 1600, "2,26 kg", "5 lb", 73, "748927024128", "fvc", "US_GSW_5LB_FrenchVanCr_NFP.jpg"),
        } },
      // Optimum Nutrition lists Mocha Cappuccino in the 5 lb size only, so 2 lb is disabled for it.
      { id: "moc", name: "Mocha Cappuccino", color: "#a27b60",
        about: "Cacao et café en poudre, 15 mg de caféine par dose : 130 kcal par mesurette de 32 g. Pot de 5 lb uniquement.",
        packs: {
          "5lb": pack("gold-standard-100-whey-mocha-cappuccino-5lb", 1087, 1600, "2,27 kg", "5 lb", 71, "748927026238", "moc", "US_GSW_5LB_MochaCapp_NFP.jpg"),
        } },
      { id: "ban", name: "Banana Cream", color: "#e8c326",
        about: "Saveur banane, mesurette de 31 g. L'étiquette 2 lb indique 120 kcal et 0 g de sucres ajoutés ; l'étiquette 5 lb indique 130 kcal et du jaune 5 (tartrazine).",
        packs: {
          "2lb": pack("gold-standard-100-whey-banana-cream-2lb", 952, 1588, "907 g", "2 lb", 29, "748927029567", "ban2", "US_GSW_2LB_Banana_NFP_79dec083-992e-4dce-a0b0-17b50ac74448.png"),
          "5lb": pack("gold-standard-100-whey-banana-cream-5lb", 1086, 1600, "2,27 kg", "5 lb", 73, "748927029574", "ban5", "US_GSW_5LB_Banana_NFP.jpg"),
        } },
    ],
    nutrition: NUTRITION,
    // FICTIONAL offer (design demonstration): Black Friday −20 % on every flavor and size. Set `promo: null`
    // to remove it everywhere (announcement bar, struck-through prices and badges follow this one setting).
    promo: { name: "Black Friday", short: "BF", pct: 20 },
    // FICTIONAL regular prices (MAD), for the design only. The sale price is derived from these.
    sizes: [
      { id: "2lb", label: "2 lb", price: 649 },
      { id: "5lb", label: "5 lb", price: 1390 },
    ],
    // FICTIONAL reviews, written to illustrate the section; the note above them on the page says so.
    sampleReviews: [
      { id: "s1", name: "Karim E.", rating: 5, flavor: "drc", text: "Se mélange facilement au shaker, sans grumeaux. Le goût chocolat passe bien avec du lait comme avec de l'eau." },
      { id: "s2", name: "Salma R.", rating: 4, flavor: "vic", text: "Bonne vanille, pas trop sucrée. Je la prends après la salle avec un peu de lait, et le pot de 5 lb dure longtemps." },
      { id: "s3", name: "Mehdi A.", rating: 5, flavor: "cc", text: "On sent les brisures de biscuit. C'est devenu ma saveur préférée de la gamme." },
      { id: "s4", name: "Nadia L.", rating: 3, flavor: "str", text: "La fraise est correcte mais un peu artificielle à mon goût. Bonne texture, elle se dissout vite." },
      { id: "s5", name: "Youssef T.", rating: 4, flavor: "moc", text: "Pratique le matin avec le café. J'évite d'en prendre en fin de journée à cause de la caféine." },
    ],
    faqs: [
      { q: "Qu'est-ce que la Gold Standard 100% Whey d'Optimum Nutrition ?", a: "Une protéine whey en poudre fabriquée par Optimum Nutrition. Son mélange de protéines associe isolat de protéines de lactosérum, concentré et protéines de lactosérum hydrolysées, avec l'isolat comme ingrédient n° 1. Elle s'adresse à tous les niveaux, du coureur régulier à l'athlète de force en compétition, en passant par l'habitué de la salle." },
      { q: "Combien de protéines dans une mesurette de Gold Standard Whey ?", a: "24 g de protéines dans toutes les saveurs proposées. La mesurette fait 31 g pour la plupart des saveurs et 32 g pour Extreme Milk Chocolate et Mocha Cappuccino. Une dose apporte 120 kcal, ou 130 kcal pour Mocha Cappuccino et Banana Cream en 5 lb, ainsi que 5,5 g de BCAA naturellement présents selon Optimum Nutrition." },
      { q: "Combien de doses dans un pot de 2 lb ou de 5 lb ?", a: "Cela dépend de la saveur, car chaque pot est rempli au poids. Format 2 lb : 29 doses pour la plupart des saveurs, 28 pour Extreme Milk Chocolate et 27 pour Cookies & Cream (pot de 1,85 lb). Format 5 lb : de 68 à 74 doses. Le sélecteur de format affiche le poids net et le nombre de doses de chaque pot." },
      { q: "Comment préparer un shake protéiné ?", a: "Mélangez environ une mesurette dans 180 à 240 ml d'eau froide, de lait ou d'une autre boisson, puis remuez, secouez ou mixez jusqu'à dissolution. Optimum Nutrition conseille de le prendre 30 à 60 minutes après l'entraînement, ou comme collation dans le cadre d'une alimentation équilibrée." },
      { q: "La Gold Standard 100% Whey contient-elle des allergènes ou du gluten ?", a: "Toutes les saveurs proposées portent la mention « Contient : lait, soja ». Optimum Nutrition la présente comme sans gluten et testée pour les substances interdites. Consultez la liste complète des ingrédients de votre saveur dans la section Valeurs nutritionnelles & ingrédients." },
      { q: "Quelles saveurs et quels formats existent ?", a: "Huit saveurs : Double Rich Chocolate, Extreme Milk Chocolate, Vanilla Ice Cream, Delicious Strawberry, Cookies & Cream, French Vanilla Crème, Mocha Cappuccino et Banana Cream, en pots de 2 lb et 5 lb. Mocha Cappuccino existe uniquement en 5 lb et contient 15 mg de caféine par dose." },
      { q: "Ce site est-il officiel ? Peut-on y commander ?", a: "Non. Ce site est un projet académique non officiel, réalisé dans le cadre d'un projet de fin d'études (PFE). Il n'est ni affilié à Optimum Nutrition, ni sponsorisé, ni approuvé par la marque. Les prix, l'offre Black Friday −20 % et les avis sont fictifs : aucun produit n'est vendu et aucune commande n'est possible. Pour acheter la Gold Standard 100% Whey, adressez-vous à Optimum Nutrition ou à un revendeur agréé." },
    ],
  };

  /* ---------------------------------------------------------
     Helpers
     --------------------------------------------------------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  // Locale-independent thousands grouping: 1390 → "1 390"
  const num = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const fmt = n => `${num(n)} ${STORE.currency}`;
  // Price after the current promotion (rounded to whole dirhams); regular price when there is none
  const sale = price => (STORE.promo ? Math.round(price * (1 - STORE.promo.pct / 100)) : price);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>',
  };

  /* ---------------------------------------------------------
     Intro / page load
     --------------------------------------------------------- */
  const markLoaded = () => document.documentElement.classList.add("is-loaded");
  const heroImg = $(".product-img");
  Promise.race([
    Promise.all([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      heroImg && !heroImg.complete ? new Promise(r => heroImg.addEventListener("load", r, { once: true })) : Promise.resolve(),
    ]),
    new Promise(r => setTimeout(r, 1200)),
  ]).then(() => requestAnimationFrame(markLoaded));

  // Escape closes the mobile menu
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* ---------------------------------------------------------
     Header: scroll state, hide on scroll, active link
     --------------------------------------------------------- */
  const header = $("#siteHeader");
  let lastY = scrollY;
  let ticking = false;
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle("is-scrolled", y > 20);
    if (!document.body.classList.contains("menu-open")) {
      if (y > 600 && y > lastY + 4) header.classList.add("is-hidden");
      else if (y < lastY - 4 || y < 600) header.classList.remove("is-hidden");
    }
    lastY = y;
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  const navLinks = $$(".nav-link");
  const navIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(l => l.classList.toggle("is-active", l.dataset.nav === e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["home", "product", "benefits", "experience", "shop", "details", "reviews", "about", "faq", "cta", "contact"].forEach(id => { const s = document.getElementById(id); if (s) navIO.observe(s); });

  /* Mobile menu */
  const menuBtn = $("#menuBtn");
  const mobileMenu = $("#mobileMenu");
  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    document.body.classList.toggle("is-locked", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    mobileMenu.setAttribute("aria-hidden", String(!open));
    if (open) header.classList.remove("is-hidden");
  }
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  $$("a", mobileMenu).forEach(a => a.addEventListener("click", () => setMenu(false)));
  matchMedia("(min-width: 1024px)").addEventListener("change", e => { if (e.matches) setMenu(false); });

  /* ---------------------------------------------------------
     Scroll reveal + counters
     --------------------------------------------------------- */
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      revealIO.unobserve(e.target);
      $$("[data-count]", e.target).forEach(countUp);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  const observeReveals = (root = document) => $$(".reveal:not(.is-in)", root).forEach(el => {
    if (reduceMotion) { el.classList.add("is-in"); return; }
    revealIO.observe(el);
  });

  function countUp(el) {
    const end = +el.dataset.count;
    if (reduceMotion) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1600;
    const step = now => {
      const p = clamp((now - t0) / dur, 0, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Full-bleed photo section eases its image in when it enters the viewport
  const experience = $("#experience");
  if (experience) { if (reduceMotion) experience.classList.add("is-in"); else revealIO.observe(experience); }

  /* ---------------------------------------------------------
     Pointer effects: hero tilt (subtle), zoom
     --------------------------------------------------------- */
  const stage = $("#heroStage");
  const tiltEl = $("[data-tilt]");
  if (stage && tiltEl && finePointer && !reduceMotion) {
    stage.addEventListener("pointermove", e => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tiltEl.style.transform = `perspective(1400px) rotateY(${x * 8}deg) rotateX(${-y * 4}deg) translate3d(${x * 10}px, ${y * 6}px, 0)`;
    });
    stage.addEventListener("pointerleave", () => (tiltEl.style.transform = ""));
  }

  const zoom = $("#zoom");
  let zoomImg = $("#zoomImg");
  let swapToken = 0;
  if (zoom) {
    const setOrigin = e => {
      const r = zoom.getBoundingClientRect();
      zoom.style.setProperty("--zx", `${((e.clientX - r.left) / r.width) * 100}%`);
      zoom.style.setProperty("--zy", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    if (finePointer) {
      zoom.addEventListener("pointerenter", e => { setOrigin(e); zoom.classList.add("is-zoomed"); });
      zoom.addEventListener("pointermove", setOrigin);
      zoom.addEventListener("pointerleave", () => zoom.classList.remove("is-zoomed"));
    } else {
      zoom.addEventListener("click", e => { setOrigin(e); zoom.classList.toggle("is-zoomed"); });
    }
    zoom.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); zoom.style.setProperty("--zx", "50%"); zoom.style.setProperty("--zy", "40%"); zoom.classList.toggle("is-zoomed"); }
    });
  }

  /* Hotspots */
  const hotspots = $$(".hotspot");
  hotspots.forEach(h => h.addEventListener("click", e => {
    e.stopPropagation();
    const open = h.getAttribute("aria-expanded") === "true";
    hotspots.forEach(o => o.setAttribute("aria-expanded", "false"));
    h.setAttribute("aria-expanded", String(!open));
  }));
  document.addEventListener("click", () => hotspots.forEach(o => o.setAttribute("aria-expanded", "false")));

  /* ---------------------------------------------------------
     Purchase configurator
     --------------------------------------------------------- */
  const getFlavor = id => STORE.flavors.find(f => f.id === id);
  const getSize = id => STORE.sizes.find(s => s.id === id);
  const getPack = (flavorId, sizeId) => getFlavor(flavorId)?.packs?.[sizeId] || null;
  const flavorAvailable = f => !!f && Object.keys(f.packs || {}).length > 0;
  const firstSizeFor = f => STORE.sizes.find(s => f.packs?.[s.id])?.id;
  const state = { flavor: STORE.flavors[0].id, size: STORE.sizes[0].id, view: "front" };

  // Accessible radio group: roving tabindex, arrow keys skip disabled options
  function radioGroup(container, items, current, renderItem, onSelect) {
    container.innerHTML = items.map(it => renderItem(it, it.id === current)).join("");
    const radios = $$("[role='radio']", container);
    const enabled = () => radios.filter(r => r.getAttribute("aria-disabled") !== "true");
    const select = (btn, focus) => {
      if (btn.getAttribute("aria-disabled") === "true") return;
      if (focus) btn.focus();
      onSelect(btn.dataset.id);
    };
    radios.forEach(r => {
      r.addEventListener("click", () => select(r, false));
      r.addEventListener("keydown", e => {
        const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!dir) return;
        e.preventDefault();
        const list = enabled(), i = list.indexOf(r);
        select(list[(i + dir + list.length) % list.length], true);
      });
    });
    return radios;
  }
  // Reflect the current selection on a group (checked state + roving tabindex)
  const syncRadios = (radios, current) => radios.forEach(r => {
    const on = r.dataset.id === current;
    r.setAttribute("aria-checked", String(on));
    r.tabIndex = on ? 0 : -1;
  });

  const flavorRadios = radioGroup($("#flavorOptions"), STORE.flavors, state.flavor, (f, on) => {
    const ok = flavorAvailable(f);
    const p = ok ? f.packs[firstSizeFor(f)] : null;
    return `<button type="button" class="flavor-opt" role="radio" aria-checked="${on}" tabindex="${on ? 0 : -1}" data-id="${f.id}"
      ${ok ? "" : `aria-disabled="true" title="Pas encore d'image produit vérifiée pour cette saveur"`} style="--c:${f.color}">
      <span class="flavor-opt-media">${ok ? `<img src="${p.sm}" alt="" width="${p.w}" height="${p.h}" loading="lazy" />` : `<i aria-hidden="true"></i>`}</span>
      <span class="flavor-opt-name">${esc(f.name)}</span>
      ${ok ? "" : `<span class="flavor-opt-flag">Indisponible</span>`}
    </button>`;
  }, id => selectFlavor(id));

  const sizeRadios = radioGroup($("#sizeOptions"), STORE.sizes, state.size,
    (s, on) => `<button type="button" class="size-opt" role="radio" aria-checked="${on}" tabindex="${on ? 0 : -1}" data-id="${s.id}"><b>${s.label}</b><span data-size-detail></span><em>${fmt(sale(s.price))}${STORE.promo ? ` <s>${fmt(s.price)}</s>` : ""}</em></button>`,
    id => { state.size = id; state.view = "front"; updateConfigurator(); });

  function selectFlavor(id) {
    const f = getFlavor(id);
    if (!flavorAvailable(f)) return;
    state.flavor = id;
    if (!f.packs[state.size]) state.size = firstSizeFor(f); // keep a size that exists for this flavor
    state.view = "front";
    updateConfigurator();
  }

  function updateConfigurator() {
    const f = getFlavor(state.flavor), s = getSize(state.size), p = getPack(state.flavor, state.size);
    syncRadios(flavorRadios, state.flavor);
    syncRadios(sizeRadios, state.size);

    // sizes: label data comes from this flavor's own pack; sizes without a verified pack are disabled
    sizeRadios.forEach(r => {
      const sp = f.packs[r.dataset.id];
      r.setAttribute("aria-disabled", String(!sp));
      $("[data-size-detail]", r).textContent = sp ? `${sp.netLb} (${sp.net}) · ${sp.servings} doses` : "Indisponible dans cette saveur";
    });

    // weight as printed on the selected tub (a "2 lb" tub of some flavors holds less, e.g. 1.85 lb)
    $$("[data-sel-flavor-label]").forEach(el => (el.textContent = f.name));
    $$("[data-sel-size-label]").forEach(el => (el.textContent = `${p.netLb} / ${p.net}`));
    $("#buyCard").style.setProperty("--flavor", f.color);

    const now = sale(s.price);
    const priceEl = $("[data-price]");
    if (priceEl.textContent !== num(now) && !reduceMotion) {
      priceEl.animate?.([{ opacity: 0, transform: "translateY(-12px)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" });
    }
    priceEl.textContent = num(now);
    $("[data-price-was]").textContent = fmt(s.price);
    $("[data-promo-save]").textContent = STORE.promo ? `${STORE.promo.name} : −${fmt(s.price - now)} sur ce format (offre fictive)` : "";
    $("[data-unit-price]").textContent = `≈ ${(now / p.servings).toFixed(2).replace(".", ",")} DH par dose`;

    // flavor description (from its own label) + nutrition facts and ingredients for this exact variant
    $("#flavorNote").textContent = f.about;
    renderNutrition(f, s, p);

    renderGallery();
  }

  /* Nutrition Facts, ingredients and their source follow the selected flavor + size, so the panel on screen
     is always the one Optimum Nutrition publishes for the tub in the photo. */
  const nfRow = ([name, amount, dv, flags]) => {
    const cls = [flags.includes("ii") ? "indent2" : flags.includes("i") ? "indent" : "", flags.includes("g") ? "gap" : ""].join(" ").trim();
    const label = flags.includes("b") ? `<b>${esc(name)}</b>` : esc(name);
    return `<tr${cls ? ` class="${cls}"` : ""}><td>${label}${amount ? ` ${esc(amount)}` : ""}</td><td>${dv}</td></tr>`;
  };
  // Top-level ingredient names for the at-a-glance chips: "Protein Blend (Whey …), Salt." → ["Protein Blend", "Salt"]
  const ingredientNames = text => {
    const out = [];
    let depth = 0, cur = "";
    for (const ch of text.replace(/\.$/, "")) {
      if ("([".includes(ch)) depth++;
      if (")]".includes(ch)) depth--;
      if (ch === "," && !depth) { out.push(cur); cur = ""; } else cur += ch;
    }
    out.push(cur);
    return out.map(s => s.replace(/\s*[([].*$/, "").trim()).filter(Boolean).map(s => s[0].toUpperCase() + s.slice(1));
  };
  function renderNutrition(f, s, p) {
    const n = STORE.nutrition[p.nf];
    $$("[data-nf-variant]").forEach(el => (el.textContent = `${f.name}, ${s.label} (${p.netLb} / ${p.net})`));
    $("[data-nf-servings]").textContent = `${p.servings} doses par pot`;
    $("[data-nf-serving-full]").textContent = `${n.serving} g (environ 1 mesurette)`;
    $$("[data-nf-serving]").forEach(el => (el.textContent = `${n.serving} g`));
    $("[data-nf-kcal]").textContent = n.kcal;
    $("#nutritionRows").innerHTML = n.rows.map(nfRow).join("");
    $("[data-nf-foot]").textContent = n.foot;
    $("[data-ingredients]").textContent = n.ingredients;
    $("#ingredientChips").innerHTML = ingredientNames(n.ingredients).map(x => `<li>${esc(x)}</li>`).join("");
    $("[data-contains]").textContent = `Contient : ${CONTAINS}`;
    const caffeine = $("[data-caffeine]");
    caffeine.hidden = !n.caffeine;
    caffeine.textContent = n.caffeine || "";
    $$("[data-nf-upc]").forEach(el => (el.textContent = p.upc));
  }

  /* Buy-card gallery, rebuilt for every flavor:
     - one front-of-pack image per size that exists in this flavor (clicking one selects that size,
       so the photo and price always describe the same variant)
     - plus photography that belongs to this flavor only */
  // The thumbnail strip and image caption are optional: the page may leave them out.
  const thumbsEl = $("#thumbs"), mediaNote = $("#mediaNote");
  const viewId = () => (state.view === "front" ? `pack-${state.size}` : state.view);
  function galleryFor() {
    const f = getFlavor(state.flavor);
    const packs = STORE.sizes.filter(s => f.packs[s.id]).map(s => {
      const p = f.packs[s.id];
      return { id: `pack-${s.id}`, size: s.id, src: p.src, sm: p.sm, w: p.w, h: p.h,
        alt: `${STORE.product.brand} ${STORE.product.name}, ${f.name}, pot de ${s.label}, face avant`,
        note: `Image : ${f.name}, ${s.label} (${p.netLb} / ${p.net})`, label: `${f.name}, pot de ${s.label}` };
    });
    return [...packs, ...(EXTRAS[f.id] || [])];
  }
  function renderGallery() {
    const views = galleryFor();
    if (!views.some(v => v.id === viewId())) state.view = "front";
    if (thumbsEl) thumbsEl.innerHTML = views.map(v => `<button type="button" class="thumb ${v.size ? "" : "thumb--photo"}" data-view="${v.id}" ${v.size ? `data-size="${v.size}"` : ""} aria-pressed="${v.id === viewId()}" aria-label="${esc(v.label)}"><img src="${v.sm || v.src}" alt="" width="${v.w}" height="${v.h}" loading="lazy" /></button>`).join("");
    showView(viewId(), views);
  }
  function showView(id, views = galleryFor()) {
    const v = views.find(x => x.id === id) || views[0];
    state.view = v.size ? "front" : v.id;
    if (mediaNote) mediaNote.textContent = v.note;
    if (thumbsEl) $$(".thumb", thumbsEl).forEach(t => t.setAttribute("aria-pressed", String(t.dataset.view === v.id)));
    zoom.classList.remove("is-zoomed");
    if (zoomImg.getAttribute("src") === v.src) { zoomImg.alt = v.alt; Object.assign(zoomImg.dataset, { view: state.view, flavor: state.flavor, size: state.size }); return; }

    // Swap in a fresh <img>: it is decoded off-screen first, so the old pack stays until the new one is
    // ready (no blank frame, never a half-loaded image), then it replaces the old node in one step.
    const img = zoomImg.cloneNode(false);
    img.removeAttribute("loading");
    Object.assign(img.dataset, { view: state.view, flavor: state.flavor, size: state.size });
    img.width = v.w; img.height = v.h;
    img.alt = v.alt;
    img.src = v.src;
    const token = ++swapToken, photo = !v.size;
    const swap = () => {
      if (token !== swapToken) return; // a newer selection won
      zoomImg.replaceWith(img);
      zoomImg = img;
      zoom.classList.toggle("is-photo", photo);
      if (!reduceMotion) img.animate?.([{ opacity: 0, transform: "translateY(14px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 520, easing: "cubic-bezier(.16,1,.3,1)" });
    };
    if (typeof img.decode === "function") img.decode().then(swap, swap); else swap();
  }
  thumbsEl?.addEventListener("click", e => {
    const t = e.target.closest(".thumb");
    if (!t) return;
    if (t.dataset.size && t.dataset.size !== state.size) { state.size = t.dataset.size; state.view = "front"; updateConfigurator(); }
    else showView(t.dataset.view);
  });

  // Warm the cache: hovering or focusing a flavor fetches its large image before the click
  const preloaded = new Set();
  const preload = id => {
    const p = getPack(id, getFlavor(id)?.packs?.[state.size] ? state.size : firstSizeFor(getFlavor(id) || {}));
    if (p && !preloaded.has(p.src)) { preloaded.add(p.src); new Image().src = p.src; }
  };
  flavorRadios.forEach(r => ["pointerenter", "focus"].forEach(ev => r.addEventListener(ev, () => preload(r.dataset.id), { passive: true })));

  /* ---------------------------------------------------------
     Tabs
     --------------------------------------------------------- */
  const tabs = $$("[role='tab']");
  const indicator = $(".tab-indicator");
  const moveIndicator = tab => {
    indicator.style.width = `${tab.offsetWidth}px`;
    indicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  };
  function selectTab(tab, focus = true) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      panel.hidden = !on;
      panel.classList.toggle("is-active", on);
    });
    moveIndicator(tab);
    if (focus) tab.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t, false));
    t.addEventListener("keydown", e => {
      const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
      if (!(e.key in map)) return;
      e.preventDefault();
      selectTab(tabs[(map[e.key] + tabs.length) % tabs.length]);
    });
  });
  addEventListener("resize", () => moveIndicator($("[role='tab'][aria-selected='true']")));
  // re-measure once web fonts are in, under whichever tab is selected by then
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => moveIndicator($("[role='tab'][aria-selected='true']")));
  moveIndicator(tabs[0]);


  /* ---------------------------------------------------------
     Reviews, FAQ
     --------------------------------------------------------- */
  // Reviews: only the sample (fictional) reviews from STORE.sampleReviews, always labelled as examples.
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>';
  const starsHTML = (value, label = true) => `<span class="stars" ${label ? `role="img" aria-label="${String(value).replace(".", ",")} sur 5 étoiles"` : 'aria-hidden="true"'}>${
    // each star is filled by its share of the value, so an average of 4.5 shows four and a half stars
    [1, 2, 3, 4, 5].map(n => `<i>${STAR}<b style="width:${Math.round(clamp(value - n + 1, 0, 1) * 100)}%">${STAR}</b></i>`).join("")}</span>`;
  const initials = name => name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();

  // One sample review card (the note above the grid says they are fictional).
  const reviewCard = r => `
        <figure class="review review--sample">
          <div class="review-top">${starsHTML(r.rating)}</div>
          <blockquote>${esc(r.text)}</blockquote>
          <figcaption class="review-foot">
            <span class="avatar" aria-hidden="true">${esc(initials(r.name))}</span>
            <div><b>${esc(r.name)}</b><span>${esc(STORE.product.name)} · ${esc(getFlavor(r.flavor).name)}</span></div>
          </figcaption>
        </figure>`;

  function renderReviews() {
    $("#reviewList").innerHTML = `
        <p class="review-samples-note"><b>Avis fictifs</b> Rédigés pour illustrer cette section. Ce ne sont pas des avis de clients.</p>
        <div class="review-grid">${STORE.sampleReviews.map(reviewCard).join("")}</div>`;
  }

  $("#faqList").innerHTML = STORE.faqs.map((f, i) => `
    <div class="acc"${f.lang ? ` lang="${f.lang}"` : ""}>
      <button type="button" class="acc-btn" id="faq-q${i}" aria-expanded="${i === 0}" aria-controls="faq-a${i}">
        <span>${esc(f.q)}</span><span class="acc-icon" aria-hidden="true"></span>
      </button>
      <div class="acc-panel" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"><div><p>${esc(f.a)}</p></div></div>
    </div>`).join("");
  const accBtns = $$(".acc-btn");
  accBtns.forEach(btn => btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    accBtns.forEach(b => b.setAttribute("aria-expanded", "false"));
    btn.setAttribute("aria-expanded", String(!open));
  }));

  /* ---------------------------------------------------------
     Promotion (Black Friday) + announcement bar
     --------------------------------------------------------- */
  function renderPromo() {
    const p = STORE.promo, base = STORE.sizes[0].price; // hero + CTA feature the 2 lb tub
    $$("[data-sale-badge]").forEach(el => { el.hidden = !p; if (p) el.textContent = `${p.short} −${p.pct} %`; });
    $$(".price-was").forEach(el => (el.hidden = !p));
    $("[data-promo-save]").hidden = !p;
    if (p) $$("[data-promo-pct]").forEach(el => (el.textContent = `−${p.pct} %`));
    $("[data-price-hero]").textContent = num(sale(base));
    $("[data-price-hero-was]").textContent = fmt(base);
    $("[data-cta-price]").textContent = fmt(sale(base));
    $("[data-cta-was]").textContent = fmt(base);
    $(".cta-price > span").textContent = p ? `${p.name} · pot de 2 lb dès` : "Pot de 2 lb dès";
    if (!p) document.documentElement.classList.add("announce-off");
  }
  $("#announceClose").addEventListener("click", () => {
    document.documentElement.classList.add("announce-off");
    try { sessionStorage.setItem("gsw-concept-announce", "closed"); } catch { /* storage unavailable */ }
    $(".brand").focus({ preventScroll: true }); // the button is gone: keep keyboard focus at the top
  });

  // Sliding announcement: repeat the message list until it covers the bar plus one list width, then
  // loop by exactly one list width so the slide is seamless. Copies are hidden from screen readers
  // and keyboard (inert); the slide pauses on hover/focus and is static with reduced motion.
  const ticker = $("#announceTrack");
  const announce = $("#announce");
  let tickerPaused = false;
  announce.addEventListener("pointerenter", () => (tickerPaused = true));
  announce.addEventListener("pointerleave", () => (tickerPaused = false));
  announce.addEventListener("focusin", () => (tickerPaused = true));
  announce.addEventListener("focusout", () => (tickerPaused = false));
  if (reduceMotion) {
    // No sliding with reduced motion: show one message at a time, switching every 4.5 s (pauses on hover/focus)
    const items = $$(".announce-list li", ticker);
    let cur = 0;
    announce.classList.add("is-static");
    items[0].classList.add("is-current");
    setInterval(() => {
      if (tickerPaused || document.hidden) return;
      items[cur].classList.remove("is-current");
      cur = (cur + 1) % items.length;
      items[cur].classList.add("is-current");
    }, 4500);
  }
  function buildTicker() {
    const list = $(".announce-list", ticker);
    $$(".announce-list[aria-hidden]", ticker).forEach(c => c.remove());
    const w = list.offsetWidth;
    if (reduceMotion || !w) return;
    const copies = Math.ceil(ticker.parentElement.offsetWidth / w);
    for (let i = 0; i < Math.max(1, copies); i++) {
      const c = list.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      c.inert = true;
      $$("a", c).forEach(a => (a.tabIndex = -1));
      ticker.appendChild(c);
    }
    ticker.style.setProperty("--shift", `-${w}px`);
    ticker.style.setProperty("--dur", `${(w / 42).toFixed(1)}s`); // ≈ 42 px per second
  }
  let tickerW = innerWidth, tickerTimer;
  addEventListener("resize", () => {
    if (innerWidth === tickerW) return;
    tickerW = innerWidth;
    clearTimeout(tickerTimer);
    tickerTimer = setTimeout(buildTicker, 200);
  });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(buildTicker); // measure with real fonts

  /* ---------------------------------------------------------
     Init
     --------------------------------------------------------- */
  renderPromo();
  renderReviews();
  updateConfigurator();
  observeReveals();

  // Expose a tiny API for manual testing in the console
  window.GSW = { STORE, state };
})();
