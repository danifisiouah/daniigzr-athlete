import { ProcessStep } from '@/components/sections/ProcessStep';
import { processSection } from '@/content/landing';

/**
 * Línea temporal del proceso de trabajo. Renderiza dinámicamente los pasos
 * definidos en content/landing.ts (sin markup repetido por paso).
 */
export function ProcessTimeline() {
  return (
    <ol className="relative mt-14">
      {processSection.steps.map((step, index) => (
        <ProcessStep
          key={step.number}
          number={step.number}
          title={step.title}
          description={step.description}
          isLast={index === processSection.steps.length - 1}
          align={index % 2 === 0 ? 'left' : 'right'}
        />
      ))}
    </ol>
  );
}
