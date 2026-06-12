/* ÉPOQUE — interactions */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { watches, collections } = EPOQUE_DATA;

  const formatPrice = (n) =>
    new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(n);

  /* Échappement — les données sont internes (data.js), mais on reste robuste
     au cas où le catalogue serait un jour servi par une API. */
  const esc = (s) =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* Variante responsive si elle existe (assets/img/x.jpg -> x-800.jpg) */
  const srcset = (img) => `${img.replace(/\.jpg$/, "-800.jpg")} 800w, ${img} 1600w`;

  /* ---------- Verrou de défilement (compteur partagé panel/écrin) ---------- */
  let overlayCount = 0;
  const lockScroll = () => { if (++overlayCount === 1) document.body.style.overflow = "hidden"; };
  const unlockScroll = () => { if (--overlayCount <= 0) { overlayCount = 0; document.body.style.overflow = ""; } };

  /* ---------- Piège à focus pour les dialogues ---------- */
  function makeFocusTrap(containerEl) {
    const sel = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';
    function handler(e) {
      if (e.key !== "Tab") return;
      const els = $$(sel, containerEl).filter((el) => el.offsetParent !== null);
      if (!els.length) { e.preventDefault(); return; }
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }

  /* ---------- Rendu : collections ---------- */
  const collectionsList = $("#collectionsList");
  collections.forEach((c, i) => {
    const count = watches.filter((w) => w.collection === c.slug).length;
    const btn = document.createElement("button");
    btn.className = "collection-row";
    btn.dataset.collection = c.slug;
    btn.innerHTML = `
      <span class="collection-row__info">
        <span class="collection-row__num">N° 0${i + 1} — ${count} pièces</span>
        <span class="collection-row__title">${esc(c.titre)}</span>
        <span class="collection-row__sub">${esc(c.sousTitre)}</span>
      </span>
      <span class="collection-row__media"><img src="${c.image}" alt="" loading="lazy"></span>
    `;
    collectionsList.appendChild(btn);
  });

  collectionsList.addEventListener("click", (e) => {
    const row = e.target.closest(".collection-row");
    if (!row) return;
    activeCollection = row.dataset.collection;
    setFilter("toutes", { keepCollection: true });
    $("#galerie").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ---------- Rendu : galerie ---------- */
  const galleryGrid = $("#galleryGrid");
  const galleryCount = $("#galleryCount");
  let activeFilter = "toutes";
  let activeCollection = null;

  function renderGallery() {
    const visible = watches.filter((w) => {
      const eraOk = activeFilter === "toutes" || w.era === activeFilter;
      const colOk = !activeCollection || w.collection === activeCollection;
      return eraOk && colOk;
    });

    galleryGrid.innerHTML = "";
    visible.forEach((w) => {
      const card = document.createElement("button");
      card.className = "watch-card";
      card.dataset.id = w.id;
      card.innerHTML = `
        <span class="watch-card__media">
          <img src="${w.image}" srcset="${srcset(w.image)}" sizes="(max-width: 900px) 92vw, 38vw"
               alt="${esc(w.brand + " " + w.model + ", " + w.dial)}" loading="lazy">
          <span class="watch-card__tag">${w.era === "vintage" ? "Vintage " + w.year : w.year}</span>
          <span class="watch-card__discover" aria-hidden="true">Découvrir</span>
        </span>
        <span class="watch-card__meta">
          <span class="watch-card__brand">${esc(w.brand)}</span>
          <span class="watch-card__year mono">Réf. ${esc(w.reference)}</span>
        </span>
        <span class="watch-card__name">${esc(w.model)}</span>
        <span class="watch-card__price"><span>Prix</span><em>${formatPrice(w.price)}</em></span>
      `;
      galleryGrid.appendChild(card);
    });

    const label = activeCollection
      ? collections.find((c) => c.slug === activeCollection)?.titre
      : null;
    galleryCount.innerHTML = `${visible.length} pièce${visible.length > 1 ? "s" : ""}${
      label
        ? ` — ${esc(label)} <button class="gallery__clear" id="clearCollection" aria-label="Retirer le filtre de collection">✕</button>`
        : ""
    }`;

    if (!prefersReducedMotion && window.gsap) {
      gsap.fromTo(
        ".watch-card",
        { autoAlpha: 0, y: 40 },
        { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.07, overwrite: true }
      );
    }
  }

  galleryGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".watch-card");
    if (!card) return;
    const w = watches.find((x) => x.id === card.dataset.id);
    if (w) openPanel(w);
  });

  galleryCount.addEventListener("click", (e) => {
    if (e.target.closest("#clearCollection")) setFilter(activeFilter);
  });

  function setFilter(filter, { keepCollection = false } = {}) {
    activeFilter = filter;
    if (!keepCollection) activeCollection = null;
    $$(".filter-btn").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.filter === filter)
    );
    renderGallery();
  }

  $$(".filter-btn").forEach((btn) =>
    btn.addEventListener("click", () => setFilter(btn.dataset.filter))
  );

  /* ---------- Fiche produit ---------- */
  const panel = $("#productPanel");
  let lastFocused = null;
  let currentWatch = null;
  let releasePanelTrap = null;

  function openPanel(w) {
    currentWatch = w;
    lastFocused = document.activeElement;
    $("#panelBrand").textContent = `${w.brand} — ${w.era === "vintage" ? "Vintage" : "Contemporaine"}, ${w.year}`;
    $("#panelTitle").textContent = w.model;
    $("#panelHeadline").textContent = w.headline;
    $("#panelDesc").textContent = w.description;
    $("#panelProvenance").textContent = w.provenance;
    $("#panelPrice").textContent = formatPrice(w.price);
    const img = $("#panelImage");
    img.src = w.image;
    img.alt = `${w.brand} ${w.model} — ${w.dial}`;
    const altImg = $("#panelAltImage");
    altImg.src = w.altImage;
    altImg.alt = `${w.brand} ${w.model} — vue d’ambiance`;
    $("#panelSpecs").innerHTML = [
      ["Référence", w.reference],
      ["Année", w.year],
      ["Mouvement", w.movement],
      ["Boîtier", w.caseSize],
      ["Cadran", w.dial],
    ]
      .map(([dt, dd]) => `<div><dt>${esc(dt)}</dt><dd>${esc(dd)}</dd></div>`)
      .join("");

    updateAcquireBtn();
    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add("is-open"));
    lockScroll();
    releasePanelTrap = makeFocusTrap(panel);
    $(".product-panel__close").focus();
  }

  function closePanel() {
    if (panel.hidden) return;
    panel.classList.remove("is-open");
    releasePanelTrap?.();
    releasePanelTrap = null;
    unlockScroll();
    setTimeout(() => {
      panel.hidden = true;
      lastFocused?.focus();
    }, 650);
  }

  $$("[data-close-panel]").forEach((el) => el.addEventListener("click", closePanel));

  function updateAcquireBtn() {
    const btn = $("#panelAcquire");
    if (!currentWatch) return;
    const inCart = cart.includes(currentWatch.id);
    btn.disabled = inCart;
    btn.textContent = inCart ? "Déjà dans votre écrin" : "Acquérir cette pièce";
  }

  $("#panelAcquire").addEventListener("click", () => {
    if (!currentWatch || cart.includes(currentWatch.id)) return;
    cart.push(currentWatch.id);
    saveCart();
    updateAcquireBtn();
    closePanel();
    setTimeout(openCart, 350);
  });

  /* ---------- Écrin (panier) ---------- */
  const CART_KEY = "epoque-cart-v1";
  const cartDrawer = $("#cartDrawer");
  const cartCount = $("#cartCount");
  let cart = [];
  let releaseCartTrap = null;
  let lastFocusedCart = null;
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (Array.isArray(stored)) cart = stored.filter((id) => watches.some((w) => w.id === id));
  } catch (_) { cart = []; }

  function persistCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) {}
  }

  function saveCart() {
    persistCart();
    renderCart();
  }

  function updateCount() {
    cartCount.textContent = cart.length;
    cartCount.hidden = cart.length === 0;
    cartCount.setAttribute("aria-label", `${cart.length} pièce${cart.length > 1 ? "s" : ""} dans l’écrin`);
  }

  function renderCart() {
    updateCount();
    const itemsEl = $("#cartItems");
    const foot = $("#cartFoot");
    $("#cartConfirm").hidden = true;
    foot.hidden = cart.length === 0;

    if (cart.length === 0) {
      itemsEl.innerHTML = `<p class="cart-drawer__empty">Votre écrin est vide — pour l’instant.</p>`;
      return;
    }

    itemsEl.innerHTML = "";
    let total = 0;
    cart.forEach((id) => {
      const w = watches.find((x) => x.id === id);
      if (!w) return;
      total += w.price;
      const row = document.createElement("div");
      row.className = "cart-item";
      row.dataset.id = w.id;
      row.innerHTML = `
        <img src="${w.image}" alt="" role="presentation">
        <div>
          <p class="cart-item__brand">${esc(w.brand)}</p>
          <p class="cart-item__name">${esc(w.model)}</p>
          <p class="cart-item__price">${formatPrice(w.price)}</p>
        </div>
        <button class="cart-item__remove" aria-label="Retirer ${esc(w.brand + " " + w.model)}">Retirer</button>
      `;
      itemsEl.appendChild(row);
    });
    const summary = document.createElement("p");
    summary.className = "cart-drawer__summary mono";
    summary.textContent = `${cart.length} pièce${cart.length > 1 ? "s" : ""} sélectionnée${cart.length > 1 ? "s" : ""}`;
    itemsEl.appendChild(summary);
    $("#cartTotal").textContent = formatPrice(total);
  }

  $("#cartItems").addEventListener("click", (e) => {
    const btn = e.target.closest(".cart-item__remove");
    if (!btn) return;
    const id = btn.closest(".cart-item").dataset.id;
    cart = cart.filter((x) => x !== id);
    saveCart();
    updateAcquireBtn();
  });

  function openCart() {
    lastFocusedCart = document.activeElement;
    renderCart();
    cartDrawer.hidden = false;
    requestAnimationFrame(() => cartDrawer.classList.add("is-open"));
    lockScroll();
    releaseCartTrap = makeFocusTrap(cartDrawer);
    $(".cart-drawer__close").focus();
  }

  function closeCart() {
    if (cartDrawer.hidden) return;
    cartDrawer.classList.remove("is-open");
    releaseCartTrap?.();
    releaseCartTrap = null;
    unlockScroll();
    setTimeout(() => {
      cartDrawer.hidden = true;
      lastFocusedCart?.focus();
    }, 600);
  }

  $("#cartToggle").addEventListener("click", openCart);
  $$("[data-close-cart]").forEach((el) => el.addEventListener("click", closeCart));

  $("#checkoutBtn").addEventListener("click", () => {
    cart = [];
    persistCart();
    updateCount();
    updateAcquireBtn();
    $("#cartItems").innerHTML = "";
    $("#cartFoot").hidden = true;
    $("#cartConfirm").hidden = false;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (cartDrawer.classList.contains("is-open")) closeCart();
    else if (panel.classList.contains("is-open")) closePanel();
  });

  /* ---------- En-tête ---------- */
  const header = $("#siteHeader");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Préchargeur ---------- */
  const preloader = $("#preloader");
  let preloaderDone = false;
  function dismissPreloader() {
    if (preloaderDone) return;
    preloaderDone = true;
    preloader.classList.add("is-done");
  }
  window.addEventListener("load", () =>
    setTimeout(dismissPreloader, prefersReducedMotion ? 0 : 1400)
  );
  setTimeout(dismissPreloader, 4000); // garde-fou si "load" tarde

  /* ---------- Animations GSAP ---------- */
  renderGallery();
  updateCount();

  if (window.gsap && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);

    // Héro : lignes du titre
    gsap.fromTo(
      ".hero__line > span",
      { yPercent: 110 },
      { yPercent: 0, duration: 1.3, ease: "power4.out", stagger: 0.12, delay: 1.5 }
    );
    gsap.fromTo(
      ".hero__figure img",
      { scale: 1.25, autoAlpha: 0.6 },
      { scale: 1.12, autoAlpha: 1, duration: 2.2, ease: "power2.out", delay: 1.6 }
    );
    // Parallaxe douce de l’image héro
    gsap.to(".hero__figure img", {
      yPercent: 8,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });

    // Marquee infini
    const track = $("#marqueeTrack");
    track.append(...[...track.children].map((child) => child.cloneNode(true)));
    gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });

    // Reveals génériques
    $$(".reveal").forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }
      );
    });

    // Titres découpés mot à mot (sauf ceux contenant du markup : data-no-split)
    $$(".split-lines:not([data-no-split])").forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words
        .map((w) => `<span class="word" style="display:inline-block;overflow:hidden;vertical-align:top;"><span class="line-inner" style="display:inline-block;">${esc(w)}&nbsp;</span></span>`)
        .join("");
      gsap.fromTo(
        el.querySelectorAll(".line-inner"),
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 1.05,
          ease: "power4.out",
          stagger: 0.025,
          scrollTrigger: { trigger: el, start: "top 86%" },
        }
      );
    });

    // Titres avec markup conservé : simple reveal
    $$(".split-lines[data-no-split]").forEach((el) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%" },
        }
      );
    });

    // Lignes des collections
    $$(".collection-row").forEach((row) => {
      gsap.fromTo(
        row,
        { autoAlpha: 0, y: 36 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 90%" },
        }
      );
    });

    // Image de la maison : dévoilement
    gsap.fromTo(
      ".maison__figure img",
      { scale: 1.18 },
      {
        scale: 1,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: ".maison__figure", start: "top 80%" },
      }
    );

    // Mot géant du pied de page
    gsap.fromTo(
      ".site-footer__word",
      { yPercent: 30, autoAlpha: 0 },
      {
        yPercent: 0,
        autoAlpha: 1,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: { trigger: ".site-footer", start: "top 92%" },
      }
    );
  } else {
    // Sans GSAP / motion réduit : tout visible
    $$(".reveal").forEach((el) => (el.style.opacity = 1));
  }
})();
