import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceCard } from '@/components/sections/ServiceCard';
import { servicesSection } from '@/content/landing';

/**
 * Sección 6 — Qué incluye.
 */
export function ServicesSection() {
  return (
    <section id="que-incluye" aria-labelledby="servicios-titulo" className="py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader
          id="servicios-titulo"
          eyebrow={servicesSection.eyebrow}
          title={servicesSection.title}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesSection.services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delayMs={index * 60}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
