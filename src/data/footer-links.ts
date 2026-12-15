export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkColumn {
  title: string;
  links: FooterLinkItem[];
}

export const footerNavColumns: FooterLinkColumn[] = [
  {
    title: 'Products',
    links: [
      { label: 'Online Store', href: '/launch-the-store' },
      { label: 'Storefront Builder', href: '/features' },
      { label: 'Caartzee Snap', href: '/caartzee-snap' },
      { label: 'Inventory Management', href: '/inventory' },
      { label: 'Order Management', href: '/features' },
      { label: 'Analytics', href: '/analytics' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact Us', href: '/contact-us' },
      { label: 'Careers', href: '/career' },
      { label: 'Partner With Us', href: '/developers/explore' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Help Center', href: '/support' },
      { label: 'Documentation', href: '/documentation' },
      { label: 'Blog', href: '/blog' },
      { label: 'Developer Resources', href: '/developers' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms-conditions' },
      { label: 'Cancellation Policy', href: '/cancellation-policy' },
      { label: 'Refund Policy', href: '/refund-policy' },
    ],
  },
];

export interface FooterSocialLink {
  label: string;
  href: string;
  icon: string;
}

export const footerSocialLinks: FooterSocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/natalNineITSolutions/', icon: 'github' },
  { label: 'Instagram', href: 'https://www.instagram.com/caartzee/', icon: '/images/icons/instagram-dark.svg' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/caartzee', icon: '/images/icons/linkedin-dark.svg' },
  { label: 'YouTube', href: 'https://www.youtube.com/@CaartzeeRetail', icon: '/images/icons/youtube-dark.svg' },
];
