'use client';
import React, { useEffect, useRef, useState } from 'react';
import { ShinyButton } from '@/components/ui/shiny-button';

const retailCategories = [
  'Clothing and boutiques',
  'Grocery and provisions',
  'Electronics and mobiles',
  'Gifts and home decor',
  'D2C brands',
];

const cards = [
  {
    badge: 'Fashion & D2C',
    title: 'Clothing, boutiques & D2C brands',
    text: 'Showcase saree collections, apparel sizes, and seasonal drops with fast mobile checkout and WhatsApp alerts.',
    videoLabel: 'Boutique Storefront & Catalog Demo',
    video: '/video/The_Caartzee_Business_Ecosyste.mp4',
    color: '#ffffff',
    dark: false,
  },
  {
    badge: 'Local Essentials',
    title: 'Grocery, electronics & home decor',
    text: 'Built for everyday retail shops across Tamil Nadu—manage inventory, COD, UPI payments, and local delivery.',
    videoLabel: 'Retail Checkout, UPI & Delivery Flow',
    video: '/video/landing/payments-delivery.mp4',
    color: '#f3efff',
    dark: false,
  },
  {
    badge: 'Developers Partnership',
    title: 'Build custom storefronts & apps',
    text: 'Use Caartzee Storefront APIs, webhooks, and SDKs to build bespoke themes, ERP connectors, and retail plugins.',
    videoLabel: 'Storefront APIs & Orders Dashboard',
    video: '/videos/sales navigator.mp4',
    color: '#2a1f4d',
    dark: true,
  },
  {
    badge: 'Agency & Tech Partners',
    title: 'Earn recurring partner revenue',
    text: 'Onboard Tamil Nadu retailers to Caartzee and earn recurring commissions with sandbox access and priority engineering support.',
    videoLabel: 'Partner Onboarding & Recurring Revenue',
    video: '/video/landing/recurring-payments.mp4',
    color: '#ffffff',
    dark: false,
  },
];

