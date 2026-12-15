'use client';
import React, { useEffect, useRef, useState } from 'react';
import { ShinyButton } from '@/components/ui/shiny-button';

const problems = [
  {
    tag: '01 · Share',
    title: 'Send one shop link',
    body: 'Post your store link on WhatsApp Status or Instagram so customers can see the whole collection.',
  },
  {
    tag: '02 · Sell',
    title: 'Let customers choose',
    body: 'Show prices, sizes and colours with each photo. Customers can check what’s in stock and place an order.',
  },
  {
    tag: '03 · Pack',
    title: 'See what to send',
    body: 'Find the items, payment status and delivery address together for every online order.',
  },
];

const commerceCapabilities = [
  'Product photos and prices',
  'Stock by size and colour',
  'UPI and cash on delivery',
  'Local delivery charges',
  'Coupons and combo offers',
  'Order tracking',
];

const cards = [
  {
    title: 'A website for your shop',
    text: 'Choose a design, add your shop name and upload product photos. See how it looks on a phone.',
    pill: 'See a sample store',
    videoLabel: 'Your online shop',
    video: '/video/The_Caartzee_Business_Ecosyste.mp4',
    href: '#demo-form',
    theme: 'purple',
  },
  {
    title: 'Orders in one place',
    text: 'Check which orders are paid, which need packing and which are on the way.',
    pill: 'See how orders work',
    videoLabel: 'Online orders',
    video: '/videos/sales navigator.mp4',
    href: '#demo-form',
    theme: 'dark',
  },
  {
    title: 'Payments and delivery',
    text: 'Offer UPI, cards or cash on delivery. Set delivery fees for your town and other cities.',
    pill: 'Explore payment options',
    videoLabel: 'Payment and shipping',
    video: '/video/landing/payments-delivery.mp4',
    href: '#integrations',
    theme: 'light',
  },
  {
    title: 'Help in your language',
    text: 'Ask our team in Tamil or English how to add products, update prices or handle your first order.',
    pill: 'Book a free demo',
    videoLabel: 'Tamil and English support',
    video: '/video/landing/language-support.mp4',
    href: '#demo-form',
    theme: 'dark',
  },
  {
    title: 'Offers for your customers',
    text: 'Run a Pongal sale, give a coupon to regulars or offer two shirts and a pair of trousers for one price.',
    pill: 'Compare plans',
    videoLabel: 'Prices and offers',
    video: '/video/landing/recurring-payments.mp4',
    href: '#plans',
    theme: 'purple',
  },
];

