'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import '../developers-sections.css';
import '@/sections/header/style.css';
import '@/sections/footer-resources/style.css';
import '@/sections/ask-ai-about-signoz/style.css';

import Dither from '@/sections/header/Dither';
import { DeveloperNavbar, DeveloperSearchDialog } from '@/sections/header/App.jsx';

const FooterResources = dynamic(() => import('@/sections/footer-resources/App.jsx'), { ssr: false });
const AskAiAboutSignoz = dynamic(() => import('@/sections/ask-ai-about-signoz/App.jsx'), { ssr: false });

const PORTAL = 'https://app.caartzee.com';

function Arrow() {
  return (
    <svg className="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

const ARCHITECTURE_LAYERS = [
  {
    step: 'LAYER 01',
    title: 'Domain & Edge Resolution',
    badge: 'DNS · SSL · Subdomains',
    desc: 'Incoming requests on <store>.caartzee.com or custom merchant domains hit the edge layer, resolving the exact tenant context via TenantResolver before any query executes.',
  },
  {
    step: 'LAYER 02',
    title: 'Auth, RBAC & Scoped API Keys',
    badge: 'JWT · RBAC · cz_live_*',
    desc: 'Every GraphQL mutation, Developer V2 REST call, and MCP tool enforces strict identity checks, granular role permissions, and revocable developer_grant_scopes.',
  },
  {
    step: 'LAYER 03',
    title: 'Candy SSR Engine & V2 Gateway',
    badge: 'Bun · Elysia · LiquidJS',
    desc: 'Storefronts render server-side through the sandboxed Candy engine (CandyRestrictedFs + CSP validator) while headless web & mobile apps consume 99+ typed V2 Commerce APIs.',
  },
  {
    step: 'LAYER 04',
    title: 'Isolated Tenant Data & Async Events',
    badge: 'Per-Tenant DB · Redis · HMAC',
    desc: 'Each merchant operates inside an isolated tenant database managed by TenantConnectionManager, paired with multi-layer Redis caching and HMAC-SHA256 signed webhooks.',
  },
];

const SECURITY_PILLARS = [
  {
    kicker: '01 / TENANT ISOLATION',
    title: 'Strict Per-Tenant Database Boundaries',
    points: [
      'Central control-plane DB (tenants, domains, developer portal, subscriptions) is physically separated from merchant commerce data.',
      'TenantConnectionManager binds every request to its verified tenant database—preventing cross-tenant queries or data leakage.',
      'Scoped API keys (cz_live_*) are locked to a single authorized store and can be rotated or revoked instantly.',
    ],
  },
  {
    kicker: '02 / ACCESS CONTROL',
    title: 'Least-Privilege RBAC & Developer Grants',
    points: [
      'Merchant staff and agency collaborators only receive explicitly granted scopes (products, orders, analytics, campaigns, theme preview).',
      'Developers request store access through the Developer Portal—merchants approve, edit, or revoke permissions in one click.',
      'No shared master passwords: 1-click store transfers hand ownership cleanly to the merchant while keeping auditable collaborator access.',
    ],
  },
  {
    kicker: '03 / CANDY TEMPLATE SAFETY',
    title: 'SHA-256 Integrity & XSS / CSP Validation',
    points: [
      'Every section in the 46-section Candy UI Registry is verified via SHA-256 checksums and locked in .candy-registry.lock.json.',
      'caartzee-theme validate blocks inline <script>, eval(), new Function(), javascript: URIs, and unconverted dangerouslySetInnerHTML.',
      'CandyRestrictedFs prevents path traversal (../), and live registry previews execute inside sandboxed iframes (sandbox="allow-scripts").',
    ],
  },
  {
    kicker: '04 / PAYMENTS & WEBHOOKS',
    title: 'Verified Payment Gateways & Signed Events',
    points: [
      'Server-side signature verification and webhook reconciliation for Razorpay, Cashfree, Stripe, PayPal, Instamojo, and PayU.',
      'Sensitive card, UPI, and net-banking credentials are handled directly by PCI-compliant payment providers—never stored on Caartzee.',
      'Outgoing developer webhooks (orders, subscriptions, inventory) are signed with HMAC-SHA256 with full delivery logs.',
    ],
  },
  {
    kicker: '05 / AI & MCP GUARDRAILS',
    title: 'Safe AI Agent Execution (Candy MCP & Store MCP)',
    points: [
      'Candy MCP tools never grant unrestricted host filesystem access or arbitrary shell execution on platform servers.',
      'Optional 21st.dev Bridge uses the developer’s own authorized API key—Caartzee never exposes platform-owned secrets.',
      'Store MCP (AI Connect) uses OAuth-approved store scopes so merchants control exactly what AI assistants can inspect.',
    ],
  },
  {
    kicker: '06 / PERFORMANCE & SCALE',
    title: 'High-Concurrency SSR & Edge Readiness',
    points: [
      'Native Candy SSR eliminates heavy client-side JS bundles, delivering fast mobile loads even on high-traffic campaign drops.',
      'Multi-layer Redis caching covers catalog reads, navigation, store settings, and inventory lookups with automatic invalidation.',
      'Google reCAPTCHA v3 bot protection, Firebase Auth / Google Sign-In, and API rate limiting protect checkout and auth endpoints.',
    ],
  },
];

export default function SecurityArchitectureClient() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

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

  return (
    <div className="developers-page-shell">
      {/* EXACT SAME FIXED HEADER & DITHER HERO AS /developers */}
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
                <span className="new-badge">ARCHITECTURE</span>
                <span>
                  Caartzee Security &amp; Multi-Tenant Platform Architecture <Arrow />
                </span>
              </Link>

              <div className="hero-grid">
                <h1>
                  Isolated &amp; secure,
                  <br className="desktop-break" />
                  <span>engineered from day one.</span>
                </h1>
                <div className="hero-description">
                  <p>
                    How Caartzee protects every merchant store, developer API key, Candy SSR template, payment
                    transaction, and AI MCP workflow—built on strict per-tenant database isolation, least-privilege
                    RBAC, and SHA-256 integrity checks.
                  </p>
                  <div className="hero-buttons">
                    <a className="button blue" href="#architecture">
                      Explore Architecture <Arrow />
                    </a>
                    <Link className="button" href="/developers">
                      Back to Developers <Arrow />
                    </Link>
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

      {/* SECTION 2: 4-LAYER REQUEST & ISOLATION ARCHITECTURE */}
      <section
        id="architecture"
        style={{
          borderTop: '1px solid #16181d',
          borderBottom: '1px solid #16181d',
          padding: '88px 24px',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ maxWidth: 720, marginBottom: 44 }}>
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
              Request Lifecycle · Zero Cross-Tenant Leakage
            </p>
            <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', fontWeight: 500, lineHeight: 1.1, letterSpacing: '-0.02em', margin: 0 }}>
              How every storefront &amp; API request is isolated.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
              border: '1px solid #23262e',
              background: '#0a0c10',
            }}
          >
            {ARCHITECTURE_LAYERS.map((layer, idx) => (
              <div
                key={layer.step}
                className="dev-sec-layer"
                style={{
                  padding: 28,
                  borderRight: idx < ARCHITECTURE_LAYERS.length - 1 ? '1px solid #23262e' : 'none',
                  borderBottom: '1px solid #23262e',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, fontWeight: 700, color: '#4e70ff', letterSpacing: '0.08em' }}>
                      {layer.step}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontFamily: 'ui-monospace, monospace',
                        color: '#4af0b5',
                        border: '1px solid rgba(74, 240, 181, 0.28)',
                        padding: '2px 7px',
                        borderRadius: 999,
                      }}
                    >
                      {layer.badge}
                    </span>
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 500, color: '#ffffff', margin: '0 0 10px' }}>{layer.title}</h3>
                  <p style={{ fontSize: 13.5, color: '#a8b0c0', lineHeight: 1.65, margin: 0 }}>{layer.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: 6 SECURITY & ARCHITECTURE PILLARS */}
      <section style={{ padding: '88px 24px', borderBottom: '1px solid #16181d' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ maxWidth: 720, marginBottom: 44 }}>
            <p
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#8fa6ff',
                marginBottom: 10,
              }}
            >
              Defense in Depth
            </p>
            <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', fontWeight: 500, lineHeight: 1.1, letterSpacing: '-0.02em', margin: 0 }}>
              Built for high-trust commerce &amp; agency scale.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              borderTop: '1px solid #23262e',
              borderLeft: '1px solid #23262e',
            }}
          >
            {SECURITY_PILLARS.map((pillar) => (
              <article
                key={pillar.kicker}
                style={{
                  padding: 32,
                  borderRight: '1px solid #23262e',
                  borderBottom: '1px solid #23262e',
                  background: '#0a0c10',
                }}
              >
                <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, color: '#8fa6ff', letterSpacing: '0.08em', marginBottom: 12 }}>
                  {pillar.kicker}
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 500, color: '#ffffff', margin: '0 0 16px' }}>{pillar.title}</h3>
                <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {pillar.points.map((pt) => (
                    <li key={pt} style={{ fontSize: 13.5, color: '#a8b0c0', lineHeight: 1.6 }}>
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: SECURITY REPORTING & DEVELOPER PORTAL CTA */}
      <section style={{ padding: '72px 24px', borderBottom: '1px solid #16181d' }}>
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            border: '1px solid #23262e',
            background: 'radial-gradient(circle at top right, rgba(78, 112, 255, 0.16), transparent 55%), #0d1018',
            padding: '40px 36px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4af0b5', marginBottom: 8 }}>
              Responsible Disclosure &amp; Enterprise Reviews
            </div>
            <h2 style={{ fontSize: 26, fontWeight: 500, color: '#ffffff', margin: '0 0 8px' }}>
              Have a security question or enterprise architecture inquiry?
            </h2>
            <p style={{ fontSize: 14, color: '#a8b0c0', margin: 0, lineHeight: 1.6 }}>
              Contact our engineering &amp; partner security team at{' '}
              <a href="mailto:info@natalnine.com" style={{ color: '#8fa6ff', textDecoration: 'underline' }}>
                info@natalnine.com
              </a>
              .
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a
              href={`${PORTAL}/developer/register`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                height: 44,
                padding: '0 20px',
                borderRadius: 3,
                background: '#4e70ff',
                color: '#ffffff',
                fontSize: 14,
                fontWeight: 500,
                textDecoration: 'none',
              }}
            >
              Open Developer Portal <Arrow />
            </a>
            <Link
              href="/developers/explore"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                height: 44,
                padding: '0 20px',
                borderRadius: 3,
                background: '#23262e',
                color: '#eceef2',
                fontSize: 14,
                fontWeight: 500,
                textDecoration: 'none',
              }}
            >
              Partner Commission Calculator <Arrow />
            </Link>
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
