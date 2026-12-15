import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Caartzee Developers & Partners — Candy Studio, 99+ V2 APIs & Recurring Revenue';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          backgroundColor: '#0a0c10',
          backgroundImage:
            'radial-gradient(circle at 82% 18%, rgba(78, 112, 255, 0.32) 0%, transparent 48%), radial-gradient(circle at 18% 88%, rgba(74, 240, 181, 0.18) 0%, transparent 44%)',
          color: '#ffffff',
          fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
        }}
      >
        {/* Top Brand Row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #4e70ff 0%, #4af0b5 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                fontWeight: 800,
                color: '#0a0c10',
              }}
            >
              C
            </div>
            <span style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em', color: '#ffffff' }}>
              Caartzee
            </span>
            <span
              style={{
                fontSize: '14px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#8fa6ff',
                border: '1px solid rgba(78, 112, 255, 0.5)',
                background: 'rgba(78, 112, 255, 0.14)',
                borderRadius: '999px',
                padding: '5px 14px',
              }}
            >
              DEVELOPERS &amp; PARTNERS
            </span>
          </div>
          <span style={{ fontSize: '18px', color: '#94a3b8', fontFamily: 'monospace' }}>
            caartzee.com/developers
          </span>
        </div>

        {/* Main Headline + Terminal Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: '60px', fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.03em' }}>
            <span style={{ color: '#ffffff' }}>Build AI-Native Storefronts.</span>
            <span style={{ color: '#94a3b8' }}>Earn Recurring Revenue.</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px 22px',
              borderRadius: '10px',
              background: '#0f131c',
              border: '1px solid #23262e',
              fontSize: '20px',
              fontFamily: 'monospace',
              color: '#e2e8f0',
              alignSelf: 'flex-start',
            }}
          >
            <span style={{ color: '#4af0b5', fontWeight: 700 }}>$</span>
            <span>npx @caartzee/theme-sdk add hero-spotlight-kinetic</span>
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          {[
            '46 Candy UI Sections',
            '99+ V2 REST APIs',
            'Candy MCP & AI Skills',
            'Storefront SDK',
            'Recurring Partner Commissions',
          ].map((label) => (
            <div
              key={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 16px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid #23262e',
                fontSize: '16px',
                fontWeight: 500,
                color: '#cbd5e1',
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#4af0b5' }} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
