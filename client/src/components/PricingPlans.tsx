import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";

interface PricingPlansProps {
  onSelectPlan: (plan: string) => void;
}

export default function PricingPlans({ onSelectPlan }: PricingPlansProps) {
  const plans = [
    {
      id: "basico",
      name: "Plano Básico",
      originalPrice: 179,
      price: 10,
      discount: "94% OFF",
      features: [
        "Guia completo dos 51 métodos",
        "Passo a passo para aplicar cada técnica",
        "Cronograma de treino personalizado",
        "Acesso imediato ao conteúdo"
      ],
      popular: false
    },
    {
      id: "premium",
      name: "Plano Premium",
      originalPrice: 279,
      price: 19.99,
      discount: "93% OFF",
      features: [
        "Tudo do Plano Básico",
        "Planilhas automáticas de treino",
        "Suporte por e-mail",
        "Atualizações vitalícias",
        "Novos métodos adicionados regularmente",
        "Acesso prioritário a novos conteúdos"
      ],
      popular: true
    }
  ];

  return (
    <section className="py-20 bg-muted" id="planos">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 
            className="text-4xl font-bold text-primary mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
            data-testid="text-pricing-title"
          >
            Escolha Seu Plano
          </h2>
          <p className="text-lg text-muted-foreground">Desconto exclusivo por tempo limitado</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={plan.id}
              className={`p-8 relative overflow-hidden hover-elevate ${
                plan.popular 
                  ? 'border-2 border-cta-orange shadow-lg shadow-cta-orange/20 scale-105' 
                  : 'border-border'
              }`}
              data-testid={`card-plan-${index}`}
            >
              {plan.popular && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-cta-orange/5 via-transparent to-transparent pointer-events-none" />
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cta-orange to-orange-600 text-white border-0 shadow-md">
                    <Star className="w-3 h-3 mr-1" fill="currentColor" />
                    MAIS POPULAR
                  </Badge>
                </>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2" data-testid={`text-plan-name-${index}`}>
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <Badge variant="outline" className="bg-destructive/20 text-destructive border-destructive/30">
                    {plan.discount}
                  </Badge>
                </div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-lg text-muted-foreground line-through">
                    R${plan.originalPrice}
                  </span>
                </div>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-sm text-muted-foreground">R$</span>
                  <span className="text-5xl font-bold text-cta-orange" data-testid={`text-plan-price-${index}`}>
                    {plan.price.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Pagamento único</p>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-start gap-3" data-testid={`feature-${index}-${fIndex}`}>
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-success-green to-green-600 flex items-center justify-center mt-0.5 shadow-sm">
                      <Check className="w-4 h-4 text-white font-bold" strokeWidth={3} />
                    </div>
                    <span className="text-foreground leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                className={`w-full ${
                  plan.popular 
                    ? 'bg-cta-orange hover:bg-cta-orange text-cta-orange-foreground' 
                    : 'bg-primary hover:bg-primary text-primary-foreground'
                } font-semibold uppercase tracking-wide hover-elevate active-elevate-2`}
                onClick={() => onSelectPlan(plan.id)}
                data-testid={`button-select-plan-${index}`}
              >
                Garantir Acesso Agora
              </Button>
            </Card>
          ))}
        </div>

        <p className="text-center mt-8 text-sm text-muted-foreground">
          ⏰ Promoção por tempo limitado • Acesso imediato após o pagamento
        </p>
      </div>
    </section>
  );
}
