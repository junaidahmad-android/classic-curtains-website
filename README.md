# Classic Curtains: website

A static, single-page website for a made-to-measure curtain and blinds business in the UAE.
It uses plain HTML, CSS and JavaScript, with no build step and no dependencies, so GitHub Pages can host it as-is.

## Structure

```
index.html        page markup
css/styles.css    all styles (design tokens are at the top in :root)
js/main.js        mobile menu, scroll reveal, WhatsApp booking form
assets/           favicon
.nojekyll         tells GitHub Pages to serve files as they are
```

## Customise

| What | Where |
| --- | --- |
| Business name | Search for `Classic Curtains` in `index.html` and `js/main.js` |
| WhatsApp number | `WHATSAPP_NUMBER` in `js/main.js` and the `wa.me` link at the bottom of `index.html` |
| Phone, email, address, hours | Contact section in `index.html`, plus the JSON-LD block in `<head>` |
| Colours and fonts | CSS variables in `:root` at the top of `css/styles.css` |
| Reviews and stats | Replace the sample content with real data before going live |

Real project photos: the collection cards use CSS-drawn fabric swatches, so there are no image files to download.
To use photos instead, add a background image to a card, for example:
`<div class="card__swatch" style="background:url(assets/sheer.webp) center/cover"></div>`.

## Gallery photos

The photos in `assets/gallery/` come from Unsplash and may be used under the Unsplash License, which allows free commercial use without credit.
Some appear to be computer-generated interiors, so the section presents them as style ideas and not as completed projects.
Photos of your own installations will build more trust: replace the files, keeping the same names, or edit the `<figure>` blocks in the Gallery section of `index.html`.
Keep each photo around 1400px wide and under 400 KB so the page stays fast.

## Booking form

GitHub Pages cannot run server code, so the form builds a message and opens WhatsApp with the details filled in.
If you would rather receive email, point the form at a service such as Formspree.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy to GitHub Pages

1. Push these files to the root of a GitHub repository.
2. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, then choose `main` and `/ (root)`.
3. The site goes live at `https://<username>.github.io/<repo>/` within a minute or two.
