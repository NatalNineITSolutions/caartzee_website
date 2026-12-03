import benefitImage from '@/public/images/caartzee-ui/site-identity-dashboard.png';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import type { HTMLAttributes } from 'react';

export type BenefitImageCardProps = HTMLAttributes<HTMLDivElement>;

export const BenefitImageCard = ({ className, ...props }: BenefitImageCardProps) => {
  return (
    <div
      className={cn('relative h-[273px] overflow-hidden rounded-[20px] bg-white', className)}
      {...props}
    >
      <Image
        src={benefitImage}
        alt="benefits"
        fill
        className="object-contain object-center p-2"
        sizes="(max-width: 768px) 100vw, 25vw"
      />
    </div>
  );
};
