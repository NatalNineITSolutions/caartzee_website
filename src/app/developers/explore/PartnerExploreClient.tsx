'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import '../developers-sections.css';
import '@/sections/header/style.css';
import '@/sections/signoz-cloud-plans/style.css';
import '@/sections/pricing-that-stays/style.css';
import '@/sections/footer-resources/style.css';
import '@/sections/ask-ai-about-signoz/style.css';

import Dither from '@/sections/header/Dither';
import { DeveloperNavbar, DeveloperSearchDialog } from '@/sections/header/App.jsx';

const FooterResources = dynamic(() => import('@/sections/footer-resources/App.jsx'), { ssr: false });
const AskAiAboutSignoz = dynamic(() => import('@/sections/ask-ai-about-signoz/App.jsx'), { ssr: false });

const PORTAL = 'https://app.caartzee.com';

// Real Caartzee storefront plans from src/components/home/PricingCardOne..Three.tsx
const REAL_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    subtitle: 'Up to 100 Products · 50 GB Storage',
    monthlyInr: 499,
    yearlyInr: 5988,
    defaultWholesaleMonthly: 349,
    defaultWholesaleYearly: 4188,
    suggestedClientMonthly: 799,
    suggestedClientYearly: 8999,
  },
  {
    id: 'professional',
    name: 'Professional',
    subtitle: 'Up to 300 Products · 100 GB · Campaigns, POS & API',
    monthlyInr: 1024,
    yearlyInr: 12287,
    defaultWholesaleMonthly: 749,
    defaultWholesaleYearly: 8988,
    suggestedClientMonthly: 1599,
    suggestedClientYearly: 17999,
    popular: true,
  },
  {
    id: 'ultimate',
    name: 'Ultimate',
    subtitle: 'Up to 500 Products · 500 GB · Full Commerce Suite',
    monthlyInr: 2000,
    yearlyInr: 24000,
    defaultWholesaleMonthly: 1449,
    defaultWholesaleYearly: 17388,
    suggestedClientMonthly: 2999,
    suggestedClientYearly: 32999,
  },
] as const;

// Real tier logic from src/modules/developer-portal/services/agency-pricing.ts
function getPartnerTier(stores: number): { name: 'Silver' | 'Gold' | 'Platinum'; range: string; color: string } {
  if (stores >= 31) return { name: 'Platinum', range: '31+ active stores', color: '#4af0b5' };
  if (stores >= 11) return { name: 'Gold', range: '11–30 active stores', color: '#ffcd56' };
  return { name: 'Silver', range: '1–10 active stores', color: '#8fa6ff' };
}

