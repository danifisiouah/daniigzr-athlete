import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { Reveal } from '@/components/ui/Reveal';
import { finalCtaSection } from '@/content/landing';

/**
 * Sección 12 — CTA final.
 */
export function FinalCTA() {
  return (
    <section aria-labelledby="cta-final-titulo" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 text-center sm:px-8">
        <Reveal>
          <h2 id="cta-final-titulo" className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {finalCtaSection.title}
          </h2>
          <p className="mx-auto mt-5 max-w-prose text-base leading-relaxed text-muted-foreground sm:text-lg">
            {finalCtaSection.text}
          </p>
          <div className="mt-8 flex justify-center">
            <PrimaryButton href={finalCtaSection.cta.href}>{finalCtaSection.cta.label}</PrimaryButton>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">{finalCtaSection.smallPrint}</p>
        </Reveal>
      </div>
    </section>
  );
}
