import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { ui, type SupportedLocale } from '../i18n/ui';

interface WhatsAppButtonProps {
  lang: SupportedLocale;
}

export default function WhatsAppButton({ lang }: WhatsAppButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const t = ui[lang].contact;
  const whatsappUrl = `https://wa.me/34657193633?text=${encodeURIComponent(t.whatsAppMsg)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp-btn"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Chat on WhatsApp"
    >
      <div className="whatsapp-icon-circle">
        <MessageCircle size={24} className="whatsapp-svg" />
      </div>
      <span className={`whatsapp-tooltip ${isHovered ? 'visible' : ''}`}>
        {t.whatsAppChat}
      </span>

      <style>{`
        .floating-whatsapp-btn {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 995;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
        }

        .whatsapp-icon-circle {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #25d366;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          box-shadow: 0 8px 25px rgba(37, 211, 102, 0.45);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
        }

        .whatsapp-icon-circle::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid rgba(37, 211, 102, 0.5);
          animation: pulseRing 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
        }

        @keyframes pulseRing {
          0% { transform: scale(0.9); opacity: 1; }
          70% { transform: scale(1.3); opacity: 0; }
          100% { transform: scale(1.3); opacity: 0; }
        }

        .floating-whatsapp-btn:hover .whatsapp-icon-circle {
          transform: scale(1.12);
          box-shadow: 0 12px 35px rgba(37, 211, 102, 0.7);
        }

        .whatsapp-tooltip {
          padding: 0.45rem 0.9rem;
          background: rgba(12, 12, 16, 0.9);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 9999px;
          font-family: 'Syne', sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          color: #ffffff;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
          opacity: 0;
          transform: translateX(10px);
          pointer-events: none;
          transition: all 0.25s ease;
          white-space: nowrap;
        }

        .whatsapp-tooltip.visible {
          opacity: 1;
          transform: translateX(0);
        }

        @media (max-width: 640px) {
          .floating-whatsapp-btn {
            bottom: 1.25rem;
            right: 1.25rem;
          }
          .whatsapp-tooltip {
            display: none;
          }
        }
      `}</style>
    </a>
  );
}
