import processCardOneImg from '@/public/images/caartzee-ui/unified-commerce-hub.png';
import processCardOneOverlay from '@/public/images/ns-img-12.svg';
import processCardTwoOverlay from '@/public/images/ns-img-13.png';
import processCardThreeOverlay from '@/public/images/ns-img-14.svg';
import processCardFourOverlay from '@/public/images/ns-img-15.svg';
import processCardFourImg from '@/public/images/caartzee-ui/users-management.png';
import processCardThreeImg from '@/public/images/caartzee-ui/payment-settings-dashboard.png';
import processCardTwoImg from '@/public/images/caartzee-ui/themes-dashboard-preview.png';
import {
  CardRevealWithProcess,
  CardsWrapper,
  ProcessCard,
  ProcessContent,
  ProcessImg,
  ProcessImgWrapper,
  ProcessStep,
  ProcessTimeline,
} from '@/components/animation/card-reveal-with-process';
import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import { BadgePrimary } from '@/components/shared/ui/badge';
import { ButtonWhite } from '@/components/shared/ui/button';
import { StaticImageData } from 'next/image';
import Link from 'next/link';

type ProcessCardData = {
  image: StaticImageData | string;
  imageAlt: string;
  overlay?: StaticImageData | string | null;
  overlayAlt?: string;
  title: string;
  description: string;
  details: { title: string; description: string }[];
};

const processCards: ProcessCardData[] = [
  {
    image: processCardOneImg,
    imageAlt: 'process-card-1',
    overlay: processCardOneOverlay,
    overlayAlt: 'process-card-1-img',
    title: 'Create your account',
    description:
      'Sign up and set up your business profile in a few simple steps.',
    details: [
      {
        title: 'Quick Onboarding',
        description: 'Get started instantly with essential business profile details.',
      },
      {
        title: 'Central Control',
        description: 'Secure, unified access to all your commerce capabilities.',
      },
    ],
  },
  {
    image: processCardTwoImg,
    imageAlt: 'process-card-2',
    overlay: null,
    overlayAlt: 'process-card-2-img',
    title: 'Design your storefront',
    description:
      'Choose a theme and customize your store to match your unique brand identity.',
    details: [
      {
        title: 'Modern Themes',
        description: 'High-converting responsive layouts tailored for every industry.',
      },
      {
        title: 'No-Code Customizer',
        description: 'Customize colors, typography, banners and sections with ease.',
      },
    ],
  },
  {
    image: processCardThreeImg,
    imageAlt: 'process-card-3',
    overlay: processCardThreeOverlay,
    overlayAlt: 'process-card-3-img',
    title: 'Connect your business',
    description:
      'Add products, configure payments and set up your shipping preferences seamlessly.',
    details: [
      {
        title: 'Payment Gateways',
        description: 'Enable Razorpay, PayPal, Instamojo and instant checkout methods.',
      },
      {
        title: 'Catalogue & Logistics',
        description: 'Manage pricing, variants, inventory and delivery rules.',
      },
    ],
  },
  {
    image: processCardFourImg,
    imageAlt: 'process-card-4',
    overlay: processCardFourOverlay,
    overlayAlt: 'process-card-4-img',
    title: 'Launch and start selling',
    description:
      'Publish your store, reach customers and grow your business with confidence.',
    details: [
      {
        title: 'Multi-Channel Reach',
        description: 'Sell via web storefront and WhatsApp commerce using Caartzee Snap.',
      },
      {
        title: 'Scalable Growth',
        description: 'Automate order processing and customer updates effortlessly.',
      },
    ],
  },
];

const Process = () => {
  return (
    <section className="pt-20 md:pt-25 lg:pt-39">
      <div className="main-container">
        <div className="space-y-10 lg:space-y-18">
          <div className="flex w-auto flex-col items-center justify-center gap-x-18 md:mx-auto md:w-[500px] lg:w-auto lg:flex-row">
            <div className="space-y-5 text-center lg:w-1/2 lg:text-left">
              <RevealAnimation delay={0.1}>
                <BadgePrimary>Getting started is simple</BadgePrimary>
              </RevealAnimation>
              <TextReveal delay={0.2}>
                <h2>From idea to online store — in 4 simple steps</h2>
              </TextReveal>
            </div>
            <div className="space-y-8 text-center lg:w-1/2 lg:text-left">
              <TextReveal delay={0.3}>
                <p>
                  Start your commerce journey without complicated setups or technical barriers.
                </p>
              </TextReveal>
              <RevealAnimation delay={0.4} className="inline-block w-full md:w-auto">
                <Link href="https://app.caartzee.com/signup" target="_blank" rel="noopener noreferrer">
                  <ButtonWhite className="mx-auto w-[80%]! md:w-fit!">Launch Your Store</ButtonWhite>
                </Link>
              </RevealAnimation>
            </div>
          </div>

          <RevealAnimation delay={0.5}>
            <CardRevealWithProcess cardCount={processCards.length}>
              <ProcessTimeline className="flex w-full flex-row items-center justify-center md:hidden">
                {processCards.map((card, index) => (
                  <ProcessStep
                    key={card.title}
                    index={index}
                    label={String(index + 1).padStart(2, '0')}
                  />
                ))}
              </ProcessTimeline>

              <CardsWrapper>
                {processCards.map((card, index) => (
                  <ProcessCard key={card.title} index={index}>
                    <ProcessImgWrapper>
                      <ProcessImg
                        index={index}
                        image={card.image}
                        imageAlt={card.imageAlt}
                        overlay={card.overlay}
                        overlayAlt={card.overlayAlt}
                      />
                    </ProcessImgWrapper>
                    <ProcessContent
                      index={index}
                      title={card.title}
                      description={card.description}
                      details={card.details}
                    />
                  </ProcessCard>
                ))}
              </CardsWrapper>

              <ProcessTimeline className="hidden w-[5%] flex-col items-center justify-center md:flex">
                {processCards.map((card, index) => (
                  <ProcessStep
                    key={card.title}
                    index={index}
                    label={String(index + 1).padStart(2, '0')}
                  />
                ))}
              </ProcessTimeline>
            </CardRevealWithProcess>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default Process;
