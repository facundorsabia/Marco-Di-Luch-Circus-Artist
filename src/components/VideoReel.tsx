import React, { useState } from 'react';
import { videos, type VideoItem } from '../data/videos';
import { ui, type SupportedLocale } from '../i18n/ui';
import { Play, ArrowRight, Volume2, Maximize, ChevronLeft, ChevronRight } from 'lucide-react';

interface VideoReelProps {
  lang: SupportedLocale;
}

export default function VideoReel({ lang }: VideoReelProps) {
  const [activeVideo, setActiveVideo] = useState<VideoItem>(videos[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const t = ui[lang].videos;

  const handleSelectVideo = (video: VideoItem) => {
    setActiveVideo(video);
    setIsPlaying(true);
  };

  const getDisciplineTag = (discipline: string) => {
    const d = discipline.toLowerCase();
    if (d.includes('fire') || d.includes('led')) return 'FIRE / LED';
    if (d.includes('acro') || d.includes('ground')) return 'ACROBATICS';
    return 'AERIAL';
  };

  return (
    <section className="section video-section" id="videos">
      <div className="container video-container">
        {/* Top Header & Stage Composition */}
        <div className="video-hero-layout">
          {/* Left Column: Big Editorial Typography */}
          <div className="video-left-editorial">
            <span className="video-red-tag">VIDEOS / SHOWREELS</span>

            <h2 className="video-giant-title">
              <span>WATCH.</span>
              <span>FEEL. BELIEVE.</span>
            </h2>

            <p className="video-editorial-sub">
              EXPLORE A COLLECTION OF CURATED SHOWREELS FEATURING AERIAL, ACROBATIC AND SENSORY PERFORMANCES FROM STAGE TO SKY.
            </p>

            <button
              type="button"
              className="btn-play-full-reel"
              onClick={() => {
                setActiveVideo(videos[0]);
                setIsPlaying(true);
              }}
            >
              <div className="play-icon-circle-sm">
                <Play size={14} className="play-triangle" />
              </div>
              <span className="btn-text">PLAY FULL SHOWREEL</span>
              <span className="time-text">03:42</span>
            </button>
          </div>

          {/* Right Cinema Screen with Neon Pillars */}
          <div className="cinema-stage-box">
            <div className="cinema-screen-container">
              {isPlaying ? (
                <iframe
                  src={`https://geo.dailymotion.com/player.html?video=${activeVideo.dailymotionId}&autoplay=1`}
                  title={activeVideo.title[lang]}
                  className="cinema-active-iframe"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div className="cinema-custom-poster" onClick={() => setIsPlaying(true)}>
                  {/* Neon Vertical Light Tubes */}
                  <div className="neon-light-tube poster-tube-left"></div>
                  <div className="neon-light-tube poster-tube-right"></div>

                  <img
                    src={activeVideo.thumbnail || '/img/Straps.png'}
                    alt={activeVideo.title[lang]}
                    className="cinema-poster-photo"
                    loading="lazy"
                  />
                  <div className="cinema-poster-shade"></div>

                  {/* Central Glowing Play Button */}
                  <button type="button" className="cinema-master-play" aria-label="Play video">
                    <Play size={24} className="master-triangle" />
                  </button>

                  {/* Custom Player Control Bar Mockup */}
                  <div className="cinema-scrub-bar">
                    <span className="scrub-time">01:12</span>
                    <div className="scrub-track">
                      <div className="scrub-progress" style={{ width: '38%' }}>
                        <div className="scrub-thumb"></div>
                      </div>
                    </div>
                    <span className="scrub-duration">03:42</span>

                    <div className="scrub-actions">
                      <span className="badge-hd">HD</span>
                      <Volume2 size={16} className="scrub-icon" />
                      <Maximize size={16} className="scrub-icon" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Video Cards Strip Below (7 Cards) */}
        <div className="video-carousel-wrapper">
          <div className="video-cards-grid">
            {videos.map((vid, index) => {
              const isCurrent = vid.id === activeVideo.id;
              const cardNum = `0${index + 1}`;
              const tag = getDisciplineTag(vid.discipline);

              return (
                <div
                  key={vid.id}
                  className={`video-curated-card ${isCurrent ? 'active-card' : ''}`}
                  onClick={() => handleSelectVideo(vid)}
                >
                  <div className="card-top-header">
                    <span className="card-idx">{cardNum}</span>
                    <span className="card-time">{vid.duration}</span>
                  </div>

                  <h4 className="card-title">{vid.title[lang]}</h4>

                  <div className="card-image-box">
                    <img
                      src={vid.thumbnail || '/img/Straps.png'}
                      alt={vid.title[lang]}
                      className="card-preview-img"
                      loading="lazy"
                    />
                    <div className="card-play-hover">
                      <Play size={16} className="play-triangle" />
                    </div>
                  </div>

                  <span className="card-bottom-discipline">{tag}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar: View All & Pagination */}
        <div className="video-bottom-controls">
          <a
            href="https://www.youtube.com/channel/UCqH4_LzVkIXQVYF6i3sO6iw"
            target="_blank"
            rel="noopener noreferrer"
            className="link-all-videos"
          >
            <span>VIEW ALL VIDEOS</span>
            <div className="arrow-circle">
              <ArrowRight size={14} />
            </div>
          </a>

          <div className="video-pagination">
            <span className={`page-idx ${currentPage === 1 ? 'active-page' : ''}`}>01</span>
            <span className={`page-idx ${currentPage === 2 ? 'active-page' : ''}`}>02</span>
            <span className={`page-idx ${currentPage === 3 ? 'active-page' : ''}`}>03</span>

            <div className="pagination-arrows">
              <button
                type="button"
                className="nav-arrow-btn"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="nav-arrow-btn"
                onClick={() => setCurrentPage((p) => Math.min(3, p + 1))}
                aria-label="Next page"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .video-section {
          position: relative;
          background: var(--bg-primary);
          padding-top: 5rem;
          padding-bottom: 6rem;
        }

        .video-container {
          display: flex;
          flex-direction: column;
          gap: 3.5rem;
        }

        /* Top Stage */
        .video-hero-layout {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 3.5rem;
          align-items: center;
        }

        .video-left-editorial {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .video-red-tag {
          font-family: var(--font-ui);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          color: var(--accent-crimson);
        }

        .video-giant-title {
          display: flex;
          flex-direction: column;
          font-size: clamp(3.2rem, 5.5vw, 5.4rem);
          line-height: 0.9;
          letter-spacing: 0.02em;
          color: #ffffff;
        }

        .video-editorial-sub {
          font-family: var(--font-ui);
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 440px;
        }

        .btn-play-full-reel {
          display: inline-flex;
          align-items: center;
          gap: 0.85rem;
          padding: 0.4rem 1.4rem 0.4rem 0.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 30, 39, 0.4);
          border-radius: var(--radius-full);
          width: fit-content;
          cursor: pointer;
          transition: all 0.25s ease;
          margin-top: 0.5rem;
        }

        .btn-play-full-reel:hover {
          background: rgba(255, 30, 39, 0.15);
          border-color: var(--accent-crimson);
          box-shadow: 0 0 25px rgba(255, 30, 39, 0.45);
          transform: translateY(-2px);
        }

        .play-icon-circle-sm {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255, 30, 39, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-crimson);
        }

        .btn-text {
          font-family: var(--font-ui);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: #ffffff;
        }

        .time-text {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--text-muted);
          padding-left: 0.5rem;
          border-left: 1px solid rgba(255, 255, 255, 0.15);
        }

        /* Cinema Screen */
        .cinema-stage-box {
          position: relative;
          width: 100%;
          border-radius: var(--radius-md);
          overflow: hidden;
          background: #020305;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.85);
        }

        .cinema-screen-container {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
        }

        .cinema-active-iframe {
          width: 100%;
          height: 100%;
          border: none;
        }

        .cinema-custom-poster {
          position: relative;
          width: 100%;
          height: 100%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .cinema-poster-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.6s var(--ease-out-expo);
        }

        .cinema-custom-poster:hover .cinema-poster-photo {
          transform: scale(1.04);
        }

        .cinema-poster-shade {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.65) 100%);
        }

        .poster-tube-left {
          left: 12%;
          top: 10%;
          bottom: 10%;
          z-index: 2;
        }

        .poster-tube-right {
          right: 12%;
          top: 10%;
          bottom: 10%;
          z-index: 2;
        }

        .cinema-master-play {
          position: absolute;
          width: 68px;
          height: 68px;
          border-radius: 50%;
          background: rgba(12, 14, 22, 0.7);
          border: 1.5px solid rgba(255, 30, 39, 0.8);
          box-shadow: 0 0 35px rgba(255, 30, 39, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          z-index: 5;
          transition: all 0.3s ease;
        }

        .cinema-custom-poster:hover .cinema-master-play {
          transform: scale(1.15);
          background: var(--accent-crimson);
          box-shadow: 0 0 50px rgba(255, 30, 39, 0.85);
        }

        .master-triangle {
          margin-left: 3px;
        }

        /* Scrubber Bar */
        .cinema-scrub-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 1rem 1.5rem;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, transparent 100%);
          display: flex;
          align-items: center;
          gap: 1rem;
          z-index: 5;
        }

        .scrub-time, .scrub-duration {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: #ffffff;
        }

        .scrub-track {
          flex: 1;
          height: 3px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 2px;
          position: relative;
        }

        .scrub-progress {
          height: 100%;
          background: var(--accent-crimson);
          border-radius: 2px;
          position: relative;
        }

        .scrub-thumb {
          position: absolute;
          right: -4px;
          top: -3px;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 0 8px var(--accent-crimson);
        }

        .scrub-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: #ffffff;
        }

        .badge-hd {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 700;
          color: var(--accent-crimson);
        }

        .scrub-icon {
          color: var(--text-secondary);
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .scrub-icon:hover {
          color: #ffffff;
        }

        /* 7 Video Cards Carousel */
        .video-carousel-wrapper {
          width: 100%;
          overflow-x: auto;
          padding-bottom: 0.5rem;
        }

        .video-cards-grid {
          display: grid;
          grid-template-columns: repeat(7, minmax(160px, 1fr));
          gap: 1rem;
        }

        .video-curated-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 0.6rem;
          padding: 0.85rem;
          background: rgba(10, 13, 20, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .video-curated-card:hover,
        .video-curated-card.active-card {
          background: rgba(16, 20, 32, 0.95);
          border-color: rgba(255, 30, 39, 0.5);
          box-shadow: 0 0 20px rgba(255, 30, 39, 0.2);
          transform: translateY(-3px);
        }

        .card-top-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-idx {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          color: var(--accent-crimson);
        }

        .card-time {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          color: var(--text-muted);
        }

        .card-title {
          font-family: var(--font-display);
          font-size: 1.15rem;
          letter-spacing: 0.04em;
          color: #ffffff;
          line-height: 1.1;
          min-height: 2.2em;
        }

        .card-image-box {
          position: relative;
          width: 100%;
          height: 110px;
          border-radius: 4px;
          overflow: hidden;
          background: #000;
        }

        .card-preview-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .video-curated-card:hover .card-preview-img {
          transform: scale(1.08);
        }

        .card-play-hover {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 0, 0, 0.45);
          opacity: 0;
          transition: opacity 0.2s ease;
          color: var(--accent-crimson);
        }

        .video-curated-card:hover .card-play-hover {
          opacity: 1;
        }

        .card-bottom-discipline {
          font-family: var(--font-ui);
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--accent-crimson);
          text-transform: uppercase;
        }

        /* Bottom Controls */
        .video-bottom-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        .link-all-videos {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          font-family: var(--font-ui);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: var(--accent-crimson);
          transition: all 0.2s ease;
        }

        .link-all-videos:hover {
          color: #ffffff;
        }

        .arrow-circle {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: 1px solid rgba(255, 30, 39, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-crimson);
          transition: all 0.2s ease;
        }

        .link-all-videos:hover .arrow-circle {
          background: var(--accent-crimson);
          color: #ffffff;
        }

        .video-pagination {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .page-idx {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-muted);
          cursor: pointer;
        }

        .page-idx.active-page {
          color: var(--accent-crimson);
          font-weight: 700;
        }

        .pagination-arrows {
          display: flex;
          gap: 0.5rem;
        }

        .nav-arrow-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          transition: all 0.2s ease;
        }

        .nav-arrow-btn:hover {
          border-color: var(--accent-crimson);
          color: var(--accent-crimson);
        }

        @media (max-width: 1024px) {
          .video-hero-layout {
            grid-template-columns: 1fr;
          }
          .video-cards-grid {
            grid-template-columns: repeat(4, minmax(160px, 1fr));
          }
        }

        @media (max-width: 640px) {
          .video-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
