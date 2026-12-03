import aboutImgPrimary from '@/public/images/caartzee-ui/dashboard-main.png';
import aboutImgSecondary from '@/public/images/caartzee-ui/orders-management.png';
import CounterNumberOnScroll from '@/components/animation/counter-number-on-scroll';
import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import { StarIcon } from '@/components/shared/icon';
import { BadgePrimary } from '@/components/shared/ui/badge';
import { ButtonWhite } from '@/components/shared/ui/button';
import Image from 'next/image';
import Link from 'next/link';

const AboutUs = () => {
  return (
    <section id="about-caartzee" className="pt-20 md:pt-25 lg:pt-39">
      <div className="main-container">
        <div className="grid grid-cols-12 items-center justify-center gap-y-8 lg:gap-x-8 xl:gap-x-14">
          <RevealAnimation
            delay={0.1}
            direction="left"
            offset={100}
            className="col-span-12 lg:col-span-5"
          >
            <figure className="h-[420px] w-full overflow-hidden rounded-[20px] shadow-lg border border-black/5 bg-white lg:h-[500px]">
              <Image src={aboutImgPrimary} alt="about-us-img" className="size-full object-contain p-2" />
            </figure>
          </RevealAnimation>

          <div className="col-span-12 lg:col-span-7">
            <div className="flex w-full flex-col gap-y-8 xl:gap-y-10">
              <RevealAnimation delay={0.2}>
                <div className="flex flex-col gap-y-6">
                  <div className="w-full space-y-4">
                    <BadgePrimary>Built for ambitious businesses</BadgePrimary>
                    <TextReveal delay={0.3}>
                      <h2>Your business. Your brand. Your possibilities.</h2>
                    </TextReveal>
                  </div>

                  <div className="w-full space-y-5">
                    <TextReveal delay={0.4}>
                      <p className="text-base leading-relaxed text-background-14/80">
                        We&apos;re building the commerce infrastructure that empowers entrepreneurs and businesses to turn their ideas into successful online brands.
                      </p>
                    </TextReveal>
                    <TextReveal delay={0.45}>
                      <p className="text-base leading-relaxed text-background-14/80">
                        From your first product to your next thousand orders, Caartzee gives you the tools to grow with confidence.
                      </p>
                    </TextReveal>
                  </div>
                </div>
              </RevealAnimation>

              <RevealAnimation delay={0.3}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    'All-in-one commerce platform',
                    'No-code storefront builder',
                    'Seamless payment integrations',
                    'Centralized business management',
                  ].map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-center gap-2.5 rounded-xl border border-secondary/10 bg-white/70 px-4 py-3 shadow-xs backdrop-blur-sm"
                    >
                      <span className="flex size-2 rounded-full bg-primary-500" />
                      <span className="text-sm font-medium text-secondary">{highlight}</span>
                    </div>
                  ))}
                </div>
              </RevealAnimation>

              <RevealAnimation delay={0.4}>
                <div className="flex flex-col sm:flex-row items-center gap-5 pt-2">
                  <Link href="/about" className="w-full sm:w-auto">
                    <ButtonWhite
                      className="w-full! sm:w-fit!"
                      textClassName="text-center text-nowrap max-sm:flex-1 max-sm:pr-8!"
                    >
                      Discover Caartzee
                    </ButtonWhite>
                  </Link>

                  <figure className="h-[220px] w-full overflow-hidden rounded-[20px] shadow-md border border-black/5 bg-white sm:w-1/2">
                    <Image
                      src={aboutImgSecondary}
                      alt="about-us-img"
                      className="size-full object-contain p-2"
                    />
                  </figure>
                </div>
              </RevealAnimation>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
