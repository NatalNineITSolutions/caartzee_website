import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import { BadgePrimary } from '@/components/shared/ui/badge';
import { ButtonWhite } from '@/components/shared/ui/button';
import { BenefitCard, BenefitImageCard, BenefitRoiCard } from '@/components/shared/ui/card';
import Link from 'next/link';

const benefitCards = [
  { title: 'Sell under your own brand', iconClass: 'ns-shape-1' },
  { title: 'Manage everything centrally', iconClass: 'ns-shape-2' },
  { title: 'Accept payments seamlessly', iconClass: 'ns-shape-3' },
  { title: 'Reach more customers', iconClass: 'ns-shape-4' },
  { title: 'Make smarter decisions', iconClass: 'ns-shape-5' },
];

const Benefits = () => {
  return (
    <section className="pt-20 md:pt-25 lg:pt-39">
      <div className="main-container">
        <div className="space-y-10 lg:space-y-18">
          <div className="space-y-8 text-center">
            <div className="space-y-5">
              <RevealAnimation delay={0.1}>
                <BadgePrimary>Built to scale</BadgePrimary>
              </RevealAnimation>

              <div className="space-y-3">
                <TextReveal delay={0.2}>
                  <h2>More possibilities. Less complexity.</h2>
                </TextReveal>
                <TextReveal delay={0.3}>
                  <p className="text-background-14/60 mx-auto max-w-[550px]">
                    Focus on what matters most — building your brand and growing your business.
                  </p>
                </TextReveal>
              </div>
            </div>

            <RevealAnimation delay={0.4} className="flex items-center justify-center">
              <Link href="https://app.caartzee.com/signup" target="_blank" rel="noopener noreferrer">
                <ButtonWhite
                  className="mx-auto w-[80%]! md:w-fit!"
                  textClassName="text-center text-nowrap max-sm:flex-1 max-sm:pr-8!"
                >
                  Grow at your own pace
                </ButtonWhite>
              </Link>
            </RevealAnimation>
          </div>

          <div className="grid grid-cols-12 items-center justify-center gap-y-5 md:gap-4">
            <RevealAnimation delay={0.1} className="col-span-12 md:col-span-6 lg:col-span-3">
              <BenefitCard title={benefitCards[0].title} iconClass={benefitCards[0].iconClass} />
            </RevealAnimation>

            <RevealAnimation delay={0.2} className="col-span-12 md:col-span-6 lg:col-span-3">
              <BenefitCard title={benefitCards[1].title} iconClass={benefitCards[1].iconClass} />
            </RevealAnimation>

            <RevealAnimation delay={0.3} className="col-span-12 md:col-span-6 lg:col-span-3">
              <BenefitCard title={benefitCards[2].title} iconClass={benefitCards[2].iconClass} />
            </RevealAnimation>

            <RevealAnimation
              delay={0.4}
              className="col-span-12 row-span-2 md:col-span-6 lg:col-span-3"
            >
              <BenefitRoiCard />
            </RevealAnimation>

            <RevealAnimation delay={0.4} className="col-span-12 md:col-span-6 lg:col-span-3">
              <BenefitCard title={benefitCards[3].title} iconClass={benefitCards[3].iconClass} />
            </RevealAnimation>

            <RevealAnimation delay={0.5} className="col-span-12 md:col-span-6 lg:col-span-3">
              <BenefitImageCard />
            </RevealAnimation>

            <RevealAnimation delay={0.6} className="col-span-12 md:col-span-6 lg:col-span-3">
              <BenefitCard title={benefitCards[4].title} iconClass={benefitCards[4].iconClass} />
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
