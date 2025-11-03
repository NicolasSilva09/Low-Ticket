export default function ProblemSection() {
  return (
    <section className="py-20 bg-foreground">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <blockquote 
          className="text-2xl md:text-3xl font-medium text-background leading-relaxed"
          style={{ fontFamily: 'Poppins, sans-serif' }}
          data-testid="text-problem-statement"
        >
          "Você treina e não vê resultado? Métodos genéricos e treinos mal planejados atrasam seu progresso e aumentam risco de lesão."
        </blockquote>
      </div>
    </section>
  );
}
