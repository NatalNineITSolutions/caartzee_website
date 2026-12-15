'use client';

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

import HeaderNavigation from '@/sections/header-navigation/App.jsx';
import TradingHero from '@/sections/trading-hero/App.jsx';
import TradingTools from '@/sections/trading-tools/App.jsx';
import Integrations from '@/sections/integrations/App.jsx';
import SpendSendAndSave from '@/sections/spend-send-and-save/App.jsx';
import SecurityAndSelfCustody from '@/sections/security-and-self-custody/App.jsx';
import DownloadPhantom from '@/sections/download-phantom/App.jsx';
import CardAndFinancial from '@/sections/card-and-financial/App.jsx';
import NewsletterAndFooter from '@/sections/newsletter-and-footer/App.jsx';

export default function CaartzeeLandingClient() {
  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', overflowX: 'clip' }}>
      <div className="header-navigation-root">
        <HeaderNavigation />
      </div>
      <main>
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
      </main>
      <div className="newsletter-and-footer-root">
        <NewsletterAndFooter />
      </div>
      <LandingToast />
    </div>
  );
}
