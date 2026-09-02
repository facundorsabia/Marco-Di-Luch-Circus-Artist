import React, { useState } from 'react';
import { experiences, type ExperienceItem } from '../data/experience';
import { ui, type SupportedLocale } from '../i18n/ui';
import { MapPin } from 'lucide-react';

interface ExperienceTimelineProps {
  lang: SupportedLocale;
}

export default function ExperienceTimeline({ lang }: ExperienceTimelineProps) {
  const [filter, setFilter] = useState<'all' | 'aerial' | 'trapeze' | 'coach'>('all');
  const t = ui[lang].experience;

  const filteredItems = experiences.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'aerial') return item.category === 'aerial' || item.category === 'ground';
    if (filter === 'trapeze') return item.category === 'trapeze';
    if (filter === 'coach') return item.category === 'coach';
    return true;
  });

  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        {/* Header */}
        <div className="experience-header-center">
          <span className="section-tag-red">CAREER MILESTONES</span>
          <h2 className="section-title-condensed">WORLDWIDE TOURING & PRODUCTIONS (2014 - 2024)</h2>
          <p className="section-subtitle-editorial">
            A timeline of 10+ years performing on world stages across Europe, the Americas, Asia, and Africa.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="timeline-filter-tabs">
          <button
            type="button"
            className={`filter-chip ${filter === 'all' ? 'active-chip' : ''}`}
            onClick={() => setFilter('all')}
          >
            ALL ACTS
          </button>
          <button
            type="button"
            className={`filter-chip ${filter === 'aerial' ? 'active-chip' : ''}`}
            onClick={() => setFilter('aerial')}
          >
            AERIAL SOLO / DUO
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
            className={`filter-chip ${filter === 'coach' ? 'active-chip' : ''}`}
            onClick={() => setFilter('coach')}
          >
            COACHING & RIGGING
          </button>
        </div>

        {/* Timeline Stream */}
        <div className="timeline-stream">
          <div className="timeline-center-line"></div>

          {filteredItems.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={item.id}
                className={`timeline-node ${isEven ? 'left-node' : 'right-node'} ${
                  item.highlight ? 'is-highlight' : ''
                }`}
              >
                {/* Year Marker */}
                <div className="timeline-marker">
                  <div className="marker-dot"></div>
                </div>

                {/* Timeline Card */}
                <div className="timeline-card glass-card-dark">
                  <div className="card-top-meta">
                    <span className="card-year-badge">{item.year}</span>
                    <span className="card-location">
                      <MapPin size={12} className="loc-icon" />
                      {item.location}
                    </span>
                  </div>

                  <h3 className="card-company">{item.company}</h3>
                  <h4 className="card-role">{item.role[lang]}</h4>
                  <p className="card-desc">{item.description[lang]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .experience-section {
          position: relative;
          background: var(--bg-primary);
        }

        .experience-header-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .timeline-filter-tabs {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-bottom: 4.5rem;
        }

        .filter-chip {
          padding: 0.4rem 1.15rem;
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

        .timeline-stream {
          position: relative;
          max-width: 1050px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .timeline-center-line {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 2px;
          background: linear-gradient(to bottom, transparent, rgba(255, 30, 39, 0.5) 15%, rgba(255, 30, 39, 0.5) 85%, transparent);
          transform: translateX(-50%);
        }

        .timeline-node {
          position: relative;
          width: 50%;
          display: flex;
          box-sizing: border-box;
        }

        .left-node {
          left: 0;
          padding-right: 3.5rem;
          justify-content: flex-end;
        }

        .right-node {
          left: 50%;
          padding-left: 3.5rem;
          justify-content: flex-start;
        }

        .timeline-marker {
          position: absolute;
          top: 1.5rem;
          width: 16px;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 5;
        }

        .left-node .timeline-marker {
          right: -8px;
        }

        .right-node .timeline-marker {
          left: -8px;
        }

        .marker-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--bg-black);
          border: 2px solid var(--accent-crimson);
          box-shadow: 0 0 10px var(--accent-crimson);
          transition: transform 0.2s ease;
        }

        .timeline-node:hover .marker-dot {
          transform: scale(1.5);
          background: var(--accent-crimson);
        }

        .timeline-card {
          width: 100%;
          max-width: 460px;
          padding: 1.6rem 2rem;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          position: relative;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .is-highlight .timeline-card {
          border-color: rgba(255, 30, 39, 0.45);
          box-shadow: 0 0 25px rgba(255, 30, 39, 0.15);
        }

        .card-top-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.8rem;
        }

        .card-year-badge {
          font-family: var(--font-mono);
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--accent-crimson);
        }

        .card-location {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          color: var(--text-muted);
          font-family: var(--font-ui);
          font-size: 0.72rem;
        }

        .loc-icon {
          color: var(--accent-crimson);
        }

        .card-company {
          font-family: var(--font-display);
          font-size: 1.65rem;
          color: #ffffff;
          letter-spacing: 0.04em;
          line-height: 1;
        }

        .card-role {
          font-family: var(--font-ui);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .card-desc {
          font-family: var(--font-body);
          font-size: 0.85rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .timeline-center-line {
            left: 12px;
          }

          .timeline-node {
            width: 100%;
            left: 0 !important;
            padding-left: 2.5rem !important;
            padding-right: 0 !important;
            justify-content: flex-start;
          }

          .left-node .timeline-marker,
          .right-node .timeline-marker {
            left: 4px;
            right: auto;
          }
        }
      `}</style>
    </section>
  );
}
