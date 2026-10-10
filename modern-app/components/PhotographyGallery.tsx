"use client";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Camera } from "lucide-react";
import { cloudinaryImageUrl } from "../lib/cloudinary";
import type { Photograph } from "../lib/gallery";
import { RetroDialog } from "./RetroDialog";

function PhotoImage({
  photo,
  cloudName,
  variant,
  onFailure,
}: {
  photo: Photograph;
  cloudName: string;
  variant: "thumbnail" | "viewer";
  onFailure: () => void;
}) {
  const [state, setState] = useState<"loading" | "loaded" | "failed">(
    "loading",
  );
  const image = useRef<HTMLImageElement>(null);
  const source = cloudinaryImageUrl(cloudName, photo.publicId, variant);
  useEffect(() => {
    // A cached load or error can finish before React attaches image handlers.
    if (image.current?.complete) {
      if (image.current.naturalWidth > 0) setState("loaded");
      else {
        setState("failed");
        onFailure();
      }
    }
  }, [onFailure, source]);
  return (
    <span
      className={`photo-image photo-image-${variant}`}
      aria-busy={state === "loading" && !!source}
      style={
        variant === "viewer"
          ? { aspectRatio: `${photo.width} / ${photo.height}` }
          : undefined
      }
    >
      {state !== "failed" && source && (
        <img
          ref={image}
          src={source}
          srcSet={
            variant === "thumbnail"
              ? [320, 640, 960]
                  .map(
                    (width) =>
                      `${cloudinaryImageUrl(cloudName, photo.publicId, variant, width)} ${width}w`,
                  )
                  .join(", ")
              : undefined
          }
          sizes={
            variant === "thumbnail"
              ? "(max-width: 359px) 85vw, (max-width: 575px) 40vw, (max-width: 1100px) 40vw, 360px"
              : undefined
          }
          alt={photo.alt}
          width={variant === "thumbnail" ? 640 : photo.width}
          height={variant === "thumbnail" ? 480 : photo.height}
          loading={variant === "thumbnail" ? "lazy" : "eager"}
          decoding="async"
          className={state === "loaded" ? "is-loaded" : ""}
          onLoad={() => setState("loaded")}
          onError={() => {
            setState("failed");
            onFailure();
          }}
        />
      )}
      {(state !== "loaded" || !source) && (
        <span className="photo-placeholder">
          <Camera size={24} strokeWidth={1.5} aria-hidden="true" />
          <span>
            {state === "failed" || !source
              ? "FRAME UNAVAILABLE"
              : "LOADING FRAME..."}
          </span>
        </span>
      )}
    </span>
  );
}

export function PhotographyGallery({
  photos,
  cloudName,
}: {
  photos: readonly Photograph[];
  cloudName: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [offline, setOffline] = useState(false);
  const [failed, setFailed] = useState(false);
  const titleId = useId();
  const descriptionId = useId();
  const onFailure = useCallback(() => setFailed(true), []);
  const close = useCallback(() => setSelected(null), []);
  const step = useCallback(
    (direction: -1 | 1) =>
      setSelected((index) =>
        index === null
          ? null
          : (index + direction + photos.length) % photos.length,
      ),
    [photos.length],
  );
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  const configured = !!cloudinaryImageUrl(
    cloudName,
    "configuration-check",
    "thumbnail",
  );
  const current = selected === null ? null : photos[selected];
  return (
    <section className="clicks-page" aria-labelledby="clicks-heading">
      <header className="clicks-heading">
        <h1 id="clicks-heading">BEST_CLICKS.EXE</h1>
        <p>A COLLECTION OF MOMENTS THROUGH MY LENS.</p>
      </header>
      {!configured || !photos.length ? (
        <div className="clicks-empty">
          <Camera size={48} strokeWidth={1} aria-hidden="true" />
          <h2>THE NEXT FRAME IS STILL DEVELOPING.</h2>
          <p>
            No photographs loaded yet. Come back soon for a collection of
            moments, captured one click at a time.
          </p>
        </div>
      ) : (
        <>
          {(offline || failed) && (
            <p className="photo-notice" role="status">
              {offline
                ? "OFFLINE. Photographs need an internet connection. The rest of the computer is still ready."
                : "Some frames could not be loaded. Check your connection or try again later."}
            </p>
          )}
          <ul className="photo-grid" aria-label="Photographs">
            {photos.map((photo, index) => (
              <li key={photo.id}>
                <button
                  type="button"
                  className="photo-card"
                  aria-label={`View ${photo.title}`}
                  onClick={() => setSelected(index)}
                >
                  <PhotoImage
                    photo={photo}
                    cloudName={cloudName}
                    variant="thumbnail"
                    onFailure={onFailure}
                  />
                  <span className="photo-card-title">{photo.title}</span>
                  {photo.category && (
                    <span className="photo-category">{photo.category}</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <AnimatePresence>
        {current && (
          <RetroDialog
            labelId={titleId}
            descriptionId={current.description ? descriptionId : undefined}
            onClose={close}
            onArrow={step}
          >
            <button
              type="button"
              data-dialog-close
              className="photo-close"
              onClick={close}
            >
              Close [esc]
            </button>
            <div className="photo-viewer-frame">
              <PhotoImage
                key={current.id}
                photo={current}
                cloudName={cloudName}
                variant="viewer"
                onFailure={onFailure}
              />
            </div>
            <div className="photo-caption" aria-live="polite">
              <h2 id={titleId}>{current.title}</h2>
              {current.description && (
                <p id={descriptionId}>{current.description}</p>
              )}
            </div>
            <div className="photo-controls">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={photos.length < 2}
                aria-label="Previous photograph"
              >
                ◀ <span>Prev</span>
              </button>
              <span role="status">
                {(selected ?? 0) + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={photos.length < 2}
                aria-label="Next photograph"
              >
                <span>Next</span> ▶
              </button>
            </div>
          </RetroDialog>
        )}
      </AnimatePresence>
    </section>
  );
}
