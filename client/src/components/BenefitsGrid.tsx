import { Card } from "@/components/ui/card";
import { Dumbbell, Target, Clock, Rocket } from "lucide-react";

export default function BenefitsGrid() {
  const benefits = [
    {
      icon: Dumbbell,
      title: "Ganho de força e resistência",
      description: "Métodos comprovados para aumentar sua força de forma segura e progressiva."
    },
    {
      icon: Target,
      title: "Mais definição muscular",
      description: "Treinos eficientes focados em hipertrofia e definição corporal."
    },
    {
      icon: Clock,
      title: "Economia de tempo",
      description: "Treinos otimizados de 30-45 minutos para máxima eficiência."
    },
    {
      icon: Rocket,
      title: "Comece hoje mesmo",
      description: "Plano completo e pronto para você começar imediatamente."
    }
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-6xl mx-auto px-6">
        <h2 
          className="text-4xl font-bold text-center text-primary mb-12"
          style={{ fontFamily: 'Poppins, sans-serif' }}
          data-testid="text-benefits-title"
        >
          Benefícios
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <Card 
              key={index}
              className="p-8 hover-elevate group relative overflow-hidden border-border"
              data-testid={`card-benefit-${index}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="relative">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/20 flex items-center justify-center mb-6 shadow-sm">
                  <benefit.icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3" data-testid={`text-benefit-title-${index}`}>
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed" data-testid={`text-benefit-desc-${index}`}>
                  {benefit.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
