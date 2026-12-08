import { RowsPhotoAlbum } from "react-photo-album";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "react-photo-album/rows.css";

interface Photo {
  src: string;
  width: number;
  height: number;
  title?: string;
  description?: string;
}

interface LightboxSlide {
  src: string;
  width: number;
  height: number;
  title?: string;
  description?: string;
}

type PhotoOrientation = "vertical" | "horizontal";

const PHOTO_DIMENSIONS = {
  vertical: { width: 2, height: 3 },
  horizontal: { width: 3, height: 2 },
} as const;

const LIGHTBOX_DIMENSIONS = {
  vertical: { width: 1600, height: 2400 },
  horizontal: { width: 2400, height: 1600 },
} as const;

const IMAGE_PATHS = {
  digital: "../images/photography/digital",
  film: "../images/photography/film",
} as const;

const createPhoto = (
  filename: string,
  orientation: PhotoOrientation,
  basePath: string,
  title?: string,
  description?: string,
): Photo => ({
  src: `${basePath}/${filename}`,
  ...PHOTO_DIMENSIONS[orientation],
  ...(title && { title }),
  ...(description && { description }),
});

const convertToLightboxSlides = (photos: Photo[]): LightboxSlide[] =>
  photos.map((photo) => ({
    src: photo.src,
    ...(photo.width === 2
      ? LIGHTBOX_DIMENSIONS.vertical
      : LIGHTBOX_DIMENSIONS.horizontal),
    ...(photo.title && { title: photo.title }),
    ...(photo.description && { description: photo.description }),
  }));

const digitalPhotoList: Array<[string, PhotoOrientation, string?, string?]> = [
  ["portfolio_1.jpg", "vertical", "astoria, queens, nyc"],
  ["portfolio_2.jpg", "vertical", "astoria, queens, nyc"],
  ["portfolio_3.jpg", "horizontal", "metropolitan museum of art, nyc"],
  ["portfolio_14.jpg", "horizontal", "greenwich, ct"],
  ["portfolio_15.jpg", "vertical", "central park, nyc"],
  ["portfolio_16.jpg", "horizontal", "central park, nyc"],
  ["portfolio_4.jpg", "horizontal", "orlando, fl"],
  ["portfolio_5.jpg", "vertical", "amherst, ma"],
  ["portfolio_6.jpg", "horizontal", "amherst, ma"],
  ["portfolio_7.jpg", "vertical", "stanford, ca"],
  ["portfolio_8.jpg", "vertical", "stanford, ca"],
  ["portfolio_9.jpg", "vertical", "stanford, ca"],
  ["portfolio_10.jpg", "horizontal", "warwick, ny"],
  ["portfolio_11.jpg", "horizontal", "stanford, ca"],
  ["portfolio_12.jpg", "horizontal", "stanford, ca"],
];

const filmPhotoList: Array<[string, PhotoOrientation, string?, string?]> = [
  ["2.jpeg", "horizontal", "central park, nyc"],
  ["3.jpeg", "horizontal", "williamsburg, nyc"],
  ["4.png", "horizontal", "valletta, malta"],
  ["5.png", "horizontal", "marsaxlokk, malta"],
  ["6.png", "horizontal", "marsaxlokk, malta"],
  ["7.jpeg", "horizontal", "williamsburg, nyc"],
  ["8.png", "horizontal", "harrison, nj"],
  ["9.jpeg", "horizontal", "manhattan, nyc"],
  ["10.jpeg", "horizontal", "williamsburg, nyc"],
];

const digitalPhotos: Photo[] = digitalPhotoList.map(
  ([filename, orientation, title, description]) =>
    createPhoto(filename, orientation, IMAGE_PATHS.digital, title, description),
);

const filmPhotos: Photo[] = filmPhotoList.map(
  ([filename, orientation, title, description]) =>
    createPhoto(filename, orientation, IMAGE_PATHS.film, title, description),
);

