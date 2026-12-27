import { SectionHeader } from '@/components/ui/SectionHeader';
import { TestimonialCard } from '@/components/sections/TestimonialCard';
import { testimonialsSection } from '@/content/landing';

/**
 * Sección 9 — Testimonios. Los textos son contenido provisional marcado
 * explícitamente para edición; no se muestran métricas hasta que
 * testimonialsSection.showMetrics se active con datos reales.
 */
export function TestimonialsSection() {
  if (!testimonialsSection.enabled) return null;

  return (
    <section aria-labelledby="testimonios-titulo" className="border-t border-border bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader
          id="testimonios-titulo"
          eyebrow={testimonialsSection.eyebrow}
          title={testimonialsSection.title}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonialsSection.testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name + index}
              name={testimonial.name}
              runnerType={testimonial.runnerType}
              goal={testimonial.goal}
              quote={testimonial.quote}
              result={testimonial.result}
              photoSrc={testimonial.photo}
              delayMs={index * 60}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
