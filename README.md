# ÉPOQUE — Maison d'horlogerie d'exception

Site vitrine de démonstration pour une maison fictive de curation de montres de luxe (vintage & contemporaines).

**Démo : front-end uniquement** — le panier (« l'écrin ») et la demande d'acquisition fonctionnent en local via `localStorage`, sans backend ni transaction réelle.

## Stack

- HTML / CSS / JavaScript vanilla, zéro build
- [GSAP 3](https://gsap.com/) + ScrollTrigger (CDN, avec SRI) pour les animations
- Typographies : Fraunces (display), Instrument Sans (UI), Spline Sans Mono (étiquettes techniques)
- Photographies : [Unsplash](https://unsplash.com/license)

## Lancer en local

```bash
python3 -m http.server 8742
# puis ouvrir http://localhost:8742/
```

## Structure

```
index.html              page unique (héro, manifeste, collections, galerie, maison)
assets/css/main.css     design system — papier ivoire, encre, bronze
assets/js/data.js       catalogue (9 pièces, 3 collections éditoriales)
assets/js/main.js       galerie, filtres, fiche produit, écrin, animations
assets/img/             photographies (1600px + variantes 800px)
```

*Projet de démonstration — les pièces, prix et la maison ÉPOQUE sont fictifs.*
