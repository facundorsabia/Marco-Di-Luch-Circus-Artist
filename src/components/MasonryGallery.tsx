import React, { useState, useEffect, useCallback } from 'react';
import { galleryItems, type GalleryItem } from '../data/gallery';
import { ui, type SupportedLocale } from '../i18n/ui';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface MasonryGalleryProps {
  lang: SupportedLocale;
}

export default function MasonryGallery({ lang }: MasonryGalleryProps) {
  const [filter, setFilter] = useState<'all' | 'pole' | 'straps' | 'rope' | 'trapeze' | 'fire' | 'bathtub'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const t = ui[lang].gallery;

  const filteredItems = galleryItems.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = 'auto';
  }, []);

  const nextLightbox = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => ((prev! + 1) % filteredItems.length));
  }, [lightboxIndex, filteredItems.length]);

  const prevLightbox = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! - 1 + filteredItems.length) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, nextLightbox, prevLightbox]);

  return (
    <section className="section gallery-master-section" id="gallery">
      <div className="container gallery-container">
        {/* Gallery Header Row (Matches Image 2) */}
        <div className="gallery-header-row">
          <div className="gallery-title-group">
            <h2 className="gallery-huge-title">GALLERY</h2>
            <p className="gallery-sub-text">
              A curated visual archive of performances that defy gravity and celebrate human potential.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="gallery-filter-chips">
            <button
              type="button"
              className={`filter-chip ${filter === 'all' ? 'active-chip' : ''}`}
              onClick={() => setFilter('all')}
            >
              ALL
            </button>
            <button
              type="button"
              className={`filter-chip ${filter === 'pole' ? 'active-chip' : ''}`}
              onClick={() => setFilter('pole')}
            >
              AERIAL POLE
            </button>
            <button
              type="button"
              className={`filter-chip ${filter === 'straps' ? 'active-chip' : ''}`}
              onClick={() => setFilter('straps')}
            >
              AERIAL STRAPS
            </button>
            <button
              type="button"
              className={`filter-chip ${filter === 'rope' ? 'active-chip' : ''}`}
              onClick={() => setFilter('rope')}
            >
              ROPE
            </button>
            <button
              type="button"
              className={`filter-chip ${filter === 'trapeze' ? 'active-chip' : ''}`}
              onClick={() => setFilter('trapeze')}
            >
              FLYING TRAPEZE
            </button>
            <button
              type="button"
              className={`filter-chip ${filter === 'fire' ? 'active-chip' : ''}`}
              onClick={() => setFilter('fire')}
            >
              FIRE & GROUND
            </button>
            <button
              type="button"
              className={`filter-chip ${filter === 'bathtub' ? 'active-chip' : ''}`}
              onClick={() => setFilter('bathtub')}
            >
              DUO ACTS
            </button>
          </div>
        </div>

        {/* Bento Grid Layout (Matches Image 2) */}
        <div className="gallery-bento-grid">
          {/* Card 01 - Large Vertical Left */}
          {filteredItems[0] && (
            <div className="bento-card bento-card-tall" onClick={() => openLightbox(0)}>
              <div className="bento-badge">
                <span className="bento-idx">01</span>
                <span className="bento-label">AERIAL POLE</span>
              </div>
              <img src={filteredItems[0].src} alt={filteredItems[0].alt} className="bento-img" />
              <div className="bento-overlay"></div>
            </div>
          )}

          {/* Card 03 - Corde Lisse */}
          {filteredItems[2] && (
            <div className="bento-card bento-card-c3" onClick={() => openLightbox(2)}>
              <div className="bento-badge">
                <span className="bento-idx">03</span>
                <span className="bento-label">CORDE LISSE</span>
              </div>
              <img src={filteredItems[2].src} alt={filteredItems[2].alt} className="bento-img" />
              <div className="bento-overlay"></div>
            </div>
          )}

          {/* Card 04 - Bathtub Act */}
          {filteredItems[3] && (
            <div className="bento-card bento-card-c4" onClick={() => openLightbox(3)}>
              <div className="bento-badge">
                <span className="bento-idx">04</span>
                <span className="bento-label">BATHTUB ACT</span>
              </div>
              <img src={filteredItems[3].src} alt={filteredItems[3].alt} className="bento-img" />
              <div className="bento-overlay"></div>
            </div>
          )}

          {/* Card 05 - Flying Trapeze */}
          {filteredItems[4] && (
            <div className="bento-card bento-card-c5" onClick={() => openLightbox(4)}>
              <div className="bento-badge">
                <span className="bento-idx">05</span>
                <span className="bento-label">FLYING TRAPEZE</span>
              </div>
              <img src={filteredItems[4].src} alt={filteredItems[4].alt} className="bento-img" />
              <div className="bento-overlay"></div>
            </div>
          )}

          {/* Card 02 - Aerial Straps Wide */}
          {filteredItems[1] && (
            <div className="bento-card bento-card-wide" onClick={() => openLightbox(1)}>
              <div className="bento-badge">
                <span className="bento-idx">02</span>
                <span className="bento-label">AERIAL STRAPS</span>
              </div>
              <img src={filteredItems[1].src} alt={filteredItems[1].alt} className="bento-img" />
              <div className="bento-overlay"></div>
            </div>
          )}

          {/* Card 06 - Fire Performance */}
          {filteredItems[5] && (
            <div className="bento-card bento-card-c6" onClick={() => openLightbox(5)}>
              <div className="bento-badge">
                <span className="bento-idx">06</span>
                <span className="bento-label">FIRE PERFORMANCE</span>
              </div>
              <img src={filteredItems[5].src} alt={filteredItems[5].alt} className="bento-img" />
              <div className="bento-overlay"></div>
            </div>
          )}

          {/* Card 07 - Duo Rope */}
          {filteredItems[6] && (
            <div className="bento-card bento-card-c7" onClick={() => openLightbox(6)}>
              <div className="bento-badge">
                <span className="bento-idx">07</span>
                <span className="bento-label">DUO ROPE</span>
              </div>
              <img src={filteredItems[6].src} alt={filteredItems[6].alt} className="bento-img" />
              <div className="bento-overlay"></div>
            </div>
          )}

          {/* Card 08 - Stage Still */}
          {filteredItems[7] && (
            <div className="bento-card bento-card-c8" onClick={() => openLightbox(7)}>
              <div className="bento-badge">
                <span className="bento-idx">08</span>
                <span className="bento-label">STAGE STILL</span>
              </div>
              <img src={filteredItems[7].src} alt={filteredItems[7].alt} className="bento-img" />
              <div className="bento-overlay"></div>
            </div>
          )}

          {/* Card 09 - Stage Still */}
          {filteredItems[8] && (
            <div className="bento-card bento-card-c9" onClick={() => openLightbox(8)}>
              <div className="bento-badge">
                <span className="bento-idx">09</span>
                <span className="bento-label">STAGE STILL</span>
              </div>
              <img src={filteredItems[8].src} alt={filteredItems[8].alt} className="bento-img" />
              <div className="bento-overlay"></div>
            </div>
          )}

          {/* Callout Quote Card - Bottom Right */}
          <div className="bento-quote-box">
            <div className="quote-red-indicator"></div>
            <h3 className="quote-text">
              MOMENTS OF STRENGTH, BEAUTY, AND SUSPENSION.
            </h3>
            <a href="#contact" className="link-full-experience">
              <span>VIEW FULL EXPERIENCE</span>
              <div className="quote-arrow-circle">
                <ArrowRight size={14} />
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div className="lightbox-cinema-backdrop" onClick={closeLightbox}>
          <div className="lightbox-cinema-box" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header-bar">
              <div className="lightbox-counter-label">
                <span>{`0${lightboxIndex + 1}`}</span>
                <span className="sep">/</span>
                <span>{`0${filteredItems.length}`}</span>
              </div>
              <span className="lightbox-title-text">{filteredItems[lightboxIndex].title[lang]}</span>
              <button type="button" className="lightbox-close" onClick={closeLightbox} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <div className="lightbox-img-stage">
              <button type="button" className="lightbox-arrow-btn left" onClick={prevLightbox} aria-label="Previous">
                <ChevronLeft size={28} />
              </button>
              <img
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].alt}
                className="lightbox-img-view"
              />
              <button type="button" className="lightbox-arrow-btn right" onClick={nextLightbox} aria-label="Next">
                <ChevronRight size={28} />
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .gallery-master-section {
          position: relative;
          background: var(--bg-primary);
          padding-top: 5rem;
          padding-bottom: 6rem;
        }

        .gallery-container {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        /* Header Row */
        .gallery-header-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .gallery-title-group {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .gallery-huge-title {
          font-family: var(--font-display);
          font-size: clamp(3.8rem, 6.5vw, 6.5rem);
          color: #ffffff;
          line-height: 0.88;
          letter-spacing: 0.02em;
        }

        .gallery-sub-text {
          font-family: var(--font-ui);
          font-size: 0.78rem;
          color: var(--text-secondary);
          letter-spacing: 0.05em;
          max-width: 420px;
          line-height: 1.5;
        }

        /* Filter Chips */
        .gallery-filter-chips {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.5rem;
        }

        .filter-chip {
          padding: 0.4rem 1.1rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-full);
          font-family: var(--font-ui);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .filter-chip:hover {
          color: #ffffff;
          border-color: rgba(255, 30, 39, 0.4);
        }

        .filter-chip.active-chip {
          background: var(--accent-crimson);
          border-color: var(--accent-crimson);
          color: #ffffff;
          box-shadow: 0 0 20px rgba(255, 30, 39, 0.5);
        }

        /* Bento Grid (Matching Image 2 Layout) */
        .gallery-bento-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 240px;
          gap: 1.25rem;
        }

        .bento-card {
          position: relative;
          border-radius: var(--radius-sm);
          overflow: hidden;
          background: #020305;
          border: 1px solid rgba(255, 255, 255, 0.08);
          cursor: pointer;
          transition: all 0.3s var(--ease-out-expo);
        }

        .bento-card:hover {
          border-color: rgba(255, 30, 39, 0.5);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.8), 0 0 20px rgba(255, 30, 39, 0.2);
          transform: translateY(-3px);
        }

        .bento-card-tall {
          grid-row: span 2;
        }

        .bento-card-wide {
          grid-column: span 1;
        }

        .bento-card-c4 {
          grid-column: span 2;
        }

        .bento-card-c5 {
          grid-row: span 2;
        }

        .bento-card-c6 {
          grid-column: span 1;
        }

        .bento-card-c7 {
          grid-column: span 1;
        }

        .bento-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .bento-idx {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          color: var(--accent-crimson);
        }

        .bento-label {
          font-family: var(--font-display);
          font-size: 1.15rem;
          color: #ffffff;
          letter-spacing: 0.05em;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.9);
        }

        .bento-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s var(--ease-out-expo);
        }

        .bento-card:hover .bento-img {
          transform: scale(1.06);
        }

        .bento-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(3, 5, 8, 0.8) 0%, transparent 60%);
          pointer-events: none;
        }

        /* Quote Box (Bottom Right) */
        .bento-quote-box {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 1.25rem;
          padding: 2rem;
          background: rgba(10, 13, 20, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-sm);
        }

        .quote-red-indicator {
          width: 24px;
          height: 3px;
          background: var(--accent-crimson);
          box-shadow: 0 0 10px var(--accent-crimson);
          border-radius: 2px;
        }

        .quote-text {
          font-family: var(--font-display);
          font-size: 1.65rem;
          line-height: 1.05;
          letter-spacing: 0.04em;
          color: #ffffff;
        }

        .link-full-experience {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          font-family: var(--font-ui);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: var(--accent-crimson);
          transition: color 0.2s ease;
        }

        .link-full-experience:hover {
          color: #ffffff;
        }

        .quote-arrow-circle {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 1px solid rgba(255, 30, 39, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Lightbox */
        .lightbox-cinema-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(3, 4, 7, 0.96);
          backdrop-filter: blur(25px);
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .lightbox-cinema-box {
          position: relative;
          width: 100%;
          max-width: 1100px;
          height: 90vh;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .lightbox-header-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .lightbox-counter-label {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--accent-crimson);
          display: flex;
          gap: 4px;
        }

        .sep { color: var(--text-muted); }

        .lightbox-title-text {
          font-family: var(--font-display);
          font-size: 1.25rem;
          color: #ffffff;
          letter-spacing: 0.05em;
        }

        .lightbox-close {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .lightbox-close:hover {
          background: var(--accent-crimson);
        }

        .lightbox-img-stage {
          position: relative;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          overflow: hidden;
        }

        .lightbox-img-view {
          max-width: 85%;
          max-height: 75vh;
          object-fit: contain;
          border-radius: var(--radius-sm);
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.95);
        }

        .lightbox-arrow-btn {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .lightbox-arrow-btn:hover {
          background: var(--accent-crimson);
          border-color: var(--accent-crimson);
        }

        @media (max-width: 1024px) {
          .gallery-bento-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 200px;
          }
          .bento-card-tall, .bento-card-c5 {
            grid-row: span 1;
          }
          .bento-card-c4 {
            grid-column: span 1;
          }
        }

        @media (max-width: 640px) {
          .gallery-bento-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
