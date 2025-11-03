import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Hero_fitness_training_background_ffae90ff.png";

interface HeroSectionProps {
  onCTAClick: () => void;
}

export default function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <h1 
          className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
          style={{ fontFamily: 'Poppins, sans-serif' }}
          data-testid="text-hero-title"
        >
          51 Métodos de Musculação para Transformar Seu Corpo
        </h1>
        
        <p 
          className="text-xl md:text-2xl mb-8 text-white/90 font-medium"
          data-testid="text-hero-subtitle"
        >
          Treine de forma eficiente e segura, em casa ou na academia — acesso imediato.
        </p>
        
        <Button
          size="lg"
          className="bg-cta-orange hover:bg-cta-orange text-cta-orange-foreground px-12 py-6 text-lg font-semibold uppercase tracking-wide shadow-xl hover-elevate active-elevate-2"
          onClick={onCTAClick}
          data-testid="button-hero-cta"
        >
          Quero Meu Guia Agora — R$29
        </Button>
        
        <p className="mt-6 text-sm text-white/80" data-testid="text-hero-trust">
          Acesso imediato • PDF + Vídeos
        </p>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
