import { useRef, useState } from "react";
import CountdownTimer from "@/components/CountdownTimer";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import BenefitsGrid from "@/components/BenefitsGrid";
import PricingPlans from "@/components/PricingPlans";
import BonusSection from "@/components/BonusSection";
import SocialProof from "@/components/SocialProof";
import FAQSection from "@/components/FAQSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import OfferPopup from "@/components/OfferPopup";
import UpsellModal from "@/components/UpsellModal";
import Footer from "@/components/Footer";

export default function Home() {
  const checkoutRef = useRef<HTMLDivElement>(null);
  const [showUpsell, setShowUpsell] = useState(false);

  const scrollToCheckout = () => {
    checkoutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPlan = (plan: string) => {
    console.log('Selected plan:', plan);
    
    if (plan === 'basico') {
      setShowUpsell(true);
    } else {
      alert(`Plano ${plan} selecionado! Redirecionando para checkout...`);
    }
  };

  const handleUpsellAccept = () => {
    setShowUpsell(false);
    alert('Plano Premium selecionado! Redirecionando para checkout com desconto...');
  };

  const handleUpsellDecline = () => {
    setShowUpsell(false);
    alert('Plano Básico confirmado! Redirecionando para checkout...');
  };

  return (
    <div className="min-h-screen">
      <CountdownTimer />
      <HeroSection onCTAClick={scrollToCheckout} />
      <ProblemSection />
      <SolutionSection />
      <BenefitsGrid />
      <div ref={checkoutRef}>
        <PricingPlans onSelectPlan={handleSelectPlan} />
      </div>
      <BonusSection />
      <SocialProof />
      <FAQSection />
      <GuaranteeSection />
      <Footer />
      <OfferPopup onSelectPlan={handleSelectPlan} />
      <UpsellModal 
        isOpen={showUpsell}
        onAccept={handleUpsellAccept}
        onDecline={handleUpsellDecline}
      />
    </div>
  );
}
