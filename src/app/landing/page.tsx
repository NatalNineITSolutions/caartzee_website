import CaartzeeLandingClient from '@/components/landing/CaartzeeLandingClient';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata(
  'Online Store Builder for Tamil Nadu Retailers | Caartzee',
  'Create an online store for your shop from ₹499/month. Share it on WhatsApp, accept UPI or cash on delivery, and book a free demo in Tamil or English.',
  'https://caartzee.com/landing',
);

export default function LandingPage() {
  return <CaartzeeLandingClient />;
}
