export interface DeveloperBlogSection {
  heading: string;
  paragraphs: string[];
  code?: { title: string; content: string };
  bullets?: string[];
}

export interface DeveloperBlogPost {
  slug: string;
  badge: string;
  accent: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  coverEyebrow: string;
  coverHeadline: string;
  coverChips: string[];
  sections: DeveloperBlogSection[];
  ctaLabel: string;
  ctaHref: string;
}

export const DEVELOPER_BLOG_POSTS: DeveloperBlogPost[] = [
  {
    slug: 'candy-studio-ai-native-storefronts',
    badge: 'CANDY STUDIO',
    accent: '#4e70ff',
    title: 'Introducing Candy Studio: Build AI-Native Storefronts with 46 Native Sections, CLI & MCP',
    shortTitle: 'Introducing Candy Studio — 46 Native Sections, CLI, MCP & 21st.dev Bridge',
    excerpt:
      'How developers and agencies use @caartzee/theme-sdk, Candy MCP, AI Skills, and the optional 21st.dev Bridge to ship lightning-fast, merchant-editable SSR storefronts in hours.',
    readTime: '6 min read',
    publishedAt: 'December 2026',
    author: {
      name: 'Akhil Jinu',
      role: 'Caartzee Engineering',
      avatar: '/images/developers/author-akhil.png',
    },
    coverEyebrow: 'CANDY STUDIO · v1.4',
    coverHeadline: '46 Native Candy Sections + AI MCP',
    coverChips: ['Candy CLI', '21st.dev Bridge', 'SSR Engine'],
    sections: [
      {
        heading: 'Why we built Candy Studio',
        paragraphs: [
          'Traditional e-commerce theme development forces an uncomfortable tradeoff: either you hand-code Liquid templates from scratch for weeks, or you ship a heavy client-side React bundle that slows down mobile checkout and breaks the merchant’s visual Theme Editor.',
          'Candy Studio solves both problems. Every section in our 46-section official registry is pure server-side rendered .candy HTML + scoped CSS + lightweight vanilla JS, backed by validated {% schema %} controls and merchant design tokens (--sf-font-heading, --sf-font-body, --sf-color-primary).',
        ],
      },
      {
        heading: 'Install production sections in one CLI command',
        paragraphs: [
          'Using @caartzee/theme-sdk, you can browse, search, and install heroes, 3D tilt product grids, bento categories, combo offer banners, and floating command docks straight into any Candy theme project—with SHA-256 checksum verification and conflict protection.',
        ],
        code: {
          title: 'Candy CLI — Fastest Terminal Workflow',
          content: `# 1. Initialize a Candy theme project
npx @caartzee/theme-sdk init my-storefront
cd my-storefront

# 2. Search and install from 46 official sections
npx @caartzee/theme-sdk search futuristic
npx @caartzee/theme-sdk add hero-spotlight-kinetic product-grid-3d-tilt promo-holographic-drop

# 3. Install AI Skills for Cursor, Claude Code, Codex, or Antigravity
npx @caartzee/theme-sdk install-skill --client cursor

# 4. Validate schemas, XSS/CSP safety, and preview locally
npx @caartzee/theme-sdk validate
npx @caartzee/theme-sdk dev`,
        },
      },
      {
        heading: 'Convert 21st.dev UI with Candy Bridge',
        paragraphs: [
          'Want to bring a custom layout from 21st.dev into a Caartzee store? Connect both Caartzee Candy MCP and your own 21st.dev MCP inside Cursor, Claude Code, Codex, or Antigravity, then run convert_ui_to_candy_section.',
          'Candy Bridge strips React/Framer Motion runtime dependencies, maps Tailwind classes to scoped CSS using --sf-* merchant tokens, generates valid {% schema %} settings and {{ block.candy_attributes }}, and binds real Caartzee products, categories, and cart actions.',
        ],
        bullets: [
          '100% free developer tooling: CLI, Candy MCP, AI Skills, and all 46 official sections cost ₹0.',
          'Official VS Code & Cursor extension (AkhilJinu.candy-language-support) gives syntax highlighting, schema IntelliSense, and snippets.',
          'Zero silent overwrites: .candy-registry.lock.json tracks every installed section checksum.',
        ],
      },
    ],
    ctaLabel: 'Read Candy Theme Guide',
    ctaHref: '/developers/docs?tab=candy',
  },
  {
    slug: 'headless-commerce-storefront-sdk-v2',
    badge: 'HEADLESS & V2 API',
    accent: '#4af0b5',
    title: 'Building High-Converting Headless & Mobile Storefronts with @caartzee/storefront-sdk',
    shortTitle: 'Headless Web & Mobile Commerce with @caartzee/storefront-sdk & 99+ V2 APIs',
    excerpt:
      'A technical walkthrough of Caartzee’s 99+ Developer V2 Commerce REST APIs: guest carts, automatic combo campaign evaluation, Razorpay & Shiprocket checkout, and HMAC-SHA256 webhooks.',
    readTime: '7 min read',
    publishedAt: 'December 2026',
    author: {
      name: 'Akhil Jinu',
      role: 'Caartzee Engineering',
      avatar: '/images/developers/author-akhil.png',
    },
    coverEyebrow: 'V2 COMMERCE API · 99+ ENDPOINTS',
    coverHeadline: 'Headless Web & Mobile SDK',
    coverChips: ['Guest Carts', 'Combo Offers', 'HMAC Webhooks'],
    sections: [
      {
        heading: 'One typed SDK for React, Next.js, Flutter & React Native',
        paragraphs: [
          'When a brand needs a fully custom React/Next.js web app or a native iOS/Android shopping app, @caartzee/storefront-sdk connects directly to Caartzee’s 99+ Developer V2 REST endpoints with scoped store keys (X-Caartzee-Key + X-Caartzee-Store).',
          'A single bootstrap call hydrates store configuration, currency, mobile sliders, and merchant custom CSS/JS—eliminating redundant waterfall requests on page load.',
        ],
        code: {
          title: 'Initialize @caartzee/storefront-sdk',
          content: `import { createCaartzeeClient } from '@caartzee/storefront-sdk';

const store = createCaartzeeClient({
  baseUrl: 'https://prod-api.caartzee.com',
  storeDomain: 'yourstore.caartzee.com',
  publishableKey: process.env.NEXT_PUBLIC_CAARTZEE_KEY!,
});

// 1. Hydrate store config, currency & custom code
const bootstrap = await store.bootstrap();

// 2. Fetch catalog & evaluate live combo campaigns in cart
const products = await store.products.list({ page: 1, perPage: 12 });
const cart = await store.cart.addItem({ product_id: 236, variant_id: 14, quantity: 2 });`,
        },
      },
      {
        heading: 'Automatic Combo Offers, Shipping & Payment Gateways',
        paragraphs: [
          'Caartzee’s promotion engine evaluates multi-slot combo bundles (for example, 4 Shirts + 1 Formal Pant = ₹2,999), BOGO, flash sales, and free-shipping rules directly on the server whenever the cart updates—so your frontend always renders the exact server-verified discount.',
        ],
        bullets: [
          'Guest carts persist automatically via guest_* identifiers and merge seamlessly after customer login or Google Sign-In.',
          'Payment gateways (Razorpay, Cashfree, Stripe, PayPal, Instamojo, and COD) are served dynamically per store.',
          'Real-time webhooks for orders, subscriptions, and inventory ship with HMAC-SHA256 verification headers.',
        ],
      },
    ],
    ctaLabel: 'Browse 99+ V2 APIs',
    ctaHref: '/developers/docs?tab=api',
  },
  {
    slug: 'agency-recurring-revenue-partner-program',
    badge: 'PARTNER PROGRAM',
    accent: '#ffcd56',
    title: 'How Agencies Build Recurring Revenue: Custom Client Plans, Store Transfers & Reseller Tiers',
    shortTitle: 'Agency Recurring Revenue — Custom Client Plans, 1-Click Transfers & Reseller Tiers',
    excerpt:
      'Turn one-off storefront builds into predictable monthly income using Caartzee’s Silver, Gold, and Platinum reseller tiers, custom client plans, and automated collaborator handoffs.',
    readTime: '5 min read',
    publishedAt: 'December 2026',
    author: {
      name: 'Akhil Jinu',
      role: 'Caartzee Engineering',
      avatar: '/images/developers/author-akhil.png',
    },
    coverEyebrow: 'PARTNER ECOSYSTEM',
    coverHeadline: 'Custom Plans & Recurring Payouts',
    coverChips: ['Silver / Gold / Platinum', '1-Click Transfer', 'KYC Payouts'],
    sections: [
      {
        heading: 'Two ways for developers & agencies to earn',
        paragraphs: [
          'Most agencies build a store, collect a one-time development fee, and walk away while the SaaS platform keeps 100% of the recurring subscription. On Caartzee, every client store you launch can generate ongoing monthly revenue.',
          'Start on Standard Recurring Commissions on Caartzee’s Starter (₹499/mo), Professional (₹1,024/mo), and Ultimate (₹2,000/mo) plans—or activate Agency Reseller Pricing to create your own Custom Client Plans above the wholesale floor.',
        ],
      },
      {
        heading: 'Automatic Partner Tiers as you scale',
        paragraphs: [
          'As your portfolio of active client stores grows, Caartzee automatically upgrades your wholesale tier inside the Developer Portal:',
        ],
        bullets: [
          'Silver Tier (1–10 active stores): Instant access to Custom Client Plans and recurring commission tracking.',
          'Gold Tier (11–30 active stores): Improved wholesale reseller margins across monthly and annual client plans.',
          'Platinum Tier (31+ active stores): Highest agency reseller margins and dedicated partner engineering support.',
        ],
      },
      {
        heading: '1-Click Store Transfer with retained collaborator access',
        paragraphs: [
          'Build and QA the entire storefront in your developer sandbox, then send a 1-click store transfer request to your merchant. The moment they accept, store ownership moves cleanly to their account while your agency automatically retains scoped collaborator permissions (editable anytime) for ongoing maintenance retainers.',
        ],
      },
    ],
    ctaLabel: 'Open Commission Calculator',
    ctaHref: '/developers/explore',
  },
];

export function getDeveloperBlogPost(slug: string): DeveloperBlogPost | undefined {
  return DEVELOPER_BLOG_POSTS.find((p) => p.slug === slug);
}
