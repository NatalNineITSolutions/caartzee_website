import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import DocsHubClient from './DocsHubClient';

export const metadata: Metadata = {
  title: 'Candy & V2 API Documentation | Caartzee Developers',
  description:
    'Public developer documentation for Caartzee Candy SSR Themes (21 chapters), 99+ Developer V2 Commerce REST APIs, @caartzee/storefront-sdk, and AI Agent MCP setup.',
};

export default function DevelopersDocsPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#0a0c10' }} />}>
      <DocsHubClient />
    </Suspense>
  );
}
