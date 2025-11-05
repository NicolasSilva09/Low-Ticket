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
              className="p-8 text-center hover-elevate relative overflow-hidden group border-border"
              data-testid={`card-bonus-${index}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cta-orange/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cta-orange/20 to-cta-orange/10 border border-cta-orange/20 flex items-center justify-center mx-auto mb-6 shadow-md">
                  <bonus.icon className="w-10 h-10 text-cta-orange" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3" data-testid={`text-bonus-title-${index}`}>
                  {bonus.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" data-testid={`text-bonus-desc-${index}`}>
                  {bonus.description}
                </p>
              </div>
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
