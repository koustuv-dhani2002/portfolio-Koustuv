"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/icon";
import {
  photographyData,
  PHOTOGRAPHY_CATEGORIES,
  PhotoCategory,
  PhotoItem,
} from "@/content/photography";
import { PhotoLightbox } from "@/components/photo-lightbox";
import { playSwitch } from "@/lib/sound-fx";
import "./photography.css";

export function PhotographySection() {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>("All");
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  // Compute category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: photographyData.length,
    };
    for (const p of photographyData) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  // Filtered photos
  const filteredPhotos = useMemo(() => {
    if (activeCategory === "All") return photographyData;
    return photographyData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="photography"
      className="photography-section wrap section"
      aria-labelledby="photography-title"
    >
      <div className="photography-header">
        <div className="photography-title-row">
          <h2 id="photography-title" className="photography-heading">
            PHOTOGRAPHY<span className="glitch-dot">.</span>
          </h2>
          <div className="photography-meta-badge">
            <span aria-hidden="true" />
            <span>{photographyData.length} FRAMES / VISUAL NOTES</span>
          </div>
        </div>

        <div className="photography-intro-text">
          <p className="photography-statement">
            Light, shadow, and quiet architecture — fleeting fragments from the
            road, daily wanders, and technical pauses.
          </p>
          <div className="photography-gear-notes">
            <p>
              <strong>TOOLS OF OBSERVATION:</strong> Documented on Sony α7 IV &amp;
              Fujifilm X100V with 35mm f/1.4 GM and 23mm f/2 prime glass.
            </p>
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <nav
        className="photography-filter-bar"
        aria-label="Filter photography by category"
      >
        {PHOTOGRAPHY_CATEGORIES.map((cat) => {
          const count = categoryCounts[cat] || 0;
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              className={`photography-filter-btn ${isActive ? "active" : ""}`}
              onClick={() => {
                playSwitch();
                setActiveCategory(cat);
              }}
              aria-pressed={isActive}
            >
              <span>{cat}</span>
              <span className="photography-filter-count">({count})</span>
            </button>
          );
        })}
      </nav>

      {/* Responsive Masonry Grid */}
      <motion.div layout className="photo-masonry">
        <AnimatePresence mode="popLayout">
          {filteredPhotos.map((photo) => (
            <motion.article
              layout
              key={photo.id}
              className="photo-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                playSwitch();
                setSelectedPhoto(photo);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  playSwitch();
                  setSelectedPhoto(photo);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View photo: ${photo.title}, taken in ${photo.location}`}
            >
              <div className="photo-card-img-wrap">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  width={photo.width}
                  height={photo.height}
                  className="photo-card-img"
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 33vw"
                />

                {/* Hover Vignette Overlay */}
                <div className="photo-card-overlay">
                  <div className="photo-overlay-top">
                    <span className="photo-badge-cat">{photo.category}</span>
                    <span className="photo-zoom-hint">
                      VIEW <Icon name="maximize" />
                    </span>
                  </div>

                  <div className="photo-overlay-bottom">
                    <h3 className="photo-card-title">{photo.title}</h3>
                    <div className="photo-card-sub">
                      <span className="photo-card-loc">
                        <Icon name="map-pin" />
                        {photo.location}
                      </span>
                      <span>·</span>
                      <span>{photo.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Fullscreen Interactive Lightbox Modal */}
      <PhotoLightbox
        photo={selectedPhoto}
        allPhotos={filteredPhotos}
        onClose={() => setSelectedPhoto(null)}
        onSelectPhoto={(p) => setSelectedPhoto(p)}
      />
    </section>
  );
}
