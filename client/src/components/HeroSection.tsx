import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

interface HeroSectionProps {
  onCTAClick: () => void;
}

export default function HeroSection({ onCTAClick }: HeroSectionProps) {
  return (
    <section className="relative py-20 bg-background">
      <div className="max-w-5xl mx-auto px-6">
        <h1 
          className="text-4xl md:text-5xl font-bold mb-6 text-center text-foreground leading-tight"
          style={{ fontFamily: 'Poppins, sans-serif' }}
          data-testid="text-hero-title"
        >
          51 Métodos de Musculação para Transformar Seu Corpo
        </h1>
        
        <div className="relative aspect-video bg-card rounded-lg overflow-hidden mb-8 border border-border group cursor-pointer hover-elevate" data-testid="video-hero">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-cta-orange/20 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-cta-orange/90 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-10 h-10 text-white ml-1" fill="white" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-white text-sm bg-black/60 backdrop-blur-sm rounded px-3 py-2">
              Descubra os 51 melhores métodos de treino usados por profissionais
            </p>
          </div>
        </div>
        
        <p 
          className="text-xl md:text-2xl mb-8 text-center text-muted-foreground font-medium"
          data-testid="text-hero-subtitle"
        >
          Transforme seu corpo e sua performance com o método certo. Escolha seu plano e comece hoje com acesso imediato.
        </p>
        
        <div className="flex justify-center">
          <Button
            size="lg"
            className="bg-cta-orange hover:bg-cta-orange text-cta-orange-foreground px-12 py-6 text-lg font-semibold uppercase tracking-wide shadow-xl hover-elevate active-elevate-2"
            onClick={onCTAClick}
            data-testid="button-hero-cta"
          >
            Ver Planos Disponíveis
          </Button>
        </div>
      </div>
    </section>
  );
}
