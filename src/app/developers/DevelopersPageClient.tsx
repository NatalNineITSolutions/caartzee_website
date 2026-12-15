'use client';

import dynamic from 'next/dynamic';
import './developers-sections.css';

import '@/sections/header/style.css';
import '@/sections/one-stop-platform-for/style.css';
import '@/sections/agent-native-observability/style.css';
import '@/sections/troubleshooting-workflow/style.css';
import '@/sections/troubleshooting-workflow/graphic.css';
import '@/sections/signoz-cloud-plans/style.css';
import '@/sections/telemetry-stabilization/style.css';
import '@/sections/pricing-that-stays/style.css';
import '@/sections/customer-testimonials/style.css';
import '@/sections/frequently-asked-questions/style.css';
import '@/sections/footer-resources/style.css';
import '@/sections/ask-ai-about-signoz/style.css';

const Header = dynamic(() => import('@/sections/header/App.jsx'), { ssr: false });
const OneStopPlatformFor = dynamic(() => import('@/sections/one-stop-platform-for/App.jsx'), { ssr: false });
const AgentNativeObservability = dynamic(() => import('@/sections/agent-native-observability/App.jsx'), { ssr: false });
const TroubleshootingWorkflow = dynamic(() => import('@/sections/troubleshooting-workflow/App.jsx'), { ssr: false });
const SignozCloudPlans = dynamic(() => import('@/sections/signoz-cloud-plans/App.jsx'), { ssr: false });
const TelemetryStabilization = dynamic(() => import('@/sections/telemetry-stabilization/App.jsx'), { ssr: false });
const PricingThatStays = dynamic(() => import('@/sections/pricing-that-stays/App.jsx'), { ssr: false });
const CustomerTestimonials = dynamic(() => import('@/sections/customer-testimonials/App.jsx'), { ssr: false });
const FrequentlyAskedQuestions = dynamic(() => import('@/sections/frequently-asked-questions/App.jsx'), { ssr: false });
const FooterResources = dynamic(() => import('@/sections/footer-resources/App.jsx'), { ssr: false });
const AskAiAboutSignoz = dynamic(() => import('@/sections/ask-ai-about-signoz/App.jsx'), { ssr: false });

export default function DevelopersPageClient() {
  return (
    <div className="developers-page-shell">
      <div className="header-root"><Header /></div>
      <div className="one-stop-platform-for-root"><OneStopPlatformFor /></div>
      <div className="agent-native-observability-root"><AgentNativeObservability /></div>
      <div className="troubleshooting-workflow-root" id="workflow"><TroubleshootingWorkflow /></div>
      <div className="signoz-cloud-plans-root"><SignozCloudPlans /></div>
      <div className="telemetry-stabilization-root"><TelemetryStabilization /></div>
      <div className="pricing-that-stays-root"><PricingThatStays /></div>
      <div className="customer-testimonials-root"><CustomerTestimonials /></div>
      <div className="frequently-asked-questions-root"><FrequentlyAskedQuestions /></div>
      <div className="footer-resources-root"><FooterResources /></div>
      <div className="ask-ai-about-signoz-root"><AskAiAboutSignoz /></div>
    </div>
  );
}
