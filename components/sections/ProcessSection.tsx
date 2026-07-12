import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { processSection } from '@/content/landing';

/**
 * Sección 4 — Cómo trabajaremos.
 */
export function ProcessSection() {
  return (
    <section id="proceso" aria-labelledby="proceso-titulo" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader id="proceso-titulo" eyebrow={processSection.eyebrow} title={processSection.title} />
        <ProcessTimeline />
      </div>
    </section>
  );
}
