import autoRemindersImg from '@/public/images/caartzee-ui/orders-dashboard-ui.png';
import scaleWithoutComplexityImg from '@/public/images/caartzee-ui/advanced-product-dashboard.png';
import multiStepAutomationImg from '@/public/images/caartzee-ui/dashboard-main.png';
import timezoneImg from '@/public/images/caartzee-ui/advanced-analytics-dashboard.png';
import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import { GradientCircleIcon } from '@/components/shared/icon';
import { BadgePrimary } from '@/components/shared/ui/badge';
import { ButtonWhite } from '@/components/shared/ui/button';
import Image from 'next/image';
import Link from 'next/link';

const CoreFeatures = () => {
  return (
    <section className="pt-20 md:pt-25 lg:pt-39">
      <div className="main-container">
        <div className="space-y-10 lg:space-y-18">
          <div className="space-y-8">
            <div className="space-y-5 text-center">
              <RevealAnimation delay={0.1}>
                <BadgePrimary>Powerful by design</BadgePrimary>
              </RevealAnimation>

              <div className="space-y-3">
                <TextReveal delay={0.2}>
                  <h2>Everything you need to run your business</h2>
                </TextReveal>
                <TextReveal delay={0.3}>
                  <p className="text-background-14/60 mx-auto max-w-[550px]">
                    Stop switching between multiple tools. Manage your entire commerce journey from one intelligent platform.
                  </p>
                </TextReveal>
              </div>

              <RevealAnimation delay={0.4}>
                <ul className="flex items-center justify-center gap-x-6">
                  <li className="flex items-center justify-center gap-x-1">
                    <GradientCircleIcon />
                    <span className="text-tagline-2 text-secondary font-inter-tight font-normal italic">
                      No code.
                    </span>
                  </li>
                  <li className="flex items-center justify-center gap-x-1">
                    <GradientCircleIcon />
                    <span className="text-tagline-2 text-secondary font-inter-tight font-normal italic">
                      No complexity.
                    </span>
                  </li>
                  <li className="flex items-center justify-center gap-x-1">
                    <GradientCircleIcon />
                    <span className="text-tagline-2 text-secondary font-inter-tight font-normal italic">
                      Just commerce.
                    </span>
                  </li>
                </ul>
              </RevealAnimation>
            </div>

            <RevealAnimation delay={0.5} className="flex items-center justify-center">
              <Link href="/features">
                <ButtonWhite
                  className="mx-auto w-[80%]! md:w-fit!"
                  textClassName="text-center text-nowrap max-sm:flex-1 max-sm:pr-8!"
                >
                  Explore All Features
                </ButtonWhite>
              </Link>
            </RevealAnimation>
          </div>

          <div className="grid grid-cols-12 items-center justify-center gap-y-5 md:gap-4">
            <RevealAnimation delay={0.1} className="col-span-12 md:col-span-6 lg:col-span-5">
              <div className="h-[425px] space-y-5 rounded-[20px] bg-white p-5 md:space-y-8 lg:p-8 xl:h-[510px]">
                <figure className="h-[303px] w-full max-[376px]:h-[274px] md:h-[257px] lg:h-[272px] xl:h-[352px] overflow-hidden rounded-xl">
                  <Image
                    src={multiStepAutomationImg}
                    alt="storefront-builder"
                    className="size-full object-contain"
                  />
                </figure>

                <div className="space-y-1">
                  <h3 className="text-heading-5">Storefront Builder</h3>
                  <p className="text-background-14/60 line-clamp-2">
                    Create a beautiful, responsive online store that reflects your brand. Customize layouts, themes and content without writing code.
                  </p>
                </div>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.2} className="col-span-12 md:col-span-6 lg:col-span-7">
              <div className="h-[425px] rounded-[20px] bg-white p-5 max-xl:space-y-8 lg:p-8 xl:h-[510px]">
                <figure className="h-[265px] w-full max-[376px]:h-[240px] lg:h-[275px] xl:h-[382px] overflow-hidden rounded-xl">
                  <Image
                    src={scaleWithoutComplexityImg}
                    alt="product-and-inventory-management"
                    className="size-full object-contain"
                  />
                </figure>

                <div className="space-y-1">
                  <h3 className="text-heading-5">Product & Inventory Management</h3>
                  <p className="text-background-14/60">
                    Organize products, manage variants, track stock levels and keep your inventory under control.
                  </p>
                </div>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.3} className="col-span-12 md:col-span-6 lg:col-span-7">
              <div className="lp:space-y-4 h-[425px] rounded-[20px] bg-white p-5 lg:p-8 xl:h-[510px]">
                <figure className="h-[325px] w-full lg:h-[288px] xl:h-[372px] overflow-hidden rounded-xl">
                  <Image
                    src={timezoneImg}
                    alt="intelligent-analytics"
                    className="size-full object-contain"
                  />
                </figure>

                <div className="space-y-1">
                  <h3 className="text-heading-5">Intelligent Analytics</h3>
                  <p className="text-background-14/60 line-clamp-2">
                    Understand your customers, monitor sales performance and make better business decisions with actionable insights.
                  </p>
                </div>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.4} className="col-span-12 md:col-span-6 lg:col-span-5">
              <div className="space-y-5 lp:space-y-8 h-[425px] rounded-[20px] bg-white p-5 lg:p-8 xl:h-[510px]">
                <figure className="h-[270px] w-full lg:h-[253px] xl:h-[352px] overflow-hidden rounded-xl">
                  <Image
                    src={autoRemindersImg}
                    alt="order-management"
                    className="size-full object-contain"
                  />
                </figure>

                <div className="space-y-1">
                  <h3 className="text-heading-5">Order Management</h3>
                  <p className="text-background-14/60 line-clamp-2">
                    Manage customer orders, payments and fulfillment from a single, easy-to-use dashboard.
                  </p>
                </div>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreFeatures;
