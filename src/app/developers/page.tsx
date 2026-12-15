import type { Metadata } from 'next';
import DevelopersPageClient from './DevelopersPageClient';

const title = 'Caartzee Developers & Partners — Candy Studio, 99+ V2 APIs & Recurring Revenue';
const description =
  'Build AI-native Candy SSR storefronts with 46 production UI sections, Candy CLI, Candy MCP, 99+ V2 Commerce APIs, @caartzee/storefront-sdk, and earn recurring partner commissions.';

export const metadata: Metadata = {
  metadataBase: new URL('https://caartzee.com'),
  title,
  description,
  alternates: { canonical: 'https://caartzee.com/developers' },
  openGraph: {
    type: 'website',
    url: 'https://caartzee.com/developers',
    siteName: 'Caartzee Developers',
    title,
    description,
    images: [
      {
        url: 'https://caartzee.com/developers/opengraph-image',
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['https://caartzee.com/developers/opengraph-image'],
  },
};

export default function DevelopersPage() {
  return <DevelopersPageClient />;
}
