'use client';
import React, { useEffect, useRef, useState } from 'react';
import { ShinyButton } from '@/components/ui/shiny-button';

const retailCategories = ['Sarees and textiles', 'Groceries', 'Mobiles', 'Home decor', 'Boutiques'];

const cards = [
  {
    badge: 'Sarees and boutiques',
    title: 'Sell sarees online',
    text: 'Show the border, blouse piece and fabric up close. Let customers choose a colour and see the price.',
    videoLabel: 'Product photos and colours',
    video: '/video/The_Caartzee_Business_Ecosyste.mp4',
    color: '#ffffff',
    dark: false,
  },
  {
    badge: 'Grocery shops',
    title: 'Take local grocery orders',
    text: 'List rice by pack size, set a delivery fee for your area and offer free delivery above a minimum order.',
    videoLabel: 'Local delivery',
    video: '/video/landing/payments-delivery.mp4',
    color: '#f3efff',
    dark: false,
  },
  {
    badge: 'Mobile shops',
    title: 'Track stock by model',
    text: 'List each phone by colour and storage size. Check which models are available before you pack an order.',
    videoLabel: 'Stock and orders',
    video: '/videos/sales navigator.mp4',
    color: '#2a1f4d',
    dark: true,
  },
  {
    badge: 'Gifts and home decor',
    title: 'Offer festival gift sets',
    text: 'Sell a brass lamp on its own or pair it with a set of diyas at a special price for Deepavali.',
    videoLabel: 'Combo offers',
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
      href="#demo-form"
      style={{ backgroundColor: data.color }}
      draggable="false"
      aria-label={`${data.title} – book a free demo`}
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
    <>
      <section id="security" className={`dark ${spread ? 'spread' : ''}`} style={{ '--card-width': `${cw}px`, '--gap': `${gap}px` }}>
        <div className="heading-area" id="tamil-nadu">
          <div className="heading">
            <h2>
              Built for retailers
              <br />
              across <Ghost /> Tamil Nadu
            </h2>
            <p className="heading-sub">
              A customer who visits your shop in Madurai can order again from Chennai using the same store link.
            </p>
            <div className="pills-row" aria-label="Supported retail categories">
              {retailCategories.map((cat) => (
                <span key={cat} className="cat-pill">
                  {cat}
                </span>
              ))}
            </div>
            <p className="cities-line">
              Choose where you deliver and how much to charge.
            </p>
            <div style={{ marginTop: '36px', display: 'flex', justifyContent: 'center' }}>
              <ShinyButton
                label="Book my free demo"
                fillColor="#1c192b"
                onClick={() =>
                  document.getElementById('demo-form')?.scrollIntoView({ behavior: 'smooth' })
                }
                style={{ padding: '15px 28px', fontSize: '18px' }}
              >
                <span>Book my free demo</span>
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
              <h3>Shop examples</h3>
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
            aria-label="Examples by type of shop"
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
      </section>
    </>
  );
}
