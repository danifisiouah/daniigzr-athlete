import { Check } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { pricingSection } from '@/content/landing';

/**
 * Precios — las dos modalidades, visibles antes del formulario para que nadie
 * llegue a la videollamada sin conocer el precio. El estado de las plazas se
 * cambia en content/landing.ts (pricingSection.availability.status).
 */
export function PricingSection() {
  const isOpen = pricingSection.availability.status === 'open';

  return (
    <section id="precios" aria-labelledby="precios-titulo" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader id="precios-titulo" eyebrow={pricingSection.eyebrow} title={pricingSection.title} />

        <div className="mx-auto mt-12 grid max-w-3xl gap-5 md:grid-cols-2">
          {pricingSection.plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-card border bg-surface p-6 shadow-subtle sm:p-8 ${
                plan.highlighted ? 'border-accent' : 'border-border'
              }`}
            >
              <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
              <p className="mt-3">
                <span className="text-4xl font-semibold tracking-tight text-foreground">{plan.price}</span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{plan.description}</p>
              <ul className="mt-6 flex flex-col gap-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-4 text-center">
          <p className="text-sm text-muted-foreground">{pricingSection.note}</p>
          <p
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium ${
              isOpen ? 'bg-accent-soft text-accent' : 'bg-muted text-foreground'
            }`}
          >
            <span className={`h-2 w-2 rounded-full ${isOpen ? 'bg-accent' : 'bg-muted-foreground'}`} aria-hidden="true" />
            {isOpen ? pricingSection.availability.openLabel : pricingSection.availability.waitlistLabel}
          </p>
          <PrimaryButton href={pricingSection.cta.href}>{pricingSection.cta.label}</PrimaryButton>
        </div>
      </div>
    </section>
  );
}
