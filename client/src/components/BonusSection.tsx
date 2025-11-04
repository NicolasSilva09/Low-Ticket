import { Card } from "@/components/ui/card";
import { Gift, BookOpen, Heart, Video } from "lucide-react";

export default function BonusSection() {
  const bonuses = [
    {
      icon: BookOpen,
      title: "E-book de Alimentação Inteligente",
      description: "Guia completo para ganho de massa muscular com receitas práticas e planos alimentares."
    },
    {
      icon: Heart,
      title: "Guia de Recuperação Muscular",
      description: "Técnicas e estratégias para acelerar a recuperação e prevenir lesões."
    },
    {
      icon: Video,
      title: "Mini Curso: Monte Seus Próprios Treinos",
      description: "Aprenda a criar treinos personalizados sem precisar de academia ou equipamentos caros."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-success-green/20 border border-success-green/30 rounded-full px-6 py-2 mb-4">
            <Gift className="w-5 h-5 text-success-green" />
            <span className="text-success-green font-semibold">Bônus Gratuitos Inclusos</span>
          </div>
          <h2 
            className="text-4xl font-bold text-primary mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
            data-testid="text-bonus-title"
          >
            Receba Estes Bônus Exclusivos
          </h2>
          <p className="text-lg text-muted-foreground">Valor adicional de R$297 - GRÁTIS com qualquer plano</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {bonuses.map((bonus, index) => (
            <Card 
              key={index}
              className="p-6 text-center hover-elevate"
              data-testid={`card-bonus-${index}`}
            >
              <div className="w-16 h-16 rounded-lg bg-cta-orange/10 flex items-center justify-center mx-auto mb-4">
                <bonus.icon className="w-8 h-8 text-cta-orange" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2" data-testid={`text-bonus-title-${index}`}>
                {bonus.title}
              </h3>
              <p className="text-sm text-muted-foreground" data-testid={`text-bonus-desc-${index}`}>
                {bonus.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Todos os bônus são enviados automaticamente por e-mail após a compra
          </p>
        </div>
      </div>
    </section>
  );
}
