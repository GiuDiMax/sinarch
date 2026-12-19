# Sin Arch: note per Claude

Sito vetrina dello studio di architettura SIN ARCH (Bari). Sito statico in **Astro 7** + Tailwind 3 (via PostCSS, `postcss.config.cjs`), pubblicato su **GitHub Pages** (workflow `.github/workflows/deploy.yml`, parte a ogni push su `main`) con **Cloudflare** davanti al dominio `sin-arch.it`.

## Comandi
- `npm ci` poi `npm run dev` / `npm run build` (esegue `astro check` + build; circa 100 s, la maggior parte e' l'ottimizzazione delle immagini).
- Gestore pacchetti: **npm** (c'e' solo `package-lock.json`). Non reintrodurre `packageManager: pnpm`.
- Dominio: `SITE_URL` (env) sovrascrive `site` in `astro.config.mjs`; senza variabile vale `https://sin-arch.it`. Controlla canonical, sitemap, og:url.

## Struttura
- `src/content/{progetti,ricerca,news,disegni}/*.md`: una scheda per voce (schema in `src/content/config.ts`). Il CMS (Pages CMS) e' configurato in `.pages.yml`.
- `src/pages/<sezione>/index.astro` (griglia) e `[...slug].astro` (dettaglio). Home = slider a schermo intero.
- `src/assets/`: **tutte le immagini**. Convenzione per slug:
  - `progetti/<slug>/` e `ricerca/<slug>/`: foto della pagina; `preview.webp` = miniatura in griglia e immagine social; `swiper/` = slider "Disegni" (opzionale).
  - `disegni/<slug>.webp`, `news/<slug>.webp`, `slider/*.webp` (home).
  - Le immagini sono lette con `import.meta.glob` in `src/lib/images.ts` e passate a `<Image>` (`astro:assets`): srcset, WebP, lazy, width/height automatici. **Non rimetterle in `public/`**: li' non vengono ottimizzate.
- `public/`: solo `favicon.svg` e i PDF linkati dai `.md` di ricerca (`public/ricerca/<slug>/*.pdf`).
- Componenti chiave: `Head.astro` (meta, Open Graph, JSON-LD, font, script di pagina), `Gallery.astro` (Swiper), `Photos.astro` + `Lightbox.astro` (Fancybox, caricato solo dove serve), `Cornice.astro` (card in griglia).

## Convenzioni
- Lingua dei contenuti e dell'interfaccia: italiano. Solo tema chiaro (le classi `dark:` sono residui, non usarle).
- Per aggiungere un progetto: crea `src/content/progetti/<slug>.md` e la cartella `src/assets/progetti/<slug>/` con `preview.webp` e le foto. Le foto sono ordinate per nome (ordine numerico).
- Alt text: nome progetto + numero foto, generato dai componenti.
- ESLint: doppi apici e punto e virgola (`.eslintrc.cjs`).

## Cloudflare (stato verificato il 2026-12-19)
- Zona `sin-arch.it` (piano Free), proxy attivo davanti a GitHub Pages. HTML `DYNAMIC` (non in cache), asset statici in cache sull'edge.
- Impostazioni: Cache Level aggressive, Browser Cache TTL 4 h, nessuna Cache Rule, Rocket Loader **on**, Polish/Mirage off, Always Use HTTPS off.
- Dopo questa ottimizzazione gli asset sono in `/_astro/` con hash nel nome: si possono cacheare per un anno (`immutable`). Suggerito: Cache Rule `URI Path starts with /_astro/` con Edge TTL e Browser TTL 1 anno; valutare di spegnere Rocket Loader.
- Non salvare token o chiavi Cloudflare/R2 nel repository.

## Da sapere
- La chiave Google Maps e' in `src/pages/contatti.astro` (visibile al pubblico per natura): limitarla per referrer HTTP dalla console Google Cloud.
- Astro 7 richiede Node >= 22.23 (il workflow usa Node 22). Content collections con `glob` loader in `src/content.config.ts` (`entry.id`, non `slug`; `render(entry)`).
- `ClientRouter` (navigazione senza ricaricamento): gli script di pagina devono usare `astro:page-load` / `astro:after-swap`, non `load` / `DOMContentLoaded` (vedi la mappa in `contatti.astro`).
- `@astrojs/tailwind` non e' piu' usato (non supporta Astro 6+). Passare a Tailwind 4 e' un lavoro a parte.
- Dipendenze: `npm audit` mostra solo avvisi moderati indiretti negli strumenti di build (svgo, glob, postcss-selector-parser); nessuno critico/alto.
- Menu/logo bianchi: leggibili grazie al velo `header::before` in `custom.css`; non rimuoverlo.
