import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, Zap, Star } from "lucide-react";

interface OfferPopupProps {
  onSelectPlan: (plan: string) => void;
}

export default function OfferPopup({ onSelectPlan }: OfferPopupProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" data-testid="popup-offer">
      <Card className="max-w-2xl w-full p-8 relative animate-in fade-in zoom-in duration-300">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted hover:bg-muted-foreground/20 flex items-center justify-center transition-colors"
          data-testid="button-close-popup"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-cta-orange/20 border border-cta-orange/30 rounded-full px-4 py-2 mb-4">
            <Zap className="w-5 h-5 text-cta-orange" fill="currentColor" />
            <span className="text-cta-orange font-bold uppercase text-sm">Oferta Relâmpago</span>
          </div>
          
          <h3 
            className="text-3xl font-bold text-foreground mb-3"
            style={{ fontFamily: 'Poppins, sans-serif' }}
            data-testid="text-popup-title"
          >
            Oferta Exclusiva!
          </h3>
          
          <p className="text-lg text-muted-foreground mb-6">
            Leve agora o acesso completo com até <span className="text-cta-orange font-bold">95% de desconto</span>. Escolha seu plano antes que o valor volte ao normal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="p-4 border border-border rounded-lg">
            <div className="text-sm text-muted-foreground mb-1">Plano Básico</div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-sm line-through text-muted-foreground">R$179</span>
              <span className="text-3xl font-bold text-primary">R$10</span>
            </div>
            <div className="text-xs text-success-green font-semibold">94% de desconto</div>
          </div>
          
          <div className="p-4 border-2 border-cta-orange rounded-lg bg-cta-orange/5 relative">
            <div className="absolute -top-2 left-1/2 -translate-x-1/2">
              <div className="bg-cta-orange text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                <Star className="w-3 h-3" fill="currentColor" />
                POPULAR
              </div>
            </div>
            <div className="text-sm text-muted-foreground mb-1">Plano Premium</div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-sm line-through text-muted-foreground">R$279</span>
              <span className="text-3xl font-bold text-cta-orange">R$19,99</span>
            </div>
            <div className="text-xs text-success-green font-semibold">93% de desconto</div>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            size="lg"
            className="w-full bg-cta-orange hover:bg-cta-orange text-cta-orange-foreground font-semibold uppercase tracking-wide hover-elevate active-elevate-2"
            onClick={() => {
              setIsVisible(false);
              onSelectPlan('premium');
            }}
            data-testid="button-popup-buy"
          >
            Garantir Minha Vaga Agora
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            className="w-full"
            onClick={() => setIsVisible(false)}
            data-testid="button-popup-learn-more"
          >
            Quero Saber Mais Antes de Comprar
          </Button>
        </div>

        <p className="text-xs text-center text-muted-foreground mt-4">
          Esta oferta é válida apenas por tempo limitado
        </p>
      </Card>
    </div>
  );
}
