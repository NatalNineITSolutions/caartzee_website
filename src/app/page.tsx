import { Metadata } from 'next';
import AboutUs from '@/components/homepage2/about-us';
import Benefits from '@/components/homepage2/benefits';
import CoreFeatures from '@/components/homepage2/core-features';
import FAQ from '@/components/homepage2/faq';
import Features from '@/components/homepage2/features';
import Hero from '@/components/homepage2/hero';
import Integration from '@/components/homepage2/integration';
import Pricing from '@/components/homepage2/pricing';
import Process from '@/components/homepage2/process';
import Testimonial from '@/components/homepage2/testimonial';
import CTA from '@/components/shared/cta-nexsas';
import { defaultMetadata } from '@/utils/generateMetaData';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Caartzee',
};

const Page = () => {
  return (
    <>
      <Hero />
      <AboutUs />
      <Features />
      <Process />
      <CoreFeatures />
      <Benefits />
      <Pricing />
      <Integration />
      <Testimonial />
      <FAQ />
      <CTA />
    </>
  );
};

export default Page;

/*
--- Previous Home Page (commented out) ---
import About from '@/components/home/About';
import Features from '@/components/home/Features';
import Hero from '@/components/home/Hero';

import Integration from '@/components/home/Integration';
import Integ from '@/components/home/Integ';
import Pricing from '@/components/home/Pricing';
import VaultShieldHero from '@/components/home/VaultShieldHero';
import Reviews from '@/components/home/Reviews';
import Work from '@/components/home/Work';
import VideoModal from '@/components/shared/VideoModal';
import { ModalProvider } from '@/context/ModalContext';
import { defaultMetadata } from '@/utils/generateMetaData';
import { Metadata } from 'next';
import Feature from '@/components/home/Feature';
import FeaturesV2 from '@/components/home/FeaturesV2';
import Brands from '@/components/home/Brands';
import BlogShowcase from '@/components/blog/BlogShowcase';
import CTA from '@/components/shared/cta/CTA';
import FearlessSection from '@/components/home/FearlessSection';
import AIChatSection from '@/components/home/AIChatSection';
import GlobalGrowthSection from '@/components/home/GlobalGrowthSection';

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Caartzee',
};

const page = () => {
  return (
    <ModalProvider>
      <main className="bg-white dark:bg-background-8">
        <Hero />
        <Brands />
        <About />
        <AIChatSection />
        <FearlessSection />
        <Work />
        <GlobalGrowthSection />
        <Feature />
        <FeaturesV2 />
        <Pricing />
        <VaultShieldHero />
        <Integration />
        <Reviews />
        <CTA
          ctaHeading="Ready to scale your commerce empire?"
          description="Join thousands of thriving brands using the Caartzee ecosystem to automate sales, branding, and operations. Start your journey today."
          ctaBtnText="Get Started for Free"
          btnClass="btn-primary"
        />
        <VideoModal />
      </main>
    </ModalProvider>
  );
};
export default page;
*/
