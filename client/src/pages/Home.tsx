import { useRef } from "react";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import BenefitsGrid from "@/components/BenefitsGrid";
import OfferSection from "@/components/OfferSection";
import OrderBumpsSection from "@/components/OrderBumpsSection";
import FAQSection from "@/components/FAQSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import Footer from "@/components/Footer";

export default function Home() {
  const checkoutRef = useRef<HTMLDivElement>(null);

  const scrollToCheckout = () => {
    checkoutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <HeroSection onCTAClick={scrollToCheckout} />
      <ProblemSection />
      <SolutionSection />
      <BenefitsGrid />
      <OfferSection onCTAClick={scrollToCheckout} />
      <div ref={checkoutRef}>
        <OrderBumpsSection />
      </div>
      <FAQSection />
      <GuaranteeSection />
      <Footer />
    </div>
  );
}
