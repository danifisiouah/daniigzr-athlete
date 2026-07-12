import { SectionHeader } from '@/components/ui/SectionHeader';
import { ApplicationForm } from '@/components/sections/ApplicationForm';
import { applicationFormSection } from '@/content/landing';

/**
 * Sección 11 — Formulario de solicitud.
 */
export function ApplicationSection() {
  return (
    <section id="solicitud" aria-labelledby="solicitud-titulo" className="border-t border-border bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader
          id="solicitud-titulo"
          eyebrow={applicationFormSection.eyebrow}
          title={applicationFormSection.title}
          description={applicationFormSection.intro}
        />

        <div className="mt-12">
          <ApplicationForm />
        </div>
      </div>
    </section>
  );
}
