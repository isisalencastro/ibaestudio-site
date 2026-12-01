# IBA Estúdio

🇺🇸 English · 🇧🇷 [Leia em português](README.pt-BR.md)

**Live:** [www.ibaestudio.com](https://www.ibaestudio.com)

Company website for IBA Estúdio, a games and animation studio for brands. A React + Tailwind CSS single-page app,
with Framer Motion in the components that already used it and Lenis for smooth scrolling. The site content is in
Brazilian Portuguese.

## Highlights

- **Per-route prerendering for SEO**: a post-build script writes `dist/<route>/index.html` with each route's own title,
  description, canonical and Open Graph tags, so Google, WhatsApp and LinkedIn see the right metadata without running JS.
- **Motion tokens as a single source of truth** (`src/lib/motion.js`), with `prefers-reduced-motion` fully respected.
- **Local accessibility gate** for contrast and accessible names, run before every release.
- **Visual verifier** that checks the live page at five viewport widths.
- **Bundle weight report** (raw and gzip) of the first load.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs the production build to `dist/`. The build has two steps: `vite build` and `scripts/prerender.mjs`.

To see how much a visitor downloads (JS, CSS and HTML of the first load, raw and gzipped):

```bash
npm run peso
```

## Motion (read before touching animations)

The numbers live in `src/lib/motion.js`, mirroring the Motion tokens section of `docs/DESIGN.md`. Do not invent new
values inside a component.

Three non-negotiable rules:

1. **`prefers-reduced-motion` wins.** The script in the `<head>` of `index.html` adds the `movimento` class to `<html>`
   only when JavaScript is available and the user has not asked for reduced motion. Every CSS rule that hides
   something to reveal it later is tied to that class. Without it, the site renders static and complete.
2. **Nothing is hidden with `display: none` or `visibility: hidden`.** Reveals use `transform` and `opacity`.
3. **Nothing depends on scrolling to exist.** What is on screen at first paint appears without scrolling; what is
   below enters as it approaches (top 85%). If the document can no longer scroll, everything left is revealed at once.

## Per-page head tags (read before adding a page)

The site is an SPA, but every URL is published with its own title, description, canonical and Open Graph tags. The
source of truth is the map in `src/lib/seo.js`:

- `Seo.jsx` applies the map during in-app navigation.
- `scripts/prerender.mjs` writes `dist/<route>/index.html` with that route's metadata at build time. That is the file
  Google, WhatsApp and LinkedIn read, since none of them execute the site's JavaScript.

**When creating a new page, add the route to the map and to `vercel.json`.** Otherwise the published HTML ships with
the default text and the route returns 404 to external visitors. New pages also need a `<Seo />` at the top, with no
props (props are for exceptions only).

## Structure

- `src/pages/`: pages (Home, Services, About, Contact, Policies, 404)
- `src/components/`: Header, Footer, Seo, floating WhatsApp button, Reveal, TituloRevelado, TransicaoPagina,
  LuzCartao, icons
- `src/lib/motion.js`: motion numbers (single source)
- `src/lib/revelacao.js`: decides when each block is revealed, with a single listener per page
- `src/lib/rolagemSuave.js`: Lenis, anchors offset by the navbar, scroll to top on route change
- `src/lib/magnetismo.js`: magnetic buttons, mouse only
- `src/lib/seo.js`: title and description per route (single source)
- `src/lib/site.js`: constants (WhatsApp, email) and link helpers
- `public/img/`: favicon and official logo
- `public/404.html`: error page served by Vercel for unknown URLs
- `public/robots.txt` and `public/sitemap.xml`: SEO
- `scripts/prerender.mjs`: writes per-route HTML after the build
- `scripts/peso.mjs`: measures build weight, raw and gzipped
- `verificador/verifica.cjs`: checks the published page at five widths
- `verificador/gate-acessibilidade.cjs`: **local** contrast and accessible-name gate, before publishing

## Releasing

With the local preview running (`npm run build && npm run preview`), run the accessibility gate. It is local on
purpose, not a routine against the live site:

```bash
npm run gate -- --local 4173 / /servicos /sobre /contato
```

Pushing to the main branch deploys to Vercel automatically. Before calling it done, run the verifier against the live
URL:

```bash
node verificador/verifica.cjs https://www.ibaestudio.com/servicos
```

And check the head the crawler reads (what `curl` returns, not what the screen shows):

```bash
curl -s https://www.ibaestudio.com/servicos | grep '<title>'
```

## Known issues (checked on 2026-09-20)

- On short pages, around 1024px wide, the floating WhatsApp button (`fixed right-5 bottom-5`, 56px) covers part of the
  "Privacy policy" link in the footer. Measured with `document.elementFromPoint` on a grid: 4 of 16 points of the link
  fall under the button; the center stays clickable. Mobile is not affected (checked at 360 and 390). Left pending
  because the fix changes the footer layout.

## Contact

- Email: contato@ibaestudio.com
