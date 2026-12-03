# 269 ICE

Redesign concept for [269ice.com](https://269ice.com/): an iced-jewellery brand selling chains, pendants, rings, earrings, bracelets and watches in diamond, gold and moissanite.

## Run it

It's a static site with no build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

An internet connection is needed for Google Fonts and GSAP (loaded from cdnjs).

## Structure

```
index.html        page markup
styles.css        all styles
js/main.js        interactions: 3D photo carousel, pinned horizontal "Drip",
                  vault filters, custom name pendant preview, materials accordion
assets/           logo + product photos
  ig/             crops from the brand's Instagram
  stock/          Unsplash photos (Unsplash License)
```

## Ordering

Every product links to WhatsApp with a pre-filled message. The number is set in `js/main.js` (`WA`) and in the `wa.me` links in `index.html`.
