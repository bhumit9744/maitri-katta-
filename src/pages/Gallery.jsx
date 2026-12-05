import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { EditorialPageTransition } from '../components/common/MotionPrimitives';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MessageCircle,
  Maximize2
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import { GALLERY_ITEMS } from '../data/galleryData';
import './Gallery.css';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [touchStartX, setTouchStartX] = useState(null);

  const filteredPhotos = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => {
        if (activeFilter === 'celebrations') {
          return item.category === 'celebrations';
        }
        return item.category === activeFilter;
      });

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrevPhoto = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  }, [lightboxIndex, filteredPhotos.length]);

  const showNextPhoto = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev + 1) % filteredPhotos.length);
  }, [lightboxIndex, filteredPhotos.length]);

  // Keyboard navigation & body scroll lock (Lenis-aware)
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.__maitriLenis?.stop();

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevPhoto();
        if (e.key === 'ArrowRight') showNextPhoto();
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.__maitriLenis?.start();
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [lightboxIndex, showPrevPhoto, showNextPhoto]);

  // Touch swipe support for mobile lightbox
  const handleTouchStart = (e) => {
    setTouchStartX(e.changedTouches[0].screenX);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - touchStartX;
    if (diff > 50) showPrevPhoto();
    if (diff < -50) showNextPhoto();
    setTouchStartX(null);
  };

  const currentPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <EditorialPageTransition>
      <div className="gallery-editorial-page">
      {/* =========================================================================
          01. GALLERY EDITORIAL INTRODUCTION
          ========================================================================= */}
      <section className="gallery-editorial-hero" aria-label="Gallery Introduction">
        <div className="container-custom gallery-hero-inner">
          <div className="gallery-kicker-tag">
            <span className="kicker-bullet">✦</span>
            <span>MAITRI KATTA · THE GALLERY</span>
            <span className="kicker-bullet">✦</span>
          </div>

          <h1 className="gallery-giant-headline">LIFE AT MAITRI.</h1>

          <p className="gallery-editorial-subheading">
            Every picture has a story.
          </p>

          <p className="gallery-supporting-copy">
            Food, family, celebrations and moments worth remembering.
          </p>

          {/* Understated Filter Bar */}
          <div className="gallery-filter-bar" role="tablist" aria-label="Filter gallery photographs">
            <button
              type="button"
              className={`filter-tab-pill ${activeFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              <span>All Moments</span>
              <span className="filter-count">({GALLERY_ITEMS.length})</span>
            </button>
            <button
              type="button"
              className={`filter-tab-pill ${activeFilter === 'food' ? 'is-active' : ''}`}
              onClick={() => setActiveFilter('food')}
            >
              <span>The Food</span>
              <span className="filter-count">
                ({GALLERY_ITEMS.filter((i) => i.category === 'food').length})
              </span>
            </button>
            <button
              type="button"
              className={`filter-tab-pill ${activeFilter === 'garden' ? 'is-active' : ''}`}
              onClick={() => setActiveFilter('garden')}
            >
              <span>The Garden</span>
              <span className="filter-count">
                ({GALLERY_ITEMS.filter((i) => i.category === 'garden').length})
              </span>
            </button>
            <button
              type="button"
              className={`filter-tab-pill ${activeFilter === 'celebrations' ? 'is-active' : ''}`}
              onClick={() => setActiveFilter('celebrations')}
            >
              <span>The People & Moments</span>
              <span className="filter-count">
                ({GALLERY_ITEMS.filter((i) => i.category === 'celebrations').length})
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          02. IRREGULAR EDITORIAL MASONRY / FRAME SPREAD
          ========================================================================= */}
      <main className="gallery-spread-section" aria-label="Photograph Collection">
        <div className="container-custom">
          <div className="gallery-editorial-grid">
            {filteredPhotos.map((photo, index) => (
              <article
                key={photo.id}
                className={`gallery-editorial-card ${photo.gridClass}`}
                onClick={() => openLightbox(index)}
                role="button"
                tabIndex={0}
                aria-label={`Open photo: ${photo.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') openLightbox(index);
                }}
              >
                <div className="editorial-frame-inner">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="gallery-frame-photo"
                    loading={index < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                    width="600"
                    height="450"
                  />

                  {/* Minimalist Hover Overlay */}
                  <div className="frame-hover-overlay">
                    <div className="hover-maximize-glyph">
                      <Maximize2 size={20} />
                    </div>
                    <div className="hover-caption-meta">
                      <h3 className="hover-photo-title">{photo.title}</h3>
                      <p className="hover-photo-caption">{photo.caption}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      {/* =========================================================================
          03. GALLERY CLOSING SECTION
          ========================================================================= */}
      <section className="gallery-closing-section" aria-label="Gallery Conclusion">
        <div className="container-custom gallery-closing-inner">
          <div className="closing-accent-divider" aria-hidden="true">
            <span className="film-hole-dash" />
            <span className="film-hole-dash" />
            <span className="film-hole-dash" />
          </div>

          <h2 className="gallery-closing-headline">
            GOOD FOOD.<br />
            GREAT PEOPLE.<br />
            BETTER MEMORIES.
          </h2>

          <p className="gallery-closing-subline">
            Some moments are too good to keep in a frame.
          </p>

          <div className="gallery-closing-actions">
            <Link to="/menu" className="btn-gallery-menu">
              <span>EXPLORE COMPLETE MENU</span>
              <ArrowRight size={17} />
            </Link>

            <a
              href={RESTAURANT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gallery-whatsapp"
            >
              <MessageCircle size={17} />
              <span>BOOK TABLE ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          04. PREMIUM FULL-SCREEN LIGHTBOX VIEWER
          ========================================================================= */}
      {currentPhoto && (
        <div
          className="gallery-lightbox-backdrop"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${currentPhoto.title}`}
        >
          {/* Top Bar with Counter and Close Button */}
          <div className="lightbox-top-bar" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-counter-dock">
              <span className="lightbox-scene-num">SCENE {currentPhoto.scene}</span>
              <span className="lightbox-sep">/</span>
              <span className="lightbox-total">
                {lightboxIndex + 1} OF {filteredPhotos.length}
              </span>
              <span className="lightbox-pill-cat">{currentPhoto.categoryLabel}</span>
            </div>

            <button
              type="button"
              className="btn-lightbox-close"
              onClick={closeLightbox}
              aria-label="Close photo preview"
            >
              <X size={24} />
            </button>
          </div>

          {/* Center Stage with Prev / Next Arrow Controls */}
          <div
            className="lightbox-center-stage"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              className="lightbox-arrow-btn arrow-prev"
              onClick={showPrevPhoto}
              aria-label="Previous photograph"
            >
              <ChevronLeft size={28} />
            </button>

            <div className="lightbox-photo-canvas">
              <img
                src={currentPhoto.image}
                alt={currentPhoto.title}
                className="lightbox-display-img"
              />
            </div>

            <button
              type="button"
              className="lightbox-arrow-btn arrow-next"
              onClick={showNextPhoto}
              aria-label="Next photograph"
            >
              <ChevronRight size={28} />
            </button>
          </div>

          {/* Bottom Editorial Caption Bar */}
          <div className="lightbox-bottom-tray" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-caption-card">
              <h3 className="lightbox-photo-title">{currentPhoto.title}</h3>
              <p className="lightbox-photo-desc">{currentPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
    </EditorialPageTransition>
  );
}
