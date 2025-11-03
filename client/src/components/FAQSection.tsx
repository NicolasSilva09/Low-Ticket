import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQSection() {
  const faqs = [
    {
      question: "Preciso de equipamentos?",
      answer: "Não. Os métodos incluem opções para treinar em casa sem equipamentos e também variações para quem tem acesso à academia."
    },
    {
      question: "É seguro para iniciantes?",
      answer: "Sim. O guia inclui métodos para todos os níveis, desde iniciantes até avançados, com progressões claras e seguras."
    },
    {
      question: "Quanto tempo até ver resultado?",
      answer: "Depende da sua dedicação e consistência, mas com os métodos corretos aplicados regularmente, você verá mudanças visíveis em poucas semanas."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-3xl mx-auto px-6">
        <h2 
          className="text-4xl font-bold text-center text-primary mb-12"
          style={{ fontFamily: 'Poppins, sans-serif' }}
          data-testid="text-faq-title"
        >
          Perguntas Frequentes
        </h2>
        
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-card border border-card-border rounded-lg px-6"
              data-testid={`accordion-faq-${index}`}
            >
              <AccordionTrigger 
                className="text-left text-lg font-semibold hover:text-primary"
                data-testid={`button-faq-${index}`}
              >
                {faq.question}
              </AccordionTrigger>
              <AccordionContent 
                className="text-muted-foreground"
                data-testid={`text-faq-answer-${index}`}
              >
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
