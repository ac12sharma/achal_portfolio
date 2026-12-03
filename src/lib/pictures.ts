export interface Picture {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

// Any screenshot dropped into src/assets/projects/ is resized and converted to AVIF/WebP at build time.
const pictures = import.meta.glob<Picture>("/src/assets/projects/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
  query: { w: "640;960;1280;1600", format: "avif;webp;jpg", as: "picture" },
});

export const pictureFor = (file: string | undefined) =>
  file ? pictures[`/src/assets/projects/${file}`] : undefined;
