import type { ImageMetadata } from "astro";

// Tutte le immagini in src/assets, caricate con i soli metadati (larghezza/altezza):
// la conversione e il ridimensionamento li fa <Image> al momento della build.
const all = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/**/*.{webp,jpg,jpeg,png}",
  { eager: true }
);

export type Img = { name: string; src: ImageMetadata };

const collator = new Intl.Collator("it", { numeric: true });

/** Immagini direttamente dentro `dir` (es. "progetti/casa-luzzatti"), ordinate per nome. */
export function imagesIn(dir: string, opts: { skipPreview?: boolean } = {}): Img[] {
  const prefix = `/src/assets/${dir.replace(/\/$/, "")}/`;
  return Object.entries(all)
    .filter(([path]) => path.startsWith(prefix) && !path.slice(prefix.length).includes("/"))
    .map(([path, mod]) => ({ name: path.slice(prefix.length), src: mod.default }))
    .filter(({ name }) => !(opts.skipPreview && /^preview\./i.test(name)))
    .sort((a, b) => collator.compare(a.name, b.name));
}

/** Una singola immagine, es. "disegni/001.webp". Undefined se non esiste. */
export function imageAt(path: string): ImageMetadata | undefined {
  return all[`/src/assets/${path}`]?.default;
}
