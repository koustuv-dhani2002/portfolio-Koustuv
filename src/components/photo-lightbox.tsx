"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/icon";
import { PhotoItem } from "@/content/photography";
import { playSwitch } from "@/lib/sound-fx";

interface PhotoLightboxProps {
  photo: PhotoItem | null;
  allPhotos: PhotoItem[];
  onClose: () => void;
  onSelectPhoto: (photo: PhotoItem) => void;
}

export function PhotoLightbox({
  photo,
  allPhotos,
  onClose,
  onSelectPhoto,
}: PhotoLightboxProps) {
  const currentIndex = photo
    ? allPhotos.findIndex((p) => p.id === photo.id)
    : -1;

  const handlePrev = useCallback(() => {
    playSwitch();
    if (currentIndex <= 0) {
      onSelectPhoto(allPhotos[allPhotos.length - 1]);
    } else {
      onSelectPhoto(allPhotos[currentIndex - 1]);
    }
  }, [currentIndex, allPhotos, onSelectPhoto]);

  const handleNext = useCallback(() => {
    playSwitch();
    if (currentIndex >= allPhotos.length - 1) {
      onSelectPhoto(allPhotos[0]);
    } else {
      onSelectPhoto(allPhotos[currentIndex + 1]);
    }
  }, [currentIndex, allPhotos, onSelectPhoto]);

  useEffect(() => {
    if (!photo) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        handlePrev();
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        handleNext();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [photo, onClose, handlePrev, handleNext]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          className="photo-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo view: ${photo.title}`}
        >
          {/* Header Bar */}
          <div className="lightbox-header">
            <span className="lightbox-counter">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(allPhotos.length).padStart(2, "0")}
            </span>
            <span className="lightbox-category-tag">{photo.category}</span>
            <button
              className="lightbox-close-btn"
              onClick={onClose}
              aria-label="Close photo view (or press Escape)"
            >
              CLOSE <Icon name="close" />
            </button>
          </div>

          {/* Body Stage */}
          <div
            className="lightbox-body"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {allPhotos.length > 1 && (
              <button
                className="lightbox-nav-btn prev"
                onClick={handlePrev}
                aria-label="Previous photo (Left arrow)"
              >
                <Icon name="arrow-left" />
              </button>
            )}

            <div className="lightbox-image-container">
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                style={{ display: "flex", justifyContent: "center" }}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  width={photo.width}
                  height={photo.height}
                  className="lightbox-img"
                  priority
                  sizes="(max-width: 1024px) 95vw, 85vw"
                />
              </motion.div>
            </div>

            {allPhotos.length > 1 && (
              <button
                className="lightbox-nav-btn next"
                onClick={handleNext}
                aria-label="Next photo (Right arrow)"
              >
                <Icon name="arrow-right" />
              </button>
            )}
          </div>

          {/* Bottom HUD / EXIF Drawer */}
          <div className="lightbox-hud">
            <div className="lightbox-info-main">
              <h3 className="lightbox-photo-title">{photo.title}</h3>
              <div className="lightbox-photo-loc">
                <Icon name="map-pin" />
                <span>
                  {photo.location} — {photo.year}
                </span>
              </div>
              {photo.story && (
                <p className="lightbox-photo-story">{photo.story}</p>
              )}
            </div>

            <div className="lightbox-exif-grid">
              <div className="exif-chip">
                <span className="exif-chip-label">Camera</span>
                <span className="exif-chip-value">{photo.exif.camera}</span>
              </div>
              {photo.exif.lens && (
                <div className="exif-chip">
                  <span className="exif-chip-label">Lens</span>
                  <span className="exif-chip-value">{photo.exif.lens}</span>
                </div>
              )}
              {photo.exif.focalLength && (
                <div className="exif-chip">
                  <span className="exif-chip-label">Focal</span>
                  <span className="exif-chip-value">
                    {photo.exif.focalLength}
                  </span>
                </div>
              )}
              {photo.exif.aperture && (
                <div className="exif-chip">
                  <span className="exif-chip-label">Aperture</span>
                  <span className="exif-chip-value">{photo.exif.aperture}</span>
                </div>
              )}
              {photo.exif.shutter && (
                <div className="exif-chip">
                  <span className="exif-chip-label">Shutter</span>
                  <span className="exif-chip-value">{photo.exif.shutter}</span>
                </div>
              )}
              {photo.exif.iso && (
                <div className="exif-chip">
                  <span className="exif-chip-label">ISO</span>
                  <span className="exif-chip-value">{photo.exif.iso}</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
