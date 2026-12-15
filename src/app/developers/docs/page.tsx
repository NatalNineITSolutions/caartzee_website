import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import DocsHubClient from './DocsHubClient';

const title = 'Candy Studio & V2 API Documentation | Caartzee Developers';
const description =
  'Public developer documentation for Caartzee Candy SSR Themes (21 chapters), 99+ Developer V2 Commerce REST APIs, @caartzee/storefront-sdk, and AI Agent MCP setup.';

export const metadata: Metadata = {
  metadataBase: new URL('https://caartzee.com'),
  title,
  description,
  alternates: { canonical: 'https://caartzee.com/developers/docs' },
  openGraph: {
    type: 'website',
    url: 'https://caartzee.com/developers/docs',
    siteName: 'Caartzee Developers',
    title,
    description,
    images: [{ url: 'https://caartzee.com/developers/opengraph-image', width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['https://caartzee.com/developers/opengraph-image'],
  },
};

export default function DevelopersDocsPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#0a0c10' }} />}>
      <DocsHubClient />
    </Suspense>
  );
}
