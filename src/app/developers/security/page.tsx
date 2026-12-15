import type { Metadata } from 'next';
import SecurityArchitectureClient from './SecurityArchitectureClient';

const title = 'Security & Multi-Tenant Architecture | Caartzee Developers';
const description =
  'How Caartzee enforces per-tenant database isolation, least-privilege RBAC, scoped developer grants, SHA-256 & CSP Candy template validation, and HMAC-SHA256 webhooks.';

export const metadata: Metadata = {
  metadataBase: new URL('https://caartzee.com'),
  title,
  description,
  alternates: { canonical: 'https://caartzee.com/developers/security' },
  openGraph: {
    type: 'website',
    url: 'https://caartzee.com/developers/security',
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

export default function DevelopersSecurityPage() {
  return <SecurityArchitectureClient />;
}
