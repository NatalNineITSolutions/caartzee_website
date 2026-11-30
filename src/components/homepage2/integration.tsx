import { LogoOrbit, OrbitHub, OrbitItem, OrbitRing } from '@/components/animation/logo-orbit';
import RevealAnimation from '@/components/animation/reveal-animation';
import { TextReveal } from '@/components/animation/text-reveal';
import { BadgePrimary } from '@/components/shared/ui/badge';
import { ButtonWhite } from '@/components/shared/ui/button';
import { integrationOrbitLogos } from '@/data/integration-orbit-logos';
import Link from 'next/link';

const Integration = () => {
  return (
    <section className="relative pt-20 md:pt-25 lg:pt-39">
      <div className="main-container relative overflow-hidden pb-56 md:pb-72 lg:pb-80">
        <div className="relative z-30 space-y-8 lg:space-y-12">
          <div className="space-y-5 text-center">
            <RevealAnimation delay={0.1}>
              <BadgePrimary>Better together</BadgePrimary>
            </RevealAnimation>

            <div className="space-y-3">
              <TextReveal delay={0.2}>
                <h2 className="mx-auto max-w-[650px]">Your entire commerce ecosystem — connected.</h2>
              </TextReveal>
              <TextReveal delay={0.3}>
                <p className="text-background-14/60 mx-auto max-w-[592px]">
                  Connect your favorite business tools, payment providers and communication channels to create a seamless commerce experience. Supported integrations include Razorpay, PayPal, Instamojo and WhatsApp Business through Caartzee Snap.
                </p>
              </TextReveal>
            </div>
          </div>

          <RevealAnimation delay={0.4} className="flex items-center justify-center pt-2 md:pt-4">
            <Link href="/integrations">
              <ButtonWhite className="shadow-lg hover:shadow-xl transition-shadow">Explore Integrations</ButtonWhite>
            </Link>
          </RevealAnimation>
        </div>

        <RevealAnimation
          asChild={false}
          delay={0.5}
          className="absolute top-[-10%] left-1/2 -translate-x-1/2 md:top-[-45%] lg:top-[-65%] xl:top-[-78%]"
        >
          <LogoOrbit speed={0.3}>
            <OrbitRing>
              <OrbitHub>
                {integrationOrbitLogos.map((logo, index) => (
                  <OrbitItem key={`${logo.alt}-${index}`} src={logo.src} alt={logo.alt} />
                ))}
              </OrbitHub>
            </OrbitRing>
          </LogoOrbit>
        </RevealAnimation>

        <div className="pointer-events-none absolute top-0 left-0 z-20 h-[100px] w-full bg-[linear-gradient(to_bottom,#f2f5fa,transparent)]" />
      </div>
    </section>
  );
};

export default Integration;
