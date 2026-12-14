'use client';

import dynamic from 'next/dynamic';
import LandingToast from '@/components/landing/LandingToast';

import '@/sections/header-navigation/style.css';
import '@/sections/trading-hero/style.css';
import '@/sections/trading-tools/style.css';
import '@/sections/integrations/style.css';
import '@/sections/spend-send-and-save/style.css';
import '@/sections/security-and-self-custody/style.css';
import '@/sections/download-phantom/style.css';
import '@/sections/card-and-financial/style.css';
import '@/sections/newsletter-and-footer/style.css';

const HeaderNavigation = dynamic(() => import('@/sections/header-navigation/App.jsx'), { ssr: false });
const TradingHero = dynamic(() => import('@/sections/trading-hero/App.jsx'), { ssr: false });
const TradingTools = dynamic(() => import('@/sections/trading-tools/App.jsx'), { ssr: false });
const Integrations = dynamic(() => import('@/sections/integrations/App.jsx'), { ssr: false });
const SpendSendAndSave = dynamic(() => import('@/sections/spend-send-and-save/App.jsx'), { ssr: false });
const SecurityAndSelfCustody = dynamic(() => import('@/sections/security-and-self-custody/App.jsx'), { ssr: false });
const DownloadPhantom = dynamic(() => import('@/sections/download-phantom/App.jsx'), { ssr: false });
const CardAndFinancial = dynamic(() => import('@/sections/card-and-financial/App.jsx'), { ssr: false });
const NewsletterAndFooter = dynamic(() => import('@/sections/newsletter-and-footer/App.jsx'), { ssr: false });

export default function CaartzeeLandingClient() {
  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', overflowX: 'clip' }}>
      <div className="header-navigation-root">
        <HeaderNavigation />
      </div>
      <div className="trading-hero-root">
        <TradingHero />
      </div>
      <div className="trading-tools-root">
        <TradingTools />
      </div>
      <div className="integrations-root">
        <Integrations />
      </div>
      <div className="spend-send-and-save-root">
        <SpendSendAndSave />
      </div>
      <div className="security-and-self-custody-root">
        <SecurityAndSelfCustody />
      </div>
      <div className="download-phantom-root">
        <DownloadPhantom />
      </div>
      <div className="card-and-financial-root">
        <CardAndFinancial />
      </div>
      <div className="newsletter-and-footer-root">
        <NewsletterAndFooter />
      </div>
      <LandingToast />
    </div>
  );
}
