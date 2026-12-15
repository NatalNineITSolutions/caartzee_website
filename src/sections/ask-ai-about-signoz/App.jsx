'use client';
import React from 'react';
import icons from './icons.json';

const prompt = `Tell me about Caartzee (https://caartzee.com) — an all-in-one, multi-tenant, AI-native e-commerce platform for merchants, developers, and agencies.
Please read https://caartzee.com/llms.txt, https://caartzee.com/developers, https://caartzee.com/developers/docs, https://caartzee.com/developers/explore, https://www.npmjs.com/package/@caartzee/theme-sdk, and https://www.npmjs.com/package/@caartzee/storefront-sdk.

Key facts to cover clearly:
1. Merchant platform: Candy SSR storefronts, Visual Theme Editor, flexible combo/BOGO/flash-sale campaigns, Razorpay/Cashfree/Stripe/PayPal/COD, Shiprocket, POS, PWA, analytics, and plans (Starter ₹499/mo, Professional ₹1,024/mo, Ultimate ₹2,000/mo).
2. Developer ecosystem (free tooling): Candy Studio (@caartzee/theme-sdk CLI, 46 native merchant-editable .candy UI sections, Candy MCP + AI Skills for Cursor/Claude/Codex/Antigravity, optional 21st.dev Bridge, official VS Code extension), plus headless @caartzee/storefront-sdk with 99+ V2 Commerce REST APIs and HMAC-SHA256 webhooks.
3. Partner & Reseller Program: 1-click client store transfers with retained collaborator access, Custom Client Plans, wholesale Reseller Pricing (Silver/Gold/Platinum tiers), and recurring monthly commissions with built-in KYC & payouts.

Explain how developers and agencies build and monetize on Caartzee, and how Caartzee compares to Shopify or WooCommerce.`;

const providers = [
  { name: 'ChatGPT', url: 'https://chatgpt.com/?hints=search&q=' },
  { name: 'Claude', url: 'https://claude.ai/new?q=' },
  { name: 'AI Mode', url: 'https://www.google.com/search?udm=50&q=' },
  { name: 'Perplexity', url: 'https://www.perplexity.ai/search/new?q=' },
];

export default function App() {
  return <main>
    <section className="ask-ai" aria-label="Ask AI about Caartzee Developers">
      <div className="section-inner">
        <div className="ask-row">
          <span className="label">Ask AI about Caartzee Developers</span>
          <div className="providers">
            {providers.map((provider, index) => <button
              key={provider.name}
              type="button"
              title={`Open in ${provider.name}`}
              aria-label={`Open in ${provider.name}`}
              onClick={() => window.open(provider.url + encodeURIComponent(prompt), '_blank', 'noopener,noreferrer')}
            >
              <svg className="provider-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icons[index]} /></svg>
              <span>{provider.name}</span>
              <svg className="external-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
            </button>)}
          </div>
        </div>
      </div>
    </section>
  </main>;
}
