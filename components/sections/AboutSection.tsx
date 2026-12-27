import Image from 'next/image';
import { aboutSection } from '@/content/landing';
import { Reveal } from '@/components/ui/Reveal';

/**
 * Sección 8 — Mi enfoque (sobre Daniel).
 *
 * EDITAR: /public/images/daniel-photo.jpg (retrato) y
 * /public/images/daniel-running.jpg (compitiendo) son las fotografías reales
 * de Daniel. Para sustituir cualquiera, basta con reemplazar el archivo
 * (manteniendo el nombre) o actualizar la ruta en los <Image> de abajo.
 */
export function AboutSection() {
  return (
    <section aria-labelledby="enfoque-titulo" className="py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,340px)_1fr] lg:items-start lg:gap-16">
          <Reveal>
            <div className="relative mx-auto w-full max-w-xs lg:max-w-none">
              <div className="overflow-hidden rounded-card border border-border shadow-subtle">
                <Image
                  src="/images/daniel-photo.jpg"
                  alt="Daniel González, entrenador de corredores y fisioterapeuta"
                  width={1000}
                  height={1000}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Foto de apoyo: Daniel compitiendo, para reforzar que también es corredor. */}
              <div className="absolute -bottom-6 -right-6 h-28 w-28 overflow-hidden rounded-2xl border-4 border-background shadow-elevated sm:h-36 sm:w-36">
                <Image
                  src="/images/daniel-running.jpg"
                  alt="Daniel González compitiendo en una carrera de trail running"
                  width={700}
                  height={700}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <h2 id="enfoque-titulo" className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {aboutSection.title}
            </h2>

            <div className="mt-6 flex max-w-prose flex-col gap-4">
              {aboutSection.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            <ul className="mt-8 flex flex-wrap gap-3">
              {aboutSection.pillars.map((pillar) => (
                <li
                  key={pillar}
                  className="rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium text-foreground"
                >
                  {pillar}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm font-medium text-muted-foreground">
              {aboutSection.method.label}:{' '}
              <span className="font-semibold text-foreground">{aboutSection.method.steps.join(' → ')}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
