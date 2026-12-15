'use client';
import { useState } from 'react';
import { ShinyButton } from '@/components/ui/shiny-button';

const WHATSAPP_URL =
  'https://wa.me/918122471994?text=Hi%20Caartzee%2C%20I%20would%20like%20to%20book%20a%20free%2030-minute%20demo%20for%20my%20retail%20shop.';

const clientLogos = [
  { name: 'Mileora', url: 'https://mileora.in/' },
  { name: 'Dhaanyas', url: 'https://dhaanyas.com/' },
  { name: 'Vivi Home Decor', url: 'https://vivihomedecor.com/' },
  { name: 'PrepKarts', url: 'https://www.prepkarts.com/' },
  { name: 'KRA Garments', url: 'https://kragarments.in/' },
  { name: 'Leaders White', url: 'https://leaderswhite.com/' },
];

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    category: 'Clothing and boutique',
    currentChannel: 'Only in my shop',
    callTime: 'Morning',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  const emitToast = (type, title, description) => {
    window.dispatchEvent(new CustomEvent('caartzee-toast', { detail: { type, title, description } }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!formData.name.trim() || submitting) return;
    if (cleanPhone.length !== 10) {
      setPhoneError('Please enter a valid 10-digit mobile number.');
      emitToast('error', 'Invalid Phone Number', 'Please enter a valid 10-digit mobile number.');
      return;
    }
    setPhoneError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/zeedone-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          mobile: cleanPhone,
          category: formData.category,
          currentChannel: formData.currentChannel,
          callTime: formData.callTime,
          identifier: 'website:landing_page',
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Unable to book demo right now.');
      }
      setSubmitted(true);
      emitToast(
        'success',
        'Demo request received',
        `Thanks ${formData.name}! Our Tamil Nadu team will call you on ${cleanPhone} during your ${formData.callTime.toLowerCase()} slot.`
      );
    } catch (err) {
      emitToast('error', 'Submission Failed', err?.message || 'Please check your details and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="trading-section" id="top">
      <section className="trading-hero" aria-labelledby="hero-title">
        <video
          className="hero-video desktop-video"
          src="https://cdn.dribbble.com/userupload/46353399/file/5657af743257c466354ddac1b85c3386.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <video
          className="hero-video mobile-video"
          src="https://cdn.dribbble.com/userupload/46353399/file/5657af743257c466354ddac1b85c3386.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="shade" />

        <div className="hero-grid">
          <div className="hero-content">
            <span className="hero-eyebrow">For Tamil Nadu retailers</span>
            <h1 id="hero-title">Create your own online store</h1>
            <p className="hero-sub">
              Show your products and prices on your own website. Share the link on WhatsApp so customers can
              order and pay by UPI or cash on delivery.
            </p>
            <p className="hero-price-note">From ₹499/month · Help in Tamil and English</p>
            <div className="hero-cta-row">
              <ShinyButton
                label="Create my store"
                fillColor="#6d3df5"
                accentColor="#ffffff"
                onClick={() => window.open('https://app.caartzee.com/signup', '_blank', 'noopener,noreferrer')}
                style={{ padding: '18px 32px', fontSize: '18px' }}
              >
                <span>Create my store</span>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </ShinyButton>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="whatsapp-button">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="demo-card" id="demo-form">
            <h2>Book a free 30-minute demo</h2>
            <p className="demo-card-sub">
              See how to add a product and take your first order. <span lang="ta">தமிழிலும் பேசலாம்.</span>
            </p>
            {submitted ? (
              <div className="demo-success" role="status">
                <h3>Demo request received!</h3>
                <p>
                  Thank you, {formData.name}. Our Tamil Nadu team will call you on {formData.phone} during your{' '}
                  {formData.callTime.toLowerCase()} slot.
                </p>
                <button
                  type="button"
                  className="demo-submit"
                  style={{ padding: '0 24px' }}
                  onClick={() => setSubmitted(false)}
                >
                  Request another demo
                </button>
              </div>
            ) : (
              <form className="demo-form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="caartzee-name">Your name</label>
                  <input
                    id="caartzee-name"
                    required
                    type="text"
                    placeholder="e.g. Karthik Sundaram"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="caartzee-phone">Mobile or WhatsApp number</label>
                  <input
                    id="caartzee-phone"
                    required
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit mobile number"
                    placeholder="10-digit number"
                    value={formData.phone}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setFormData({ ...formData, phone: digits });
                      if (phoneError && digits.length === 10) setPhoneError('');
                    }}
                  />
                  {phoneError && (
                    <span role="alert" style={{ fontSize: '12.5px', color: '#dc2626', marginTop: '2px' }}>
                      {phoneError}
                    </span>
                  )}
                </div>
                <div className="form-field">
                  <label htmlFor="caartzee-category">What do you sell?</label>
                  <select
                    id="caartzee-category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option value="Clothing and boutique">Sarees, clothing and boutiques</option>
                    <option>Grocery and provisions</option>
                    <option>Electronics and mobiles</option>
                    <option>Gifts and home decor</option>
                    <option value="D2C brands">My own brand</option>
                    <option>Other retail shop</option>
                  </select>
                </div>
                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="caartzee-channel">How do you sell today?</label>
                    <select
                      id="caartzee-channel"
                      value={formData.currentChannel}
                      onChange={(e) => setFormData({ ...formData, currentChannel: e.target.value })}
                    >
                      <option>Only in my shop</option>
                      <option value="Shop + WhatsApp / Instagram">WhatsApp or Instagram</option>
                      <option value="Marketplaces (Amazon / Flipkart)">Amazon or Flipkart</option>
                      <option value="Already have a website">My website</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="caartzee-time">Best time for a call</label>
                    <select
                      id="caartzee-time"
                      value={formData.callTime}
                      onChange={(e) => setFormData({ ...formData, callTime: e.target.value })}
                    >
                      <option>Morning</option>
                      <option>Afternoon</option>
                      <option>Evening</option>
                    </select>
                  </div>
                </div>
                <ShinyButton
                  type="submit"
                  label={submitting ? 'Booking your free demo...' : 'Book my free demo'}
                  disabled={submitting}
                  style={{ width: '100%', height: '54px', fontSize: '17px', marginTop: '6px' }}
                />
                <p className="demo-reassurance">
                  No card needed. We’ll call to confirm a time.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Example stores">
        <p className="trust-label">Visit shops that sell with Caartzee</p>
        <div className="trust-logos" aria-label="Live Caartzee client stores">
          {clientLogos.map((client) => (
            <a
              key={client.name}
              href={client.url}
              target="_blank"
              rel="noreferrer"
              className="trust-logo-pill"
            >
              <span>{client.name}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
