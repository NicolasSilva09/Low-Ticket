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
              className="p-8 hover-elevate"
              data-testid={`card-benefit-${index}`}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2" data-testid={`text-benefit-title-${index}`}>
                {benefit.title}
              </h3>
              <p className="text-muted-foreground" data-testid={`text-benefit-desc-${index}`}>
                {benefit.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
