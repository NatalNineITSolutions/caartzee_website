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
      { label: 'Partner With Us', href: '/why-choose-us' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Help Center', href: '/support' },
      { label: 'Documentation', href: '/documentation' },
      { label: 'Blog', href: '/blog' },
      { label: 'Developer Resources', href: '/tutorial' },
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
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61551430929394#', icon: '/images/icons/facebook-dark.svg' },
  { label: 'Instagram', href: 'https://www.instagram.com/caartzee', icon: '/images/icons/instagram-dark.svg' },
  { label: 'Youtube', href: 'https://youtube.com/@natalnine', icon: '/images/icons/youtube-dark.svg' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/natal-nine-it-solution/', icon: '/images/icons/linkedin-dark.svg' },
];