function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function Arrow() {
  return (
    <svg className="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function PartnerExploreClient() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const [mode, setMode] = useState<'commission' | 'reseller'>('commission');
  const [planId, setPlanId] = useState<(typeof REAL_PLANS)[number]['id']>('professional');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [stores, setStores] = useState<number>(12);
  const [commissionPct, setCommissionPct] = useState<number>(20);
  const [customClientPrice, setCustomClientPrice] = useState<number>(1599);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const selectedPlan = useMemo(
    () => REAL_PLANS.find((p) => p.id === planId) ?? REAL_PLANS[1],
    [planId],
  );

  const tier = useMemo(() => getPartnerTier(stores), [stores]);

  const handlePlanOrCycleChange = (
    nextPlanId: (typeof REAL_PLANS)[number]['id'],
    nextCycle: 'monthly' | 'yearly',
  ) => {
    setPlanId(nextPlanId);
    setBillingCycle(nextCycle);
    const p = REAL_PLANS.find((x) => x.id === nextPlanId) ?? REAL_PLANS[1];
    setCustomClientPrice(nextCycle === 'yearly' ? p.suggestedClientYearly : p.suggestedClientMonthly);
  };

  // Exact Caartzee billing & reseller margin math (matching agency-pricing.ts)
  const calc = useMemo(() => {
    const planPrice = billingCycle === 'yearly' ? selectedPlan.yearlyInr : selectedPlan.monthlyInr;
    const wholesaleFloor =
      billingCycle === 'yearly' ? selectedPlan.defaultWholesaleYearly : selectedPlan.defaultWholesaleMonthly;

    if (mode === 'commission') {
      const perStorePerCycle = (planPrice * commissionPct) / 100;
      const monthlyPerStore = billingCycle === 'yearly' ? perStorePerCycle / 12 : perStorePerCycle;
      const monthlyTotal = monthlyPerStore * stores;
      const annualTotal = monthlyTotal * 12;
      return {
        planPrice,
        wholesaleFloor,
        gstPerStore: 0,
        gatewayFeePerStore: 0,
        netPerStoreCycle: perStorePerCycle,
        monthlyRecurring: monthlyTotal,
        annualRecurring: annualTotal,
        threeYearTotal: annualTotal * 3,
      };
    }

    // Real agency-pricing.ts formula: GST = gross * 18 / 118, gateway = 2% of gross, markup = gross - gst - wholesale
    const gross = Math.max(wholesaleFloor, customClientPrice);
    const gstPerStore = (gross * 18) / 118;
    const gatewayFeePerStore = gross * 0.02;
    const grossMarkup = Math.max(0, gross - gstPerStore - wholesaleFloor);
    const netPerStoreCycle = Math.max(0, grossMarkup - gatewayFeePerStore);
    const monthlyPerStore = billingCycle === 'yearly' ? netPerStoreCycle / 12 : netPerStoreCycle;
    const monthlyTotal = monthlyPerStore * stores;
    const annualTotal = monthlyTotal * 12;

    return {
      planPrice,
      wholesaleFloor,
      gstPerStore,
      gatewayFeePerStore,
      netPerStoreCycle,
      monthlyRecurring: monthlyTotal,
      annualRecurring: annualTotal,
      threeYearTotal: annualTotal * 3,
    };
  }, [mode, selectedPlan, billingCycle, stores, commissionPct, customClientPrice]);

  const minCustomPrice =
    billingCycle === 'yearly' ? selectedPlan.defaultWholesaleYearly + 1500 : selectedPlan.defaultWholesaleMonthly + 150;
  const maxCustomPrice =
    billingCycle === 'yearly' ? selectedPlan.yearlyInr * 3 : selectedPlan.monthlyInr * 4;

  return (
    <div className="developers-page-shell">
      {/* EXACT SAME HEADER & DITHER HERO AS /developers */}
      <div className="header-root">
        <div className="site-section" style={{ minHeight: 'auto' }}>
          <DeveloperNavbar openSearch={() => setSearchOpen(true)} />
          <main
            className="hero"
            ref={heroRef as React.RefObject<HTMLElement>}
            style={{ minHeight: 'auto', paddingBottom: '72px' }}
          >
            <Dither container={heroRef} />
            <div className="bottom-fade" />
            <div className="hero-inner">
              <Link href="/developers" className="announcement" style={{ textDecoration: 'none' }}>
                <span className="new-badge">PARTNERS</span>
                <span>
                  Caartzee Partner &amp; Reseller Program — Silver · Gold · Platinum Tiers <Arrow />
                </span>
              </Link>

              <div className="hero-grid">
                <h1>
                  Build client stores.
                  <br className="desktop-break" />
                  <span>Earn recurring revenue.</span>
                </h1>
                <div className="hero-description">
                  <p>
                    Use Caartzee&apos;s real Starter (₹499/mo), Professional (₹1,024/mo), and Ultimate (₹2,000/mo) plans
                    with standard recurring commissions—or unlock wholesale Reseller Pricing &amp; Custom Client Plans
                    inside your Developer Portal.
                  </p>
                  <div className="hero-buttons">
                    <a
                      className="button blue"
                      href={`${PORTAL}/developer/register`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Join Partner Program — Free <Arrow />
                    </a>
                    <a className="button" href="#calculator">
                      Open Calculator <Arrow />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </main>
          {searchOpen && (
            <DeveloperSearchDialog
              close={() => setSearchOpen(false)}
              openAI={() => window.open('https://www.npmjs.com/package/@caartzee/theme-sdk', '_blank', 'noopener,noreferrer')}
            />
          )}
        </div>
      </div>

      {/* SECTION 2: REAL CAARTZEE PLANS + INTERACTIVE COMMISSION & RESELLER CALCULATOR */}
      <section
        id="calculator"
        style={{
          borderTop: '1px solid #16181d',
          borderBottom: '1px solid #16181d',
          padding: '88px 24px',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Header Row matching /developers intro layout */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 24,
              marginBottom: 40,
            }}
          >
            <div>
              <p
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#4af0b5',
                  marginBottom: 10,
                }}
              >
                Real Caartzee Pricing · Live Partner Modeler
              </p>
              <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', fontWeight: 500, lineHeight: 1.1, letterSpacing: '-0.02em', margin: 0 }}>
                Commission &amp; Custom Plan Calculator
              </h2>
            </div>

            <div
              style={{
                display: 'inline-flex',
                border: '1px solid #23262e',
                borderRadius: 4,
                padding: 4,
                background: '#0e1118',
                gap: 4,
              }}
            >
              <button
                type="button"
                onClick={() => setMode('commission')}
                style={{
                  padding: '8px 14px',
                  borderRadius: 3,
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: 'pointer',
                  border: 0,
                  background: mode === 'commission' ? '#4e70ff' : 'transparent',
                  color: mode === 'commission' ? '#ffffff' : '#adb4c2',
                }}
              >
                Recurring Commission
              </button>
              <button
                type="button"
                onClick={() => setMode('reseller')}
                style={{
                  padding: '8px 14px',
                  borderRadius: 3,
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: 'pointer',
                  border: 0,
                  background: mode === 'reseller' ? '#4e70ff' : 'transparent',
                  color: mode === 'reseller' ? '#ffffff' : '#adb4c2',
                }}
              >
                Agency Custom Plans (Reseller)
              </button>
            </div>
          </div>

          {/* 2-Column Hairline Border Container matching /developers aesthetic */}
          <div
            className="dev-calc-split"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              border: '1px solid #23262e',
              background: '#0a0c10',
            }}
          >
            {/* Left Controls */}
            <div className="dev-calc-left" style={{ padding: 32, borderRight: '1px solid #23262e', display: 'flex', flexDirection: 'column', gap: 28 }}>
              {/* Billing Cycle */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', fontWeight: 600 }}>
                  1. Billing Cycle
                </span>
                <div style={{ display: 'inline-flex', border: '1px solid #23262e', borderRadius: 4, padding: 3 }}>
                  {(['monthly', 'yearly'] as const).map((cycle) => (
                    <button
                      key={cycle}
                      type="button"
                      onClick={() => handlePlanOrCycleChange(planId, cycle)}
                      style={{
                        padding: '5px 12px',
                        borderRadius: 3,
                        fontSize: 12,
                        fontWeight: 500,
                        border: 0,
                        cursor: 'pointer',
                        textTransform: 'capitalize',
                        background: billingCycle === cycle ? '#23262e' : 'transparent',
                        color: billingCycle === cycle ? '#ffffff' : '#94a3b8',
                      }}
                    >
                      {cycle}
                    </button>
                  ))}
                </div>
              </div>

              {/* Real Caartzee Plans */}
              <div>
                <div style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', fontWeight: 600, marginBottom: 12 }}>
                  2. Select Real Caartzee Plan
                </div>
                <div className="dev-plan-cards-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
                  {REAL_PLANS.map((p) => {
                    const active = p.id === planId;
                    const displayPrice = billingCycle === 'yearly' ? `${formatInr(p.yearlyInr)}/yr` : `${formatInr(p.monthlyInr)}/mo`;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => handlePlanOrCycleChange(p.id, billingCycle)}
                        style={{
                          textAlign: 'left',
                          padding: '14px 12px',
                          borderRadius: 4,
                          border: active ? '1px solid #4e70ff' : '1px solid #23262e',
                          background: active ? 'rgba(78, 112, 255, 0.12)' : '#0e1118',
                          cursor: 'pointer',
                        }}
                      >
                        <div style={{ fontSize: 14, fontWeight: 600, color: '#ffffff' }}>{p.name}</div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: '#8fa6ff', marginTop: 4, fontFamily: 'ui-monospace, monospace' }}>
                          {displayPrice}
                        </div>
                        <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 4, lineHeight: 1.4 }}>{p.subtitle}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Client Stores + Auto Tier Detection */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', fontWeight: 600 }}>
                    3. Active Client Stores
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: 999,
                        border: `1px solid ${tier.color}`,
                        color: tier.color,
                      }}
                    >
                      {tier.name} Tier ({tier.range})
                    </span>
                    <strong style={{ fontFamily: 'ui-monospace, monospace', fontSize: 15, color: '#ffffff' }}>
                      {stores} stores
                    </strong>
                  </div>
                </div>
                <input
                  type="range"
                  min={1}
                  max={60}
                  value={stores}
                  onChange={(e) => setStores(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#4e70ff', cursor: 'pointer' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b', marginTop: 4 }}>
                  <span>1–10 Silver</span>
                  <span>11–30 Gold</span>
                  <span>31+ Platinum</span>
                </div>
              </div>

              {/* Mode-Specific Control */}
              {mode === 'commission' ? (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', fontWeight: 600 }}>
                      4. Commission Rate (%)
                    </span>
                    <strong style={{ fontFamily: 'ui-monospace, monospace', fontSize: 15, color: '#4af0b5' }}>
                      {commissionPct}%
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={35}
                    value={commissionPct}
                    onChange={(e) => setCommissionPct(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#4af0b5', cursor: 'pointer' }}
                  />
                  <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 8, lineHeight: 1.5 }}>
                    Standard Caartzee plan price ({selectedPlan.name}): <strong style={{ color: '#fff' }}>{formatInr(calc.planPrice)}</strong>/{billingCycle === 'yearly' ? 'year' : 'month'}.
                    Commission rules are managed transparently in your Developer Portal.
                  </p>
                </div>
              ) : (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', fontWeight: 600 }}>
                      4. Your Custom Client Price ({billingCycle === 'yearly' ? 'per year' : 'per month'})
                    </span>
                    <strong style={{ fontFamily: 'ui-monospace, monospace', fontSize: 15, color: '#4af0b5' }}>
                      {formatInr(customClientPrice)}
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={minCustomPrice}
                    max={maxCustomPrice}
                    step={billingCycle === 'yearly' ? 250 : 50}
                    value={Math.min(maxCustomPrice, Math.max(minCustomPrice, customClientPrice))}
                    onChange={(e) => setCustomClientPrice(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#4af0b5', cursor: 'pointer' }}
                  />
                  <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 8, lineHeight: 1.5 }}>
                    Uses Caartzee&apos;s real reseller settlement formula: Gross Price − 18% inclusive GST ({formatInr(calc.gstPerStore)}) − 2% Gateway Fee ({formatInr(calc.gatewayFeePerStore)}) − Wholesale Floor ({formatInr(calc.wholesaleFloor)}).
                  </p>
                </div>
              )}
            </div>

            {/* Right Live Earnings Readout */}
            <div
              className="dev-calc-right"
              style={{
                padding: 32,
                background: 'radial-gradient(circle at top right, rgba(78, 112, 255, 0.14), transparent 60%), #0d1018',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 24,
              }}
            >
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8fa6ff' }}>
                  {mode === 'commission' ? 'Estimated Recurring Commission' : 'Estimated Net Agency Margin'}
                </div>

                <div style={{ marginTop: 18 }}>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>Monthly Recurring Earnings</div>
                  <div style={{ fontSize: 'clamp(36px, 4vw, 52px)', fontWeight: 600, color: '#ffffff', fontFamily: 'ui-monospace, monospace', lineHeight: 1.1, marginTop: 6 }}>
                    {formatInr(calc.monthlyRecurring)}
                    <span style={{ fontSize: 16, fontWeight: 400, color: '#94a3b8' }}> /mo</span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 24 }}>
                  <div style={{ border: '1px solid #23262e', padding: 16, background: '#0a0c10' }}>
                    <div style={{ fontSize: 11, color: '#94a3b8' }}>Annual Recurring (ARR)</div>
                    <div style={{ fontSize: 22, fontWeight: 600, color: '#4af0b5', fontFamily: 'ui-monospace, monospace', marginTop: 4 }}>
                      {formatInr(calc.annualRecurring)}
                    </div>
                  </div>
                  <div style={{ border: '1px solid #23262e', padding: 16, background: '#0a0c10' }}>
                    <div style={{ fontSize: 11, color: '#94a3b8' }}>
                      Net / Store ({billingCycle === 'yearly' ? 'yr' : 'mo'})
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 600, color: '#ffffff', fontFamily: 'ui-monospace, monospace', marginTop: 4 }}>
                      {formatInr(calc.netPerStoreCycle)}
                    </div>
                  </div>
                </div>

                <div style={{ border: '1px solid #23262e', padding: 16, background: '#0a0c10', marginTop: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}>
                    <span style={{ color: '#94a3b8' }}>3-Year Cumulative Partner Value</span>
                    <strong style={{ fontFamily: 'ui-monospace, monospace', color: '#ffffff' }}>
                      {formatInr(calc.threeYearTotal)}
                    </strong>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <a
                  href={`${PORTAL}/developer/register`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    height: 44,
                    background: '#4e70ff',
                    color: '#ffffff',
                    borderRadius: 3,
                    fontSize: 14,
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  Open Developer Portal &amp; Activate Partner Account <Arrow />
                </a>
                <a
                  href={`${PORTAL}/developer/terms`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    height: 40,
                    background: '#16181d',
                    border: '1px solid #23262e',
                    color: '#cbd5e1',
                    borderRadius: 3,
                    fontSize: 13,
                    textDecoration: 'none',
                  }}
                >
                  View Official Partner &amp; Reseller Terms
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CUSTOM PLANS, STORE TRANSFERS & PARTNER TIERS (Matching /developers hairline grid) */}
      <section style={{ padding: '88px 24px', borderBottom: '1px solid #16181d' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ maxWidth: 680, marginBottom: 40 }}>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8fa6ff', marginBottom: 10 }}>
              Built Into Your Developer Portal
            </p>
            <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', fontWeight: 500, lineHeight: 1.1, letterSpacing: '-0.02em', margin: 0 }}>
              Everything agencies need to scale client stores.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              borderTop: '1px solid #23262e',
              borderLeft: '1px solid #23262e',
            }}
          >
            {[
              {
                kicker: '01 / CLIENT PLANS',
                title: 'Custom Client Pricing Plans',
                body: 'Configure custom monthly and yearly client plan offers inside Developer Portal → Client Plans. Set your own agency price above the wholesale floor with automated GST & gateway settlement.',
              },
              {
                kicker: '02 / PARTNER TIERS',
                title: 'Silver, Gold & Platinum Wholesale Rates',
                body: 'Your partner tier upgrades automatically as your active client store count grows: Silver (1–10 stores), Gold (11–30 stores), and Platinum (31+ stores).',
              },
              {
                kicker: '03 / STORE HANDOFF',
                title: '1-Click Store Transfer + Collaborator Access',
                body: 'Build a complete storefront in your sandbox, transfer ownership to the merchant in one click, and automatically keep scoped collaborator access for ongoing retainers.',
              },
              {
                kicker: '04 / GRANULAR SCOPES',
                title: 'Editable Permission Grants',
                body: 'Request or update specific scopes (Theme Preview, Products, Orders, Analytics, Campaigns) with full merchant visibility and instant revocation.',
              },
              {
                kicker: '05 / PAYOUTS & KYC',
                title: 'Transparent Earnings Ledger & Payout Queue',
                body: 'Track every attributed client subscription, pending & cleared commission, KYC verification, and bank/UPI payout request directly inside /developer/portal/earnings.',
              },
              {
                kicker: '06 / FREE TOOLING',
                title: 'Candy Studio + 99+ V2 APIs Included Free',
                body: '46 native Candy UI sections, Candy CLI (@caartzee/theme-sdk), Candy MCP, AI Skills, 21st.dev Bridge, and @caartzee/storefront-sdk cost ₹0.',
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  padding: 32,
                  borderRight: '1px solid #23262e',
                  borderBottom: '1px solid #23262e',
                  background: '#0a0c10',
                }}
              >
                <div style={{ fontSize: 11, fontFamily: 'ui-monospace, monospace', color: '#8fa6ff', letterSpacing: '0.08em', marginBottom: 12 }}>
                  {item.kicker}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 500, color: '#ffffff', margin: '0 0 10px' }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: '#a8b0c0', lineHeight: 1.65, margin: 0 }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXACT SAME FOOTER & ASK AI BAR AS /developers */}
      <div className="footer-resources-root">
        <FooterResources />
      </div>
      <div className="ask-ai-about-signoz-root">
        <AskAiAboutSignoz />
      </div>
    </div>
  );
}
