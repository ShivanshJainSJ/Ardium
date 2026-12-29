import React from 'react';
import JainSareeDemo from './JainSareeDemo';
import AureliaSkinDemo from './AureliaSkinDemo';
import ArtisanCrustDemo from './ArtisanCrustDemo';
import FormVaastuDemo from './FormVaastuDemo';
import QuickBiteKiranaDemo from './QuickBiteKiranaDemo';
import KinetixFitDemo from './KinetixFitDemo';
import WhatsAppQuoteBotDemo from './WhatsAppQuoteBotDemo';
import InstaReelFunnelDemo from './InstaReelFunnelDemo';
import ArdiumAuditDemo from './ArdiumAuditDemo';
import MissedLeadsCalcDemo from './MissedLeadsCalcDemo';
import BrandKitGeneratorDemo from './BrandKitGeneratorDemo';
import MotionAdPlayerDemo from './MotionAdPlayerDemo';

interface DemoRendererProps {
  demoId: string;
  isCompact: boolean;
}

export default function DemoRenderer({ demoId, isCompact }: DemoRendererProps) {
  switch (demoId) {
    case 'jain-saree':
      return <JainSareeDemo isCompact={isCompact} />;
    case 'aurelia-skin':
      return <AureliaSkinDemo isCompact={isCompact} />;
    case 'artisan-crust':
      return <ArtisanCrustDemo isCompact={isCompact} />;
    case 'form-vaastu':
      return <FormVaastuDemo isCompact={isCompact} />;
    case 'quickbite-kirana':
      return <QuickBiteKiranaDemo isCompact={isCompact} />;
    case 'kinetix-fit':
    case 'creator-hub':
      return <KinetixFitDemo isCompact={isCompact} />;
    case 'whatsapp-quote-bot':
      return <WhatsAppQuoteBotDemo isCompact={isCompact} />;
    case 'insta-reel-funnel':
      return <InstaReelFunnelDemo isCompact={isCompact} />;
    case 'ardium-audit':
      return <ArdiumAuditDemo isCompact={isCompact} />;
    case 'missed-leads-calc':
      return <MissedLeadsCalcDemo isCompact={isCompact} />;
    case 'brand-kit-generator':
      return <BrandKitGeneratorDemo isCompact={isCompact} />;
    case 'motion-ad-player':
      return <MotionAdPlayerDemo isCompact={isCompact} />;
    default:
      return <JainSareeDemo isCompact={isCompact} />;
  }
}
