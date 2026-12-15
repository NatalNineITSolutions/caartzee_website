import type { Metadata } from 'next';
import PartnerExploreClient from './PartnerExploreClient';

export const metadata: Metadata = {
  title: 'Partner & Reseller Program | Caartzee Developers',
  description:
    'Calculate your recurring partner commissions, explore Agency Reseller Pricing, Custom Client Plans, 1-click store transfers, and KYC payouts on Caartzee.',
};

export default function PartnerExplorePage() {
  return <PartnerExploreClient />;
}
