import smartConditionsImg from '@/public/images/caartzee-ui/products-catalog.png';
import multiStepAutomationImg from '@/public/images/caartzee-ui/product-categories.png';
import realTimeTriggersImg from '@/public/images/caartzee-ui/sales-reports.png';
import storefrontThemesImg from '@/public/images/caartzee-ui/themes-dashboard-preview.png';
import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import { BadgePrimary } from '@/components/shared/ui/badge';
import { ButtonWhite } from '@/components/shared/ui/button';
import Image from 'next/image';
import Link from 'next/link';

const Features = () => {
  return (
    <section className="pt-20 md:pt-25 lg:pt-39">
      <div className="main-container">
        <div className="space-y-18">
          <div className="space-y-8 text-center">
            <div className="space-y-5">
              <RevealAnimation delay={0.1}>
                <BadgePrimary>Designed for growth</BadgePrimary>
              </RevealAnimation>

              <div className="space-y-3">
                <TextReveal delay={0.2}>
                  <h2>Powerful commerce. Made simple.</h2>
                </TextReveal>
                <TextReveal delay={0.3}>
                  <p className="text-background-14/60 mx-auto max-w-[550px]">
                    Everything works together, so you can spend less time managing technology and more time growing your business.
                  </p>
                </TextReveal>
              </div>
            </div>

            <RevealAnimation delay={0.4}>
              <Link href="/business-tools">
                <ButtonWhite
                  className="mx-auto w-[80%]! md:w-fit!"
                  textClassName="text-center text-nowrap max-sm:flex-1 max-sm:pr-8!"
                >
                  Discover Our Tools
                </ButtonWhite>
              </Link>
            </RevealAnimation>
          </div>

          <div className="grid grid-cols-12 items-center justify-center gap-y-5 md:gap-4">
            <RevealAnimation delay={0.5} className="col-span-12 md:col-span-6">
              <div className="flex h-[400px] flex-col items-start justify-between rounded-[20px] bg-white p-6 lg:h-[510px]">
                <div className="space-y-1">
                  <h3 className="text-heading-5">Beautiful storefronts</h3>
                  <p>Deliver a seamless shopping experience across desktop and mobile devices.</p>
                </div>

                <figure className="mx-auto w-full overflow-hidden rounded-xl">
                  <Image
                    src={storefrontThemesImg}
                    alt="beautiful-storefronts"
                    className="h-auto w-full object-contain rounded-xl"
                  />
                </figure>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.6} className="col-span-12 md:col-span-6">
              <div className="flex h-[350px] flex-col items-start justify-between rounded-[20px] bg-white p-6 lg:h-[510px]">
                <div className="space-y-1">
                  <h3 className="text-heading-5">Your business at a glance</h3>
                  <p>Track revenue, orders, customers and store performance in one dashboard.</p>
                </div>

                <figure className="w-full">
                  <Image
                    src={realTimeTriggersImg}
                    alt="your-business-at-a-glance"
                    className="h-auto w-full"
                  />
                </figure>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.7} className="col-span-12 md:col-span-6">
              <div className="flex h-[350px] flex-col items-start justify-between rounded-[20px] bg-white p-6 lg:h-[510px]">
                <div className="space-y-1">
                  <h3 className="text-heading-5">Effortless product management</h3>
                  <p>Manage your entire product catalogue, pricing, variants and inventory.</p>
                </div>

                <figure className="w-full">
                  <Image
                    src={smartConditionsImg}
                    alt="effortless-product-management"
                    className="h-auto w-full"
                  />
                </figure>
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.8} className="col-span-12 md:col-span-6">
              <div className="flex h-[350px] flex-col items-start justify-between rounded-[20px] bg-white p-6 lg:h-[510px]">
                <div className="space-y-1">
                  <h3 className="text-heading-5">Turn conversations into sales</h3>
                  <p>Connect with customers through WhatsApp using Caartzee Snap, automate conversations and simplify the buying journey.</p>
                </div>

                <figure className="w-full">
                  <Image
                    src={multiStepAutomationImg}
                    alt="turn-conversations-into-sales"
                    className="h-auto w-full"
                  />
                </figure>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
