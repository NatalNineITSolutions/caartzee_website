import type { Metadata } from 'next';
import SecurityArchitectureClient from './SecurityArchitectureClient';

export const metadata: Metadata = {
  title: 'Security & Architecture | Caartzee Developers',
  description:
    'Learn how Caartzee enforces per-tenant database isolation, least-privilege RBAC, scoped developer grants, SHA-256 & CSP Candy template validation, and HMAC-SHA256 webhooks.',
};

export default function DevelopersSecurityPage() {
  return <SecurityArchitectureClient />;
}
