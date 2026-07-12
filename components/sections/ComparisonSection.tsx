import { Check, Minus } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { comparisonSection } from '@/content/landing';

/**
 * Sección 7 — Diferencias. Comparación visual entre un plan genérico y la
 * asesoría individual, sin descalificar a otros enfoques de entrenamiento.
 */
export function ComparisonSection() {
  return (
    <section id="diferencias" aria-labelledby="diferencias-titulo" className="border-t border-border bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader
          id="diferencias-titulo"
          eyebrow={comparisonSection.eyebrow}
          title={comparisonSection.title}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-card border border-border bg-surface p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-muted-foreground">
                {comparisonSection.generic.title}
              </h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {comparisonSection.generic.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Minus className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="h-full rounded-card border-2 border-accent/40 bg-surface p-6 shadow-elevated sm:p-8">
              <h3 className="text-lg font-semibold text-accent">
                {comparisonSection.individual.title}
              </h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {comparisonSection.individual.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
