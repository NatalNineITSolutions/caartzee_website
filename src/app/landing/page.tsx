import type { Metadata } from 'next';
import CaartzeeLandingClient from '@/components/landing/CaartzeeLandingClient';

export const metadata: Metadata = {
  title: 'Caartzee — Take Your Retail Shop Online in Tamil Nadu | Plans from Rs. 499',
  description:
    'Caartzee is an all-in-one ecommerce platform for retailers in Tamil Nadu. Book a free 30-minute demo, start from Rs. 499/month, or join the Caartzee Developers Partnership.',
};

export default function LandingPage() {
  return <CaartzeeLandingClient />;
}