function Icon({ type }) {
  const paths = {
    swap: 'M3 18h.757a3 3 0 002.122-.879l9.242-9.242A3 3 0 0117.243 7H19M3 6h.757a3 3 0 012.122.879L8 9m6 6 1.121 1.121a3 3 0 002.122.879H19m-1-13 3 3-3 3m0 4 3 3-3 3',
    right: 'M9 4l8 8-8 8',
    left: 'M15 20l-8-8 8-8',
    external: 'M18 15V6H9m9 0L6.25 17.75',
  };
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={paths[type || 'external']}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BrandEmblem() {
  return (
    <span className="brand-emblem" aria-hidden="true">
      <img src="/images/landing/caartzee-icon.webp" alt="" />
    </span>
  );
}

function Card({ card, index, expanded, width }) {
  const cardWidth = (width - 160) / 3;
  const stackOffset = (width - 96 - cardWidth - 96) / 2 - index * (cardWidth + 8);
  return (
    <li
      aria-label={`Slide ${index + 1} of ${cards.length}`}
      aria-roledescription="slide"
      style={{ zIndex: 5 - index, transform: `translateX(${expanded ? 0 : stackOffset}px)` }}
    >
      <a className={`card ${card.theme}`} href={card.href} draggable="false">
        <div className="card-header">
          <h4 className="card-title">{card.title}</h4>
          <p>{card.text}</p>
        </div>

        <div className="video-box">
          <video src={card.video} autoPlay loop muted playsInline preload="metadata" />
          <span className="video-overlay-chip">
            <span className="video-live-dot" aria-hidden="true" />
            <span>{card.videoLabel}</span>
          </span>
        </div>

        <div className="card-footer-row">
          <span className="card-footer-pill">{card.pill}</span>
          <Icon type="external" />
        </div>
      </a>
    </li>
  );
}

export default function App() {
  const section = useRef(null);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const [expanded, setExpanded] = useState(false);
  const [width, setWidth] = useState(1440);
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [coasting, setCoasting] = useState(false);

  const mobile = width <= 700;
  const step = mobile ? width - 16 : (width - 160) / 3 + 32;
  const maxSlide = mobile ? cards.length - 1 : 2;
  const limit = Math.max(0, step * maxSlide);
  const index = step > 0 ? Math.min(maxSlide, Math.round(offset / step)) : 0;
  const clamp = (value) => Math.max(0, Math.min(limit, value));

  useEffect(() => {
    setWidth(window.innerWidth);
    const update = () => {
      if (!section.current) return;
      if (section.current.getBoundingClientRect().top < window.innerHeight * 0.55) {
        setExpanded(true);
      }
    };
    const resize = () => setWidth(window.innerWidth);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', resize);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', resize);
    };
  }, []);

  function moveSlide(direction) {
    setCoasting(false);
    setOffset(clamp((index + direction) * step));
  }
  function pointerDown(event) {
    if (event.button !== 0) return;
    suppressClick.current = false;
    setCoasting(false);
    drag.current = { start: event.clientX, offset, last: event.clientX, time: performance.now(), velocity: 0 };
  }
  function pointerMove(event) {
    const state = drag.current;
    if (!state) return;
    const delta = event.clientX - state.start;
    if (Math.abs(delta) > 5) {
      suppressClick.current = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (!suppressClick.current) return;
    const now = performance.now();
    state.velocity = (event.clientX - state.last) / Math.max(1, now - state.time);
    state.last = event.clientX;
    state.time = now;
    setOffset(clamp(state.offset - delta));
  }
  function pointerUp(event) {
    const state = drag.current;
    if (!state) return;
    if (suppressClick.current) {
      const velocity = performance.now() - state.time < 100 ? state.velocity : 0;
      setCoasting(true);
      setOffset(clamp(state.offset - (event.clientX - state.start) - velocity * 450));
    }
    setDragging(false);
    drag.current = null;
  }

  return (
    <>
      <section className="problems-band" id="problems" aria-label="Selling on WhatsApp">
        <div className="problems-header">
          <h3>Taking orders on WhatsApp?</h3>
          <p>Keep chatting with customers. Let your website handle the orders.</p>
        </div>
        <div className="problems-grid">
          {problems.map((p) => (
            <article key={p.title} className="problem-card">
              <span className="problem-tag">{p.tag}</span>
              <h4>{p.title}</h4>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="solution"
        className={`trading-section ${expanded ? 'expanded' : ''}`}
        ref={section}
        aria-label="Online store builder for retailers"
      >
        <div className="intro">
          <div className="headline">
            <h2>
              Online store builder
              <br />
              for your <BrandEmblem /> shop
            </h2>
            <p className="intro-sub">
              With Caartzee, you can change a price, mark a saree as sold out or add a new collection yourself. No coding needed.
            </p>
            <div className="commerce-pills" aria-label="Online store features">
              {commerceCapabilities.map((item) => (
                <span key={item} className="commerce-pill">
                  <span className="commerce-pill-dot" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
            <div style={{ marginTop: '36px', display: 'flex', justifyContent: 'center' }}>
              <ShinyButton
                label="Book my free demo"
                onClick={() => document.getElementById('demo-form')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ padding: '16px 28px', fontSize: '18px' }}
              >
                <span>Book my free demo</span>
                <Icon />
              </ShinyButton>
            </div>
          </div>
        </div>

        <div
          className="carousel"
          aria-roledescription="carousel"
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') moveSlide(1);
            if (event.key === 'ArrowLeft') moveSlide(-1);
          }}
        >
          <div className="toolbar">
            <div className="badge">
              <Icon type="swap" />
              <h3>Store features</h3>
            </div>
            <div className="arrows">
              <button
                aria-label="Previous slide"
                aria-controls="trading-slides"
                onClick={() => moveSlide(-1)}
                disabled={index === 0}
              >
                <Icon type="left" />
              </button>
              <button
                aria-label="Next slide"
                aria-controls="trading-slides"
                onClick={() => moveSlide(1)}
                disabled={index === maxSlide}
              >
                <Icon type="right" />
              </button>
            </div>
          </div>

          <div
            className="track-window"
            onPointerDown={pointerDown}
            onPointerMove={pointerMove}
            onPointerUp={pointerUp}
            onPointerCancel={pointerUp}
            onDragStart={(event) => event.preventDefault()}
            onClickCapture={(event) => {
              if (suppressClick.current) {
                event.preventDefault();
                suppressClick.current = false;
              }
            }}
          >
            <ul
              id="trading-slides"
              aria-live="polite"
              style={{
                transform: `translateX(${-offset}px)`,
                transitionDuration: dragging ? '0s' : coasting ? '1.5s' : '.7s',
              }}
            >
              {cards.map((card, i) => (
                <Card key={card.title} card={card} index={i} expanded={expanded} width={width} />
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
