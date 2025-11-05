import { Card } from "@/components/ui/card";
import { Star, CheckCircle2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function SocialProof() {
  const testimonials = [
    {
      name: "Carlos Silva",
      location: "São Paulo, SP",
      rating: 5,
      text: "Em 6 semanas já notei mudanças incríveis! Os métodos são práticos e direto ao ponto. Melhor investimento que já fiz.",
      initials: "CS"
    },
    {
      name: "Mariana Costa",
      location: "Rio de Janeiro, RJ",
      rating: 5,
      text: "Nunca tinha conseguido resultados tão rápidos. Os 51 métodos são perfeitos para quem treina em casa como eu!",
      initials: "MC"
    },
    {
      name: "Rafael Mendes",
      location: "Belo Horizonte, MG",
      rating: 5,
      text: "O guia superou minhas expectativas. Métodos que realmente funcionam, sem enrolação. Recomendo demais!",
      initials: "RM"
    },
    {
      name: "Ana Paula",
      location: "Curitiba, PR",
      rating: 5,
      text: "Finalmente um programa que respeita meu tempo! Treinos de 30-45 min e resultados visíveis. Amei!",
      initials: "AP"
    },
    {
      name: "Lucas Ferreira",
      location: "Brasília, DF",
      rating: 5,
      text: "Como personal trainer, aprovo 100%. Métodos comprovados e bem explicados. Uso até com meus alunos!",
      initials: "LF"
    },
    {
      name: "Juliana Rocha",
      location: "Porto Alegre, RS",
      rating: 5,
      text: "Estava perdida na academia, esse guia organizou tudo! Agora sei exatamente o que fazer em cada treino.",
      initials: "JR"
    }
  ];

  const stats = [
    { number: "15.000+", label: "Alunos transformados" },
    { number: "98%", label: "Taxa de satisfação" },
    { number: "4.9/5", label: "Avaliação média" }
  ];

  return (
    <section className="py-20 bg-card">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 
            className="text-4xl font-bold text-primary mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
            data-testid="text-social-proof-title"
          >
            O Que Nossos Alunos Dizem
          </h2>
          <p className="text-lg text-muted-foreground">Junte-se a milhares de pessoas que já transformaram seus corpos</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center p-6 bg-background border border-border rounded-lg"
              data-testid={`stat-${index}`}
            >
              <div className="text-4xl font-bold text-cta-orange mb-2" data-testid={`stat-number-${index}`}>
                {stat.number}
              </div>
              <div className="text-sm text-muted-foreground" data-testid={`stat-label-${index}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="p-6 hover-elevate group relative overflow-hidden border-border"
              data-testid={`testimonial-${index}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="w-14 h-14 border-2 border-primary/20 shadow-sm">
                    <AvatarFallback className="bg-gradient-to-br from-primary/20 to-primary/10 text-primary font-bold text-lg">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-bold text-foreground text-lg" data-testid={`testimonial-name-${index}`}>
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-success-green flex-shrink-0 drop-shadow-sm" />
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-cta-orange drop-shadow-sm" fill="currentColor" />
                  ))}
                </div>
                
                <p className="text-foreground leading-relaxed" data-testid={`testimonial-text-${index}`}>
                  "{testimonial.text}"
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-success-green" />
            Todos os depoimentos são de clientes reais verificados
          </p>
        </div>
      </div>
    </section>
  );
}
