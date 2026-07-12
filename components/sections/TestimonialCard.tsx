import Image from 'next/image';
import { Quote } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

interface TestimonialCardProps {
  name: string;
  runnerType: string;
  goal: string;
  quote: string;
  result: string;
  photoSrc?: string;
  delayMs?: number;
}

/**
 * Devuelve las iniciales de un nombre (ej. "Marta S." → "MS") para el avatar
 * por defecto, cuando todavía no hay una fotografía real del testimonio.
 */
function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

/**
 * Tarjeta de testimonio preparada para editar.
 *
 * EDITAR: sustituir name, runnerType, goal, quote y result en
 * content/landing.ts → testimonialsSection. Si añades una fotografía real
 * para un testimonio, indica su ruta en el campo `photo` de ese testimonio
 * (content/landing.ts) y se mostrará automáticamente en lugar del avatar
 * con iniciales.
 */
export function TestimonialCard({
  name,
  runnerType,
  goal,
  quote,
  result,
  photoSrc,
  delayMs = 0,
}: TestimonialCardProps) {
  return (
    <Reveal delayMs={delayMs} className="h-full">
      <div className="flex h-full flex-col gap-4 rounded-card border border-border bg-surface p-6 shadow-subtle">
        <Quote className="h-6 w-6 text-accent/60" aria-hidden="true" />

        <p className="flex-1 text-sm italic leading-relaxed text-foreground sm:text-base">
          &ldquo;{quote}&rdquo;
        </p>

        <div className="mt-2 rounded-lg bg-muted px-3 py-2 text-xs font-medium text-muted-foreground">
          {result}
        </div>

        <div className="flex items-center gap-3 border-t border-border pt-4">
          {photoSrc ? (
            <Image
              src={photoSrc}
              alt={`Fotografía de ${name}`}
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent"
            >
              {getInitials(name)}
            </div>
          )}
          <div>
            <p className="text-sm font-semibold text-foreground">{name}</p>
            <p className="text-xs text-muted-foreground">{runnerType} · {goal}</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
