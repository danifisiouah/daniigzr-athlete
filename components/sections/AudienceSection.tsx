import { SectionHeader } from '@/components/ui/SectionHeader';
import { AudienceCard } from '@/components/sections/AudienceCard';
import { Reveal } from '@/components/ui/Reveal';
import { audienceSection } from '@/content/landing';

/**
 * Sección 3 — Para quién es (incluye bloque de transparencia).
 */
export function AudienceSection() {
  return (
    <section aria-labelledby="audiencia-titulo" className="py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader id="audiencia-titulo" title={audienceSection.title} />

        <ul className="mt-12 grid gap-3 sm:grid-cols-2">
          {audienceSection.profiles.map((profile) => (
            <AudienceCard key={profile} text={profile} />
          ))}
        </ul>

        <Reveal className="mt-10">
          <div className="mx-auto max-w-2xl rounded-card border border-border bg-muted/60 p-6">
            <h3 className="text-sm font-semibold text-foreground">
              {audienceSection.transparency.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {audienceSection.transparency.text}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
