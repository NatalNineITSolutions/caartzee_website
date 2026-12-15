import type { Metadata } from 'next';
import PartnerExploreClient from './PartnerExploreClient';

const title = 'Partner & Reseller Program — Commission Calculator | Caartzee Developers';
const description =
  'Calculate recurring partner commissions on real Caartzee plans, explore Agency Reseller Pricing (Silver, Gold, Platinum), Custom Client Plans, and 1-click store transfers.';

export const metadata: Metadata = {
  metadataBase: new URL('https://caartzee.com'),
  title,
  description,
  alternates: { canonical: 'https://caartzee.com/developers/explore' },
  openGraph: {
    type: 'website',
    url: 'https://caartzee.com/developers/explore',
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

export default function PartnerExplorePage() {
  return <PartnerExploreClient />;
}
