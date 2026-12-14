'use client';
import { ShinyButton } from '@/components/ui/shiny-button';

const WHATSAPP_URL =
  'https://wa.me/918122471994?text=Hi%20Caartzee%2C%20I%20would%20like%20to%20book%20a%20free%2030-minute%20demo%20for%20my%20retail%20shop.';

function Ghost() {
  return (
    <span className="ghost" aria-hidden="true">
      <img src="/images/landing/caartzee-icon.webp" alt="" />
    </span>
  );
}

export default function App() {
  return (
    <main>
      <section className="download-section" id="testimonial" aria-label="Customer story and final call to action">
        <article className="testimonial-card" aria-label="Retailer testimonial">
          <div className="owner-avatar" aria-hidden="true">
            SK
          </div>
          <div>
            <p className="testimonial-tamil">
              &ldquo;முன்பு WhatsApp-ல வர்ற ஆர்டர்கள் அடிக்கடி மிஸ் ஆகும். இப்போ Caartzee வந்ததுக்கு அப்புறம் எல்லா
              ஆர்டரும் ஒரே டாஷ்போர்டில் தெளிவாக வருகிறது.&rdquo;
            </p>
            <p className="testimonial-english">
              &ldquo;Earlier, orders on WhatsApp and phone calls would often get missed. After moving to Caartzee, every
              order comes into one clean dashboard and customers from other towns order directly from our store.&rdquo;
            </p>
            <div className="testimonial-meta">
              <strong>Senthil Kumar</strong> · Boutique &amp; Saree Shop Owner · Coimbatore
            </div>
          </div>
        </article>

        <div className="download-content">
          <h3>
            Book a free demo and we will show you how an online store for your retail business can work.
          </h3>
          <h2>Ready to see</h2>
          <h2>
            your <Ghost /> shop online?
          </h2>
          <div className="cta-wrap">
            <ShinyButton
              label="Book my free demo"
              onClick={() => document.getElementById('demo-form')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ padding: '20px 36px', fontSize: '19px' }}
            >
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Book my free demo</span>
            </ShinyButton>
            <a className="download-button secondary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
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
      </section>
    </main>
  );
}
