import { Reveal } from '@/components/ui/Reveal';

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  isLast: boolean;
  align: 'left' | 'right';
}

/**
 * Un paso individual de la línea temporal del proceso. En escritorio los
 * pasos alternan de lado (izquierda/derecha) sobre una línea vertical central;
 * en móvil se apilan en una única columna con la línea a la izquierda.
 */
export function ProcessStep({ number, title, description, isLast, align }: ProcessStepProps) {
  const isRight = align === 'right';

  return (
    <li className="relative pl-14 lg:grid lg:grid-cols-2 lg:gap-10 lg:pl-0">
      {/* Línea vertical + número (móvil y escritorio) */}
      <div className="absolute left-0 top-0 flex h-full flex-col items-center lg:left-1/2 lg:-translate-x-1/2">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent-soft text-xs font-semibold text-accent">
          {number}
        </div>
        {!isLast && <div className="mt-2 w-px flex-1 bg-border" aria-hidden="true" />}
      </div>

      {/* Contenido: en escritorio ocupa la columna izquierda o derecha según corresponda */}
      <div className={`pb-10 lg:pb-16 ${isRight ? 'lg:col-start-2' : 'lg:col-start-1 lg:row-start-1 lg:text-right'}`}>
        <Reveal>
          <div className="rounded-card border border-border bg-surface p-5 shadow-subtle sm:p-6">
            <h3 className="text-lg font-semibold text-foreground">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {description}
            </p>
          </div>
        </Reveal>
      </div>
    </li>
  );
}
