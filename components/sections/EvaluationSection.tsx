import { Home, History, Target, HeartPulse, Video, Activity } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EvaluationCard } from '@/components/sections/EvaluationCard';
import { Reveal } from '@/components/ui/Reveal';
import { evaluationSection } from '@/content/landing';

const areaIcons = [Home, History, Target, HeartPulse, Video, Activity];

/**
 * Sección 5 — Evaluación inicial.
 */
export function EvaluationSection() {
  return (
    <section aria-labelledby="evaluacion-titulo" className="bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader
          id="evaluacion-titulo"
          eyebrow={evaluationSection.eyebrow}
          title={evaluationSection.title}
          description={evaluationSection.intro}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {evaluationSection.areas.map((area, index) => (
            <EvaluationCard
              key={area.title}
              icon={areaIcons[index] ?? Activity}
              title={area.title}
              description={area.description}
              delayMs={index * 60}
            />
          ))}
        </div>

        <Reveal className="mt-12">
          <p className="mx-auto max-w-2xl text-center text-lg font-medium text-foreground sm:text-xl">
            {evaluationSection.closing}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
