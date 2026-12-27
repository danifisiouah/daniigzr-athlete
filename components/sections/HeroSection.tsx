import { ArrowRight, CalendarCheck, LineChart, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { HeroTrainingDashboard } from '@/components/sections/HeroTrainingDashboard';
import { hero } from '@/content/landing';

const indicatorIcons = [CalendarCheck, LineChart, ShieldCheck];

/**
 * Sección 1 — Hero. Contiene el único H1 de la página.
 */
export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div className="mx-auto grid max-w-content items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
        <div>
          <p className="mb-5 inline-flex items-center rounded-full bg-accent-soft px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
            {hero.eyebrow}
          </p>

          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
            {hero.title}
          </h1>

          <p className="mt-6 max-w-prose text-base leading-relaxed text-muted-foreground sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href={hero.primaryCta.href}>{hero.primaryCta.label}</PrimaryButton>
            <SecondaryButton href={hero.secondaryCta.href}>{hero.secondaryCta.label}</SecondaryButton>
          </div>

          <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3">
            {hero.indicators.map((indicator, index) => {
              const Icon = indicatorIcons[index] ?? CalendarCheck;
              return (
                <li key={indicator} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                  {indicator}
                </li>
              );
            })}
          </ul>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {hero.entryPaths.map((path) => (
              <Link
                key={path.title}
                href={path.cta.href}
                className="group flex flex-col rounded-card border border-border bg-surface p-5 shadow-subtle transition-colors hover:border-accent"
              >
                <span className="text-base font-semibold text-foreground">{path.title}</span>
                <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{path.text}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  {path.cta.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            {hero.guideLink.text}{' '}
            <a href={hero.guideLink.href} className="font-medium text-foreground underline underline-offset-2">
              {hero.guideLink.label}
            </a>
          </p>
        </div>

        <div className="lg:pl-6">
          <HeroTrainingDashboard />
        </div>
      </div>
    </section>
  );
}