function Arrow({ left = false }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d={left ? 'M15 5L8 12L15 19' : 'M9 5L16 12L9 19'}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Ghost() {
  return (
    <span className="ghost" aria-hidden="true">
      <img src="/images/landing/caartzee-icon.webp" alt="" />
    </span>
  );
}

function Card({ data }) {
  return (
    <a
      className={`card ${data.dark ? 'is-dark' : ''}`}
      href="#developers-partnership"
      style={{ backgroundColor: data.color }}
      draggable="false"
      aria-label={data.title}
    >
      <div className="card-top">
        <span className="card-badge">{data.badge}</span>
        <h4>{data.title}</h4>
        <p>{data.text}</p>
      </div>
      <div className="card-video-frame">
        <video src={data.video} autoPlay muted playsInline loop preload="metadata" />
        <span className="card-video-caption">
          <span className="card-video-dot" aria-hidden="true" />
          <span>{data.videoLabel}</span>
        </span>
      </div>
    </a>
  );
}

export default function App() {
  const [spread, setSpread] = useState(false);
  const [slide, setSlide] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [size, setSize] = useState({ w: 1440, h: 900 });
  const rail = useRef(null);
  const drag = useRef(null);
  const preventClick = useRef(false);

  useEffect(() => {
    const update = () => {
      setSize({ w: window.innerWidth, h: window.innerHeight });
      if (rail.current && rail.current.getBoundingClientRect().top < window.innerHeight * 0.85) {
        setSpread(true);
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const cw =
    size.w >= 1024 ? Math.floor(((size.w - 160) / 3) * 16) / 16 : size.w >= 768 ? (size.w - 128) / 2 : size.w - 32;
  const gap = size.w >= 768 ? 32 : 16;
  const max = size.w >= 1024 ? 1 : size.w >= 768 ? 2 : 3;
  const change = (n) => {
    setSpread(true);
    setSlide(Math.max(0, Math.min(max, n)));
  };

  return (
    <main>
      <section id="security" className={`dark ${spread ? 'spread' : ''}`} style={{ '--card-width': `${cw}px`, '--gap': `${gap}px` }}>
        <div className="heading-area" id="tamil-nadu">
          <div className="heading">
            <h2>
              Built for retailers
              <br />
              across <Ghost /> Tamil Nadu
            </h2>
            <p className="heading-sub">
              Whether you run a small boutique or a growing D2C brand, Caartzee helps you sell online with less effort.
            </p>
            <div className="pills-row" aria-label="Supported retail categories">
              {retailCategories.map((cat) => (
                <span key={cat} className="cat-pill">
                  {cat}
                </span>
              ))}
            </div>
            <p className="cities-line">
              Retailers in Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Tiruppur and beyond.
            </p>
            <div style={{ marginTop: '36px', display: 'flex', justifyContent: 'center' }}>
              <ShinyButton
                label="Explore Developers Partnership"
                fillColor="#1c192b"
                onClick={() =>
                  document.getElementById('developers-partnership')?.scrollIntoView({ behavior: 'smooth' })
                }
                style={{ padding: '15px 28px', fontSize: '18px' }}
              >
                <span>Explore Developers Partnership</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M18 15V6M18 6H9M18 6L6.25 17.75"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </ShinyButton>
            </div>
          </div>
        </div>

        <div className="carousel">
          <div className="toolbar">
            <div className="label">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="4" width="20" height="16" rx="4" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M3 9H21M3 12H8L10 15H14L16 12H21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
              <h3>Retailers &amp; Developers</h3>
            </div>
            <div className="controls">
              <button aria-label="Previous slide" disabled={slide === 0} onClick={() => change(slide - 1)}>
                <Arrow left />
              </button>
              <button aria-label="Next slide" disabled={slide === max} onClick={() => change(slide + 1)}>
                <Arrow />
              </button>
            </div>
          </div>

          <div
            className="rail"
            ref={rail}
            tabIndex={0}
            aria-label="Retail categories and developer partnership"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') change(slide + 1);
              if (e.key === 'ArrowLeft') change(slide - 1);
            }}
            onPointerDown={(e) => {
              drag.current = e.clientX;
              preventClick.current = false;
            }}
            onPointerMove={(e) => {
              if (drag.current !== null) {
                const dx = e.clientX - drag.current;
                if (Math.abs(dx) > 12) {
                  preventClick.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDragOffset(
                    Math.max(-max * (cw + gap), Math.min(0, -slide * (cw + gap) + dx)) + slide * (cw + gap)
                  );
                }
              }
            }}
            onPointerUp={(e) => {
              if (drag.current !== null && Math.abs(e.clientX - drag.current) > 50) {
                preventClick.current = true;
                change(slide + (e.clientX < drag.current ? 1 : -1));
              }
              drag.current = null;
              setDragOffset(0);
            }}
            onPointerCancel={() => {
              drag.current = null;
              setDragOffset(0);
            }}
            onClickCapture={(e) => {
              if (preventClick.current) {
                e.preventDefault();
                preventClick.current = false;
              }
            }}
          >
            <ul
              style={{
                transform: `translateX(${-slide * (cw + gap) + dragOffset}px)`,
                transition: dragOffset ? 'none' : undefined,
              }}
            >
              {cards.map((data, i) => (
                <li
                  key={data.title}
                  aria-label={`Slide ${i + 1} of ${cards.length}`}
                  style={{
                    zIndex: 4 - i,
                    '--stack-x': `${(size.w - (cw + 3 * 24)) / 2 - 48 + i * 24 - i * (cw + gap)}px`,
                  }}
                >
                  <Card data={data} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="dev-partner-card" id="developers-partnership">
          <div>
            <span className="dev-eyebrow">Developers Partnership Program</span>
            <h3>Build, integrate &amp; grow with Caartzee</h3>
            <p>
              Are you a web developer, agency, or tech consultant helping Tamil Nadu businesses go online? Partner with
              Caartzee to launch client stores faster with our Storefront APIs, custom themes, and webhooks.
            </p>
            <ul className="dev-perks">
              <li>
                <span className="dev-dot" />
                <span>Recurring revenue share on client stores</span>
              </li>
              <li>
                <span className="dev-dot" />
                <span>Full Storefront API, webhooks &amp; SDK access</span>
              </li>
              <li>
                <span className="dev-dot" />
                <span>Free developer sandbox &amp; staging stores</span>
              </li>
              <li>
                <span className="dev-dot" />
                <span>Co-marketing &amp; priority engineering support</span>
              </li>
            </ul>
            <div className="dev-cta-row">
              <ShinyButton
                label="Become a Developer Partner"
                fillColor="#6d3df5"
                accentColor="#ffffff"
                accentSoftColor="#ede9fe"
                onClick={() => (window.location.href = '/affiliates')}
                style={{ padding: '16px 28px', fontSize: '17px' }}
              />
              <a href="/documentation" className="dev-btn-secondary">
                Explore API Docs
              </a>
            </div>
          </div>

          <div className="dev-code-panel" aria-label="Developer partner highlights">
            <div className="dev-code-header">
              <span>caartzee-partner-sdk</span>
              <span>REST · Webhooks · Themes</span>
            </div>
            <div className="dev-metrics">
              <div className="dev-metric">
                <strong>20%+</strong>
                <span>Recurring partner commission</span>
              </div>
              <div className="dev-metric">
                <strong>Sandbox</strong>
                <span>Unlimited dev &amp; test stores</span>
              </div>
              <div className="dev-metric">
                <strong>API First</strong>
                <span>Headless &amp; custom storefronts</span>
              </div>
              <div className="dev-metric">
                <strong>Dedicated</strong>
                <span>Direct engineering channel</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
