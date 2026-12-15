import type { Metadata } from 'next';
import DevelopersPageClient from './DevelopersPageClient';

export const metadata: Metadata = {
  title: 'Developers & Partners | Caartzee — Candy Studio, V2 APIs & Partner Program',
  description:
    'Build AI-native Candy SSR storefronts with 46 production UI sections, Candy CLI, Candy MCP, 99+ V2 Commerce APIs, @caartzee/storefront-sdk, and earn recurring partner commissions.',
};

export default function DevelopersPage() {
  return <DevelopersPageClient />;
}