const useImagePreloader = (photos: Photo[]) => {
  const [allLoaded, setAllLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const counted = new Set<string>();
    let loadedCount = 0;
    const totalCount = photos.length;

    const markLoaded = (src: string) => {
      if (counted.has(src)) return;
      counted.add(src);
      loadedCount++;
      if (loadedCount >= totalCount && isMounted) {
        setAllLoaded(true);
      }
    };

    photos.forEach((photo) => {
      const img = new Image();
      img.onload = () => markLoaded(photo.src);
      img.onerror = () => markLoaded(photo.src);
      img.src = photo.src;
    });

    return () => {
      isMounted = false;
    };
  }, [photos]);

  return allLoaded;
};

const Loading = () => (
  <p className="max-w-6xl mx-auto px-6 py-20 font-mono text-sm text-muted m-0">
    developing…
  </p>
);

interface PhotoGalleryViewProps {
  photos: Photo[];
}

const PhotoGalleryView = ({ photos }: PhotoGalleryViewProps) => {
  const allLoaded = useImagePreloader(photos);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const lightboxSlides = convertToLightboxSlides(photos);

  return (
    <>
      <div className="max-w-6xl mx-auto px-6 pt-8 pb-6">
        <Link to="/photos" className="font-mono text-sm">
          ← photographs
        </Link>
      </div>

      {!allLoaded && <Loading />}
      <div
        className={`max-w-6xl mx-auto px-6 pb-12 ${
          allLoaded
            ? ""
            : "fixed left-[-9999px] top-0 opacity-0 pointer-events-none"
        } [&_img]:cursor-zoom-in`}
      >
        <RowsPhotoAlbum
          photos={photos}
          onClick={({ index }) => setLightboxIndex(index)}
        />
      </div>

      <Lightbox
        index={lightboxIndex}
        slides={lightboxSlides}
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        carousel={{ finite: false }}
        controller={{ closeOnBackdropClick: true }}
        plugins={[Captions]}
        captions={{ descriptionTextAlign: "center" }}
        styles={{
          captionsTitleContainer: {
            top: "auto",
            bottom: 0,
          },
          captionsTitle: {
            textTransform: "lowercase",
            textAlign: "center",
            justifyContent: "center",
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            justifyItems: "center",
            fontSize: "1.05rem",
            fontWeight: "normal",
            fontStyle: "italic",
            fontFamily: "Newsreader, Georgia, serif",
          },
          captionsDescription: {
            textTransform: "lowercase",
          },
        }}
      />
    </>
  );
};

export const DigitalPage = () => <PhotoGalleryView photos={digitalPhotos} />;

export const FilmPage = () => <PhotoGalleryView photos={filmPhotos} />;

const COLLECTIONS = [
  {
    to: "/photos/digital",
    label: "digital",
    cover: "../images/photography/digital/portfolio_10.jpg",
    count: digitalPhotos.length,
  },
  {
    to: "/photos/film",
    label: "film",
    cover: "../images/photography/film/2.jpeg",
    count: filmPhotos.length,
  },
];

export const Photography = () => (
  <main className="max-w-3xl mx-auto px-6 pt-12 pb-24">
    <p className="m-0 mb-12 text-xl leading-relaxed">
      photographs, mostly of new york. the full archive lives on{" "}
      <a
        href="https://www.flickr.com/gp/133825690@N04/o1V00164Tp"
        target="_blank"
        rel="noreferrer"
      >
        flickr
      </a>
      .
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
      {COLLECTIONS.map(({ to, label, cover, count }) => (
        <Link key={to} to={to} className="no-underline group">
          <img
            src={cover}
            alt={`${label} photography`}
            className="w-full aspect-[4/3] object-cover block group-hover:opacity-90"
          />
          <p className="m-0 mt-2 flex items-baseline justify-between">
            <span className="italic group-hover:text-accent">{label}</span>
            <span className="font-mono text-xs text-muted">{count}</span>
          </p>
        </Link>
      ))}
    </div>

    <p className="mt-16 text-base text-muted m-0">
      to ask about any of these, write to{" "}
      <a href="mailto:alexaramachandran@gmail.com">alexaramachandran@gmail.com</a>.
    </p>
  </main>
);
