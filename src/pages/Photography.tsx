import { RowsPhotoAlbum } from "react-photo-album";
import { useState } from "react";
import { Link } from "react-router-dom";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "react-photo-album/rows.css";
import { Collection, coverOf, photosIn } from "../data/photos";

const PhotoGalleryView = ({ collection }: { collection: Collection }) => {
  const photos = photosIn(collection);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  return (
    <>
      <div className="max-w-6xl mx-auto px-6 pt-8 pb-6">
        <Link to="/photos" className="font-mono text-sm">
          ← photographs
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-12 [&_img]:cursor-zoom-in">
        <RowsPhotoAlbum
          photos={photos}
          onClick={({ index }) => setLightboxIndex(index)}
        />
      </div>

      <Lightbox
        index={lightboxIndex}
        slides={photos}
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

export const DigitalPage = () => <PhotoGalleryView collection="digital" />;

export const FilmPage = () => <PhotoGalleryView collection="film" />;

const COLLECTIONS: Collection[] = ["digital", "film"];

export const Photography = () => (
  <main className="max-w-3xl mx-auto px-6 pt-12 pb-24">
    <p className="m-0 mb-12 text-xl leading-relaxed">
      see more on my{" "}
      <a
        href="https://www.flickr.com/gp/133825690@N04/o1V00164Tp"
        target="_blank"
        rel="noreferrer"
      >
        flickr page!
      </a>
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
      {COLLECTIONS.map((collection) => (
        <Link
          key={collection}
          to={`/photos/${collection}`}
          className="no-underline group"
        >
          <img
            src={coverOf(collection).thumb.src}
            alt={`${collection} photography`}
            className="w-full aspect-[4/3] object-cover block group-hover:opacity-90"
          />
          <p className="m-0 mt-2 flex items-baseline justify-between">
            <span className="italic group-hover:text-accent">{collection}</span>
            <span className="font-mono text-xs text-muted">
              {photosIn(collection).length}
            </span>
          </p>
        </Link>
      ))}
    </div>

    <p className="mt-16 text-base text-muted m-0">
      to ask about any of these, write to{" "}
      <a href="mailto:alexaramachandran@gmail.com">
        alexaramachandran@gmail.com
      </a>
      .
    </p>
  </main>
);
