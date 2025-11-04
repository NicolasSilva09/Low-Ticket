import { useRef } from "react";
import CountdownTimer from "@/components/CountdownTimer";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import BenefitsGrid from "@/components/BenefitsGrid";
import PricingPlans from "@/components/PricingPlans";
import BonusSection from "@/components/BonusSection";
import FAQSection from "@/components/FAQSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import OfferPopup from "@/components/OfferPopup";
import Footer from "@/components/Footer";

export default function Home() {
  const checkoutRef = useRef<HTMLDivElement>(null);

  const scrollToCheckout = () => {
    checkoutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPlan = (plan: string) => {
    console.log('Selected plan:', plan);
    scrollToCheckout();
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
      <FAQSection />
      <GuaranteeSection />
      <Footer />
      <OfferPopup onSelectPlan={handleSelectPlan} />
    </div>
  );
}
