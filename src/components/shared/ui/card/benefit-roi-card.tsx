'use client';

import benefitRoiImg from '@/public/images/growth.png';
import benefitRoiImg2 from '@/public/images/caartzee-ui/sales-reports.png';
import CounterNumberOnScroll from '@/components/animation/counter-number-on-scroll';
import { ArrowUpIcon } from '@/components/shared/icon';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import type { HTMLAttributes } from 'react';

export type BenefitRoiCardProps = HTMLAttributes<HTMLDivElement>;

export const BenefitRoiCard = ({ className, ...props }: BenefitRoiCardProps) => {
  return (
    <div
      className={cn(
        'relative flex h-[350px] flex-col items-center justify-between gap-3 overflow-hidden rounded-[20px] bg-white p-4 md:h-[550px] md:p-5',
        className
      )}
      {...props}
    >
      <div className="flex w-full flex-1 flex-col gap-2 overflow-hidden">
        <div className="relative flex-1 w-full overflow-hidden rounded-xl">
          <Image
            src={benefitRoiImg}
            alt="average-roi"
            fill
            className="object-contain object-center"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        </div>
        <div className="relative flex-1 w-full overflow-hidden rounded-xl hidden md:block">
          <Image
            src={benefitRoiImg2}
            alt="sales-analytics"
            fill
            className="object-contain object-center"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        </div>
      </div>

      <div className="bg-neutral-50 border border-secondary/10 relative z-10 w-full space-y-6 rounded-2xl p-6">
        <h3 className="text-heading-5 text-secondary">
          <CounterNumberOnScroll
            value={9.2}
            format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
          />
          <span>% Average ROI</span>
        </h3>

        <div className="flex items-center justify-between">
          <span className="font-inter-tight text-tagline-3 text-secondary font-normal">
            <span>+</span>
            <CounterNumberOnScroll value={224} />
          </span>

          <span className="bg-primary-500 flex h-[37px] w-7 items-center justify-center rounded-[24px] px-2 py-2.5">
            <ArrowUpIcon className="h-[18px] w-4 fill-white" />
          </span>

          <span className="font-inter-tight text-tagline-3 text-secondary font-normal">
            <CounterNumberOnScroll value={88} />
            <span>%</span>
          </span>
        </div>
      </div>
    </div>
  );
};
