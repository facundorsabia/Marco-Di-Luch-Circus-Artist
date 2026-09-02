import React, { useState } from 'react';
import { ui, type SupportedLocale } from '../i18n/ui';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Lock } from 'lucide-react';

interface ContactFormProps {
  lang: SupportedLocale;
}

const eventTypes = [
  'CIRCUS PRODUCTION / TOUR',
  'DINNER SHOW / CABARET',
  'CORPORATE GALA / PRIVATE EVENT',
  'TELEVISION / ADVERTISING',
  'MASTERCLASS / COACHING',
  'OTHER INQUIRY',
];

export default function ContactForm({ lang }: ContactFormProps) {
  const t = ui[lang].contact;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    eventType: eventTypes[0],
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          locale: lang,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send booking inquiry');
      }

      setStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        eventType: eventTypes[0],
        message: '',
      });
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage(t.formError);
    }
  };

  return (
    <div className="booking-glass-card">
      {status === 'success' ? (
        <div className="booking-success-box">
          <CheckCircle2 size={44} className="success-icon-red" />
          <h3 className="success-heading">REQUEST TRANSMITTED</h3>
          <p className="success-sub">{t.formSuccess}</p>
          <button type="button" className="btn-reset-form" onClick={() => setStatus('idle')}>
            SEND ANOTHER REQUEST
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="booking-form-grid">
          {/* Input: Full Name */}
          <div className="input-row">
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="FULL NAME"
              className="editorial-input"
            />
          </div>

          {/* Input: Email Address */}
          <div className="input-row">
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="EMAIL ADDRESS"
              className="editorial-input"
            />
          </div>

          {/* Input: Company */}
          <div className="input-row">
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="COMPANY / AGENCY / PRODUCTION"
              className="editorial-input"
            />
          </div>

          {/* Radio Pills: Event Or Act Type (Matches Image 3) */}
          <div className="event-type-selection">
            <span className="selection-label">EVENT OR ACT TYPE</span>
            <div className="radio-chips-grid">
              {eventTypes.map((type) => {
                const isSelected = formData.eventType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    className={`radio-chip-btn ${isSelected ? 'selected' : ''}`}
                    onClick={() => setFormData({ ...formData, eventType: type })}
                  >
                    <span className={`chip-radio-circle ${isSelected ? 'checked' : ''}`}></span>
                    <span className="chip-text">{type}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Textarea: Message */}
          <div className="input-row">
            <span className="selection-label">MESSAGE</span>
            <textarea
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your event, dates, location, and any specific requirements..."
              className="editorial-textarea"
            />
          </div>

          {status === 'error' && (
            <div className="booking-error-alert">
              <AlertCircle size={16} />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Submit Button (Matches Image 3) */}
          <button type="submit" disabled={status === 'submitting'} className="btn-submit-booking">
            {status === 'submitting' ? (
              <>
                <Loader2 size={16} className="spin-loader" />
                <span>TRANSMITTING...</span>
              </>
            ) : (
              <>
                <span>SEND BOOKING REQUEST</span>
                <div className="btn-arrow-ring">
                  <ArrowRight size={14} />
                </div>
              </>
            )}
          </button>

          {/* Security Note */}
          <div className="security-notice">
            <Lock size={12} className="lock-icon" />
            <span>Your information is secure and will never be shared.</span>
          </div>
        </form>
      )}

      <style>{`
        .booking-glass-card {
          position: relative;
          background: rgba(9, 12, 19, 0.82);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-md);
          padding: 2.25rem 2rem;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.9);
        }

        .booking-form-grid {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .editorial-input, .editorial-textarea {
          width: 100%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-xs);
          padding: 0.9rem 1.1rem;
          color: #ffffff;
          font-family: var(--font-ui);
          font-size: 0.75rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          outline: none;
          transition: all 0.2s ease;
        }

        .editorial-input::placeholder, .editorial-textarea::placeholder {
          color: var(--text-muted);
        }

        .editorial-input:focus, .editorial-textarea:focus {
          border-color: rgba(255, 30, 39, 0.5);
          background: rgba(255, 255, 255, 0.04);
          box-shadow: 0 0 15px rgba(255, 30, 39, 0.2);
        }

        .event-type-selection {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          margin-top: 0.25rem;
        }

        .selection-label {
          font-family: var(--font-ui);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .radio-chips-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.6rem;
        }

        .radio-chip-btn {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          padding: 0.65rem 0.85rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-xs);
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
        }

        .radio-chip-btn:hover {
          border-color: rgba(255, 30, 39, 0.3);
          background: rgba(255, 30, 39, 0.04);
        }

        .radio-chip-btn.selected {
          border-color: rgba(255, 30, 39, 0.6);
          background: rgba(255, 30, 39, 0.08);
        }

        .chip-radio-circle {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 1.5px solid var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .chip-radio-circle.checked {
          border-color: var(--accent-crimson);
          background: var(--accent-crimson);
          box-shadow: 0 0 8px var(--accent-crimson);
        }

        .chip-text {
          font-family: var(--font-ui);
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: var(--text-secondary);
        }

        .radio-chip-btn.selected .chip-text {
          color: #ffffff;
        }

        /* Submit Button */
        .btn-submit-booking {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          width: 100%;
          padding: 0.95rem;
          background: rgba(255, 30, 39, 0.1);
          border: 1.5px solid var(--accent-crimson);
          border-radius: var(--radius-xs);
          color: #ffffff;
          font-family: var(--font-ui);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          cursor: pointer;
          box-shadow: 0 0 25px rgba(255, 30, 39, 0.35);
          transition: all 0.25s ease;
          margin-top: 0.5rem;
        }

        .btn-submit-booking:hover:not(:disabled) {
          background: var(--accent-crimson);
          box-shadow: 0 0 45px rgba(255, 30, 39, 0.7);
          transform: translateY(-2px);
        }

        .btn-arrow-ring {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
        }

        .security-notice {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          font-family: var(--font-ui);
          font-size: 0.65rem;
          color: var(--text-muted);
          letter-spacing: 0.04em;
        }

        .lock-icon {
          color: var(--text-muted);
        }

        /* Success & Error */
        .booking-success-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 3rem 1.5rem;
          gap: 1rem;
        }

        .success-icon-red {
          color: var(--accent-crimson);
        }

        .success-heading {
          font-family: var(--font-display);
          font-size: 2rem;
          color: #ffffff;
        }

        .success-sub {
          font-family: var(--font-ui);
          font-size: 0.85rem;
          color: var(--text-secondary);
          max-width: 380px;
        }

        .btn-reset-form {
          margin-top: 1rem;
          padding: 0.6rem 1.2rem;
          border: 1px solid var(--accent-crimson);
          border-radius: var(--radius-full);
          font-family: var(--font-ui);
          font-size: 0.7rem;
          font-weight: 700;
          color: #ffffff;
          cursor: pointer;
        }

        .booking-error-alert {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #ff6b85;
          font-size: 0.78rem;
          padding: 0.5rem;
        }

        .spin-loader {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 600px) {
          .radio-chips-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
