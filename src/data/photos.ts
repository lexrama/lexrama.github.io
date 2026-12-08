// Edit photos.json to add, remove, reorder or caption photos, then run
// `npm run photos` to build the web-sized images and fill in dimensions.
import manifest from "./photos.json";

export type Collection = "digital" | "film";

type Entry = {
  collection: string;
  file: string;
  caption: string;
  width: number;
  height: number;
  cover?: boolean;
  featured?: boolean;
};

const THUMB_LONG_EDGE = 900;

const toPhoto = (p: Entry) => {
  const base = `/images/photos/${p.collection}/${p.file.replace(/\.[^.]+$/, "")}`;
  const scale = Math.min(1, THUMB_LONG_EDGE / Math.max(p.width, p.height));
  const thumb = {
    src: `${base}-sm.jpg`,
    width: Math.round(p.width * scale),
    height: Math.round(p.height * scale),
  };
  const full = { src: `${base}.jpg`, width: p.width, height: p.height };

  return {
    ...full,
    collection: p.collection as Collection,
    alt: p.caption,
    title: p.caption,
    thumb,
    // the album and lightbox pick the smallest source that fits
    srcSet: [thumb, full],
    cover: !!p.cover,
    featured: !!p.featured,
  };
};

export type Photo = ReturnType<typeof toPhoto>;

export const photos: Photo[] = (manifest as Entry[]).map(toPhoto);

export const photosIn = (collection: Collection) =>
  photos.filter((p) => p.collection === collection);

export const coverOf = (collection: Collection) =>
  photosIn(collection).find((p) => p.cover) ?? photosIn(collection)[0];

export const featuredPhotos = photos.filter((p) => p.featured);
