import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import {
  Accordion,
  AccordionAction,
  AccordionContent,
  AccordionIcon,
  AccordionItem,
  AccordionTitle,
} from '@/components/shared/ui/accordion';
import { BadgePrimary } from '@/components/shared/ui/badge';
import { ButtonWhite } from '@/components/shared/ui/button';
import Link from 'next/link';

const faqItems = [
  {
    value: 'what-is-caartzee',
    question: 'What is Caartzee?',
    answer:
      'Caartzee is an all-in-one e-commerce platform that helps businesses create online stores, manage products, accept payments and sell online.',
  },
  {
    value: 'coding-knowledge',
    question: 'Do I need coding knowledge?',
    answer:
      'No. Caartzee is designed to help you create and manage your online store without coding knowledge.',
  },
  {
    value: 'connect-own-domain',
    question: 'Can I connect my own domain?',
    answer:
      'Yes. You can connect your own custom domain to establish a professional online presence.',
  },
  {
    value: 'payment-gateways-supported',
    question: 'Which payment gateways does Caartzee support?',
    answer:
      'Caartzee supports integrations with Razorpay, PayPal and Instamojo, subject to merchant eligibility and provider requirements.',
  },
  {
    value: 'sell-through-whatsapp',
    question: 'Can I sell through WhatsApp?',
    answer:
      'Yes. With Caartzee Snap, businesses can connect WhatsApp Business, automate customer conversations and enable WhatsApp commerce experiences.',
  },
  {
    value: 'suitable-for-small-businesses',
    question: 'Is Caartzee suitable for small businesses?',
    answer:
      'Absolutely. Caartzee is designed for entrepreneurs, small businesses, retailers and growing brands.',
  },
  {
    value: 'customize-online-store',
    question: 'Can I customize my online store?',
    answer:
      'Yes. You can customize your storefront using available themes, layouts and design settings.',
  },
];

const FAQ = () => {
  return (
    <section className="pt-20 md:pt-25 lg:pt-39">
      <div className="main-container">
        <div className="flex flex-col items-start justify-center gap-y-6 overflow-hidden lg:flex-row lg:gap-x-18 lg:gap-y-0">
          <RevealAnimation delay={0.1} direction="left" offset={100} className="w-full lg:w-1/2">
            <div className="space-y-14 text-center lg:text-left">
              <div className="space-y-5">
                <RevealAnimation delay={0.1}>
                  <BadgePrimary>Frequently Asked Questions</BadgePrimary>
                </RevealAnimation>

                <div className="space-y-3">
                  <TextReveal delay={0.2}>
                    <h2>Frequently asked questions</h2>
                  </TextReveal>
                  <TextReveal delay={0.3}>
                    <p className="text-background-14/60 mx-auto max-w-[450px] lg:mx-0">
                      We&apos;ve gathered the most commonly asked questions to help you understand
                      our services, workflow, pricing, and support.
                    </p>
                  </TextReveal>
                </div>
              </div>

              <Link href="/contact" className="flex justify-center lg:justify-start">
                <ButtonWhite
                  className="mx-auto w-[80%]! md:mx-0 md:w-fit!"
                  textClassName="text-center max-sm:flex-1 max-sm:px-0! max-sm:pr-8!"
                >
                  Contact Us
                </ButtonWhite>
              </Link>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.2} direction="right" offset={100} className="w-full lg:w-1/2">
            <Accordion defaultOpen={faqItems[0].value} className="space-y-4" aria-label="FAQ">
              {faqItems.map((item) => (
                <AccordionItem
                  key={item.value}
                  value={item.value}
                  className="group rounded-[20px] bg-white px-4 md:px-6"
                >
                  <AccordionAction
                    showIcon={false}
                    className="flex w-full cursor-pointer items-center justify-between gap-x-4 pt-6 transition-all duration-400 ease-in-out group-data-[state=closed]:pb-6 group-data-[state=open]:pb-4 md:pt-8 md:group-data-[state=closed]:pb-8"
                  >
                    <AccordionTitle>{item.question}</AccordionTitle>
                    <AccordionIcon className="shrink-0" />
                  </AccordionAction>
                  <AccordionContent contentClassName="text-tagline-3 sm:text-tagline-2 font-inter-tight cursor-text pb-8 text-left">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
