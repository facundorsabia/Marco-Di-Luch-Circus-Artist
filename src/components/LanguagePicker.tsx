import React, { useState, useRef, useEffect } from 'react';
import { locales, type SupportedLocale } from '../i18n/ui';
import { ChevronDown } from 'lucide-react';

interface LanguagePickerProps {
  currentLang: SupportedLocale;
}

export default function LanguagePicker({ currentLang }: LanguagePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectLang = (lang: SupportedLocale) => {
    localStorage.setItem('preferred_locale', lang);
    setIsOpen(false);
    if (lang === 'en') {
      window.location.href = '/';
    } else {
      window.location.href = `/${lang}`;
    }
  };

  const current = locales[currentLang] || locales.en;

  return (
    <div className="lang-picker-wrapper" ref={dropdownRef}>
      <button
        type="button"
        className="lang-picker-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Select Language"
        aria-expanded={isOpen}
      >
        <span className="lang-flag">{current.flag}</span>
        <span className="lang-code">{currentLang.toUpperCase()}</span>
        <ChevronDown size={13} className={`chevron-icon ${isOpen ? 'rotate' : ''}`} />
      </button>

      {isOpen && (
        <div className="lang-dropdown">
          {(Object.keys(locales) as SupportedLocale[]).map((lang) => {
            const item = locales[lang];
            const isActive = lang === currentLang;
            return (
              <button
                key={lang}
                type="button"
                className={`lang-option ${isActive ? 'active' : ''}`}
                onClick={() => handleSelectLang(lang)}
              >
                <span className="lang-flag">{item.flag}</span>
                <span className="lang-name">{item.name}</span>
                <span className="lang-badge">{lang.toUpperCase()}</span>
              </button>
            );
          })}
        </div>
      )}

      <style>{`
        .lang-picker-wrapper {
          position: relative;
          display: inline-block;
        }

        .lang-picker-btn {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 0.85rem;
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 9999px;
          color: #ffffff;
          font-family: var(--font-ui);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          transition: all 0.2s ease;
        }

        .lang-picker-btn:hover {
          border-color: var(--accent-crimson);
          background: rgba(255, 30, 39, 0.1);
        }

        .lang-flag {
          font-size: 0.95rem;
          line-height: 1;
        }

        .chevron-icon {
          color: var(--text-muted);
          transition: transform 0.2s ease;
        }

        .chevron-icon.rotate {
          transform: rotate(180deg);
        }

        .lang-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 165px;
          background: rgba(8, 10, 16, 0.96);
          backdrop-filter: blur(25px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-sm);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.8);
          padding: 0.4rem;
          z-index: 1000;
          display: flex;
          flex-direction: column;
          gap: 2px;
          animation: dropFadeIn 0.2s ease-out;
        }

        @keyframes dropFadeIn {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .lang-option {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 0.6rem;
          border-radius: var(--radius-xs);
          color: var(--text-secondary);
          font-size: 0.78rem;
          font-family: var(--font-ui);
          font-weight: 600;
          transition: all 0.2s ease;
          width: 100%;
          text-align: left;
        }

        .lang-option:hover {
          background: rgba(255, 30, 39, 0.12);
          color: #ffffff;
        }

        .lang-option.active {
          background: rgba(255, 30, 39, 0.2);
          color: var(--accent-crimson);
          font-weight: 700;
        }

        .lang-name {
          flex: 1;
        }

        .lang-badge {
          font-size: 0.68rem;
          font-family: var(--font-mono);
          opacity: 0.6;
        }
      `}</style>
    </div>
  );
}
