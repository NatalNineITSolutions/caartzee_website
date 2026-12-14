'use client';
import React, { useEffect, useRef, useState } from 'react';
import { ShinyButton } from '@/components/ui/shiny-button';
import icons from './icons.json';

const WHATSAPP_URL =
  'https://wa.me/918122471994?text=Hi%20Caartzee%2C%20I%20would%20like%20to%20book%20a%20free%2030-minute%20demo%20for%20my%20retail%20shop.';

const groups = [
  [
    'Platform',
    [
      ['Online Store Builder', '#solution'],
      ['How the Demo Works', '#how-it-works'],
      ['Plans from Rs. 499', '#plans'],
      ['Questions & Answers', '#faq'],
    ],
  ],
  [
    'Developers',
    [
      ['Developers Partnership', '#developers-partnership'],
      ['Storefront APIs', '/documentation'],
      ['Affiliate & Partner Program', '/affiliates'],
      ['Themes & Plugins', '/plugins'],
    ],
  ],
  [
    'Company',
    [
      ['About Caartzee', '/about'],
      ['Retailers in Tamil Nadu', '#tamil-nadu'],
      ['Success Stories', '/success-stories'],
      ['Contact Us', '/contact-us'],
    ],
  ],
  [
    'Connect',
    [
      ['WhatsApp Demo', WHATSAPP_URL],
      ['LinkedIn', 'https://www.linkedin.com'],
      ['Instagram', 'https://www.instagram.com'],
      ['YouTube', 'https://www.youtube.com'],
    ],
  ],
];

const categories = [
  ['Strictly Necessary Cookies', 'Essential cookies keep this website and your privacy choices working.'],
  ['Functional Cookies', 'These cookies remember preferences and support enhanced website features.'],
  ['Performance Cookies', 'These cookies help measure visits and improve website performance.'],
];

export default function App() {
  const [contact, setContact] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [modal, setModal] = useState(false);
  const [choices, setChoices] = useState([true, true]);
  const closeRef = useRef(null);
  const prefRef = useRef(null);

  function closeModal() {
    setModal(false);
    prefRef.current?.focus();
  }

  useEffect(() => {
    if (!modal) return;
    closeRef.current?.focus();
    const handler = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [modal]);

  return (
    <main>
      <footer className="footer">
        <div className="card">
          <div className="top">
            <a className="logo" href="#top" aria-label="Caartzee homepage">
              <img src="/images/landing/caartzee-logo.webp" alt="Caartzee" />
            </a>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const value = contact.trim();
                if (!value || sending) return;
                const isEmail = value.includes('@');
                const cleanDigits = value.replace(/\D/g, '');
                if (!isEmail && cleanDigits.length !== 10) {
                  window.dispatchEvent(
                    new CustomEvent('caartzee-toast', {
                      detail: {
                        type: 'error',
                        title: 'Invalid Phone Number',
                        description: 'Please enter a valid 10-digit mobile number or email address.',
                      },
                    })
                  );
                  return;
                }
                setSending(true);
                try {
                  const res = await fetch('/api/zeedone-lead', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      ...(isEmail ? { email: value } : { mobile: cleanDigits }),
                      identifier: 'website:footer_form',
                    }),
                  });
                  const json = await res.json();
                  if (!res.ok || !json.success) {
                    throw new Error(json.message || 'Could not request callback.');
                  }
                  setSent(true);
                  setContact('');
                  window.dispatchEvent(
                    new CustomEvent('caartzee-toast', {
                      detail: {
                        type: 'success',
                        title: 'Callback Requested!',
                        description: 'Our Caartzee team received your details and will reach out shortly.',
                      },
                    })
                  );
                } catch (err) {
                  window.dispatchEvent(
                    new CustomEvent('caartzee-toast', {
                      detail: {
                        type: 'error',
                        title: 'Request Failed',
                        description: err?.message || 'Please try again.',
                      },
                    })
                  );
                } finally {
                  setSending(false);
                }
              }}
            >
              <input
                aria-label="Enter your 10-digit mobile or email"
                name="contact"
                type="text"
                placeholder="10-digit mobile or email"
                value={contact}
                onChange={(e) => {
                  const raw = e.target.value;
                  setContact(raw.includes('@') || /[a-zA-Z]/.test(raw) ? raw : raw.replace(/\D/g, '').slice(0, 10));
                  setSent(false);
                }}
              />
              <div className="form-bottom">
                <div aria-live="polite">
                  {sent
                    ? 'Thanks! Our Caartzee team will reach out to schedule your free demo.'
                    : 'Get a free 30-minute demo walkthrough or developer partner updates from Caartzee.'}
                </div>
                <ShinyButton
                  type="submit"
                  label={sending ? 'Sending...' : 'Request callback'}
                  disabled={sending}
                  style={{ padding: '14px 26px', fontSize: '15.5px' }}
                />
              </div>
            </form>
          </div>

          <nav aria-label="Footer">
            <div className="columns">
              {groups.map(([title, links], g) => (
                <div className="column" key={title}>
                  <div className="column-title">{title}</div>
                  <ul>
                    {links.map(([label, url], i) => (
                      <li key={label}>
                        <a
                          href={url}
                          {...(url.startsWith('https:') ? { target: '_blank', rel: 'noreferrer' } : {})}
                        >
                          {g === 3 && icons[i] && (
                            <span className="social-icon" dangerouslySetInnerHTML={{ __html: icons[i] }} />
                          )}
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          <a className="status" href="#demo-form">
            <i />
            All Systems Operational · Tamil Nadu Retail Support Active
          </a>
        </div>

        <div className="legal">
          <span>
            Caartzee | caartzee.com |{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              +91 81224 71994
            </a>{' '}
            | <a href="mailto:info@natalnine.com">info@natalnine.com</a>
          </span>
          <div>
            <a href="/privacy-policy">Privacy policy</a>
            <a href="/terms-conditions">Terms</a>
            <button ref={prefRef} onClick={() => setModal(true)}>
              Cookie Preferences
            </button>
          </div>
        </div>
      </footer>

      {modal && (
        <div className="overlay">
          <section className="cookie-modal" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
            <header>
              <img src="/images/landing/caartzee-logo.webp" alt="Caartzee" />
              <button
                ref={closeRef}
                className="close"
                aria-label="Close preference center"
                onClick={closeModal}
              >
                ×
              </button>
            </header>
            <div className="modal-scroll">
              <h2 id="cookie-title">Cookie Consent Manager</h2>
              <p>
                Choose which cookies Caartzee can use. Essential cookies support core features. Optional cookies help
                remember preferences and improve store performance.
              </p>
              <a className="policy" href="/privacy-policy">
                Privacy Policy
              </a>
              <h3>Manage Consent Preferences</h3>
              {categories.map(([name, description], i) => (
                <section className="category" key={name}>
                  <div>
                    <h4>{name}</h4>
                    {i === 0 ? (
                      <span>Always Active</span>
                    ) : (
                      <button
                        type="button"
                        role="switch"
                        aria-label={name}
                        aria-checked={choices[i - 1]}
                        className={'switch ' + (choices[i - 1] ? 'on' : '')}
                        onClick={() => setChoices((c) => c.map((v, j) => (j === i - 1 ? !v : v)))}
                      >
                        <i />
                      </button>
                    )}
                  </div>
                  <p>{description}</p>
                </section>
              ))}
            </div>
            <div className="modal-actions">
              <button className="pill" onClick={closeModal}>
                Confirm My Choices
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
