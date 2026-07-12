import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProblemCard } from '@/components/sections/ProblemCard';
import { Reveal } from '@/components/ui/Reveal';
import { problemSection } from '@/content/landing';

/**
 * Sección 2 — Identificación del problema.
 */
export function ProblemSection() {
  return (
    <section aria-labelledby="problema-titulo" className="border-t border-border bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader
          id="problema-titulo"
          eyebrow={problemSection.eyebrow}
          title={problemSection.title}
          description={problemSection.intro}
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problemSection.items.map((item, index) => (
            <li key={item}>
              <ProblemCard text={item} delayMs={index * 60} />
            </li>
          ))}
        </ul>

        <Reveal className="mt-12">
          <p className="mx-auto max-w-2xl text-center text-lg font-medium text-foreground sm:text-xl">
            {problemSection.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
