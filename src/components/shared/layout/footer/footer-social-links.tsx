import { footerSocialLinks } from '@/data/footer-links';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';

export const FooterSocialLinks = () => {
  return (
    <div className="flex items-center gap-3">
      {footerSocialLinks.map((item, index) => (
        <Fragment key={item.label}>
          {index > 0 ? <div className="bg-stroke-3 h-6 w-px" /> : null}
          <Link
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            <span className="sr-only">{item.label}</span>
            {item.icon === 'github' ? (
              <svg className="size-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-2.02c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.98 10.98 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            ) : (
              <Image src={item.icon} alt={item.label} width={24} height={24} className="size-6" />
            )}
          </Link>
        </Fragment>
      ))}
    </div>
  );
};
