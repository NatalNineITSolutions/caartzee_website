'use client';
import React, { useEffect, useRef, useState } from 'react';
import { ShinyButton } from '@/components/ui/shiny-button';

const demoSteps = [
  {
    num: '1',
    title: 'Pick a time',
    text: 'Book a slot that suits you. It takes less than a minute.',
    src: '/video/landing/payments-delivery.mp4',
  },
  {
    num: '2',
    title: 'See it with your products',
    text: 'We walk you through a store built for a shop like yours, and answer every question.',
    src: '/video/The_Caartzee_Business_Ecosyste.mp4',
  },
  {
    num: '3',
    title: 'Decide in your own time',
    text: 'If it fits, we help you get started. If not, you have lost nothing.',
    src: '/videos/sales navigator.mp4',
  },
];

const plans = [
  {
    name: 'Starter',
    desc: 'For small businesses beginning their journey',
    price: '₹499.00',
    period: 'Per Month',
    ctaHref: 'https://app.caartzee.com/signup',
    popular: false,
    features: [
      '1 Online Store',
      'Up to 100 Products',
      'Up to 10 Pages',
      '3 Blog Posts',
      '50 GB Storage',
      'Basic Inventory Management',
      'Coupon System',
      'Campaign Management',
      'Digital Products',
      'Custom Domain',
      'Newsletter Integration',
      'Cloud Storage',
      'Shipping Plugin',
      'SMS Gateway',
    ],
  },
  {
    name: 'Professional',
    desc: 'For scaling businesses',
    price: '₹1024.00',
    period: 'Per Month',
    ctaHref: 'https://app.caartzee.com/signup',
    popular: true,
    features: [
      '1 Online Store',
      'Up to 300 Products',
      'Up to 20 Pages',
      '10 Blog Posts',
      '100 GB Storage',
      'Advanced Inventory Management',
      'Campaign Management',
      'Coupon System',
      'Digital Products Support',
      'Custom Domain',
      'Newsletter Integration',
      'Testimonials Module',
      'App API Access',
      'Cloud Storage',
      'POS Integration',
      'Shipping Plugin',
      'SMS Gateway',
    ],
  },
  {
    name: 'Ultimate',
    desc: 'For large businesses & brands, Custom Pricing',
    price: '₹2,000',
    period: 'Per Month',
    ctaHref: 'https://app.caartzee.com/signup',
    popular: false,
    features: [
      '1 Online Store',
      'Up to 500 Products',
      'Up to 30 Pages',
      '20 Blog Posts',
      '500 GB Storage',
      'Advanced Inventory Management',
      'Campaign Management',
      'Coupon System',
      'Digital Products Support',
      'Custom Domain',
      'Newsletter Integration',
      'Testimonials Module',
      'App API Access',
      'Cloud Storage',
      'POS Integration',
      'Shipping Plugin',
      'SMS Gateway',
    ],
  },
];

function BrandEmblem() {
  return (
    <span className="brand-emblem" aria-hidden="true">
      <img src="/images/landing/caartzee-icon.webp" alt="" />
    </span>
  );
}

function Arrow() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M18 15V6M18 6H9M18 6L6.25 17.75"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Card({ num, title, text, src, index }) {
  return (
    <a className="card" style={{ zIndex: 3 - index }} href="#demo-form" aria-label={`${num}. ${title}: ${text}`}>
      <video src={src} autoPlay muted loop playsInline preload="metadata" />
      <div>
        <span className="step-num">{num}</span>
        <h3>{title}</h3>
      </div>
      <p>{text}</p>
    </a>
  );
}

export default function App() {
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [spread, setSpread] = useState(0);
  const [expandedPlans, setExpandedPlans] = useState({ Starter: true, Professional: true, Ultimate: true });

  useEffect(() => {
    const checkScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.65) {
        setRevealed(true);
      }
    };
    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  useEffect(() => {
    if (!revealed) return;
    let frame;
    let last = performance.now();
    let x = 0;
    let v = 0;
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.03);
      last = now;
      v += (100 * (1 - x) - 15 * v) * dt;
      x += v * dt;
      setSpread(x);
      if (Math.abs(1 - x) + Math.abs(v) > 0.0001) frame = requestAnimationFrame(tick);
      else setSpread(1);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [revealed]);

  const togglePlan = (name) => {
    setExpandedPlans((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <main>
      <section className="spend-section" id="how-it-works" ref={sectionRef}>
        <div className="intro">
          <div className="heading-group">
            <h2 className="display-title">
              Three easy steps,
              <br />
              no <BrandEmblem /> pressure
            </h2>
            <a className="see-more" href="#demo-form">
              Book my free demo <Arrow />
            </a>
          </div>
        </div>

        <div className={`content ${revealed ? 'revealed' : ''}`} style={{ '--stack': 1 - spread }}>
          <div className="category">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 7.5V6.5M12 16.5V17.5M14.1655 9C13.7333 8.4022 12.9254 8 12 8H11.7222C10.4949 8 9.5 8.79594 9.5 9.77778V9.8541C9.5 10.5564 9.99598 11.1984 10.7812 11.5125L13.2188 12.4875C14.004 12.8016 14.5 13.4436 14.5 14.1459C14.5 15.1699 13.4624 16 12.1824 16H12C11.0746 16 10.2667 15.5978 9.83446 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            How the free demo works
          </div>
          <div className="cards">
            {demoSteps.map((step, index) => (
              <Card key={step.title} {...step} index={index} />
            ))}
          </div>
        </div>

        <div className="plans-wrap" id="plans">
          <div className="plans-head">
            <h2>Simple plans, starting at ₹499</h2>
            <p>Pick the plan that fits your shop today and move up as you grow.</p>
          </div>

          <div className="plans-grid">
            {plans.map((plan) => {
              const isExpanded = expandedPlans[plan.name];
              const visibleFeatures = isExpanded ? plan.features : plan.features.slice(0, 6);
              return (
                <article key={plan.name} className={`plan-card ${plan.popular ? 'popular' : ''}`}>
                  <div>
                    <div className="plan-top-row">
                      <h3>{plan.name}</h3>
                      {plan.popular && <span className="popular-badge">Most Popular</span>}
                    </div>
                    <p className="plan-desc">{plan.desc}</p>
                    <div className="plan-price">{plan.price}</div>
                    <p className="plan-period">{plan.period}</p>
                    <ShinyButton
                      label="Get started"
                      fillColor={plan.popular ? '#6d3df5' : '#14121f'}
                      accentColor={plan.popular ? '#ffffff' : '#6d3df5'}
                      accentSoftColor="#ede9fe"
                      onClick={() => window.open(plan.ctaHref, '_blank', 'noopener,noreferrer')}
                      style={{ width: '100%', height: '52px', fontSize: '16.5px', marginBottom: '24px' }}
                    />
                    <ul className="plan-features">
                      {visibleFeatures.map((feat) => (
                        <li key={feat}>
                          <span className="plan-check" aria-hidden="true">
                            ✓
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button type="button" className="plan-toggle" onClick={() => togglePlan(plan.name)}>
                    {isExpanded ? 'View Less' : `View All ${plan.features.length} Features`}
                  </button>
                </article>
              );
            })}
          </div>

          <p className="plans-footnote">
            Not sure which plan fits? Tell us about your shop on the demo call and we will point you to the right one.
          </p>
        </div>
      </section>
    </main>
  );
}
