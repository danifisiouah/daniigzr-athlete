import { SectionHeader } from '@/components/ui/SectionHeader';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { faqSection } from '@/content/landing';

/**
 * Sección 10 — Preguntas frecuentes.
 */
export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-titulo" className="py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader id="faq-titulo" eyebrow={faqSection.eyebrow} title={faqSection.title} />
        <FAQAccordion />
      </div>
    </section>
  );
}
