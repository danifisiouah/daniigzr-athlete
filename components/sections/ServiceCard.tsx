import { CalendarRange, LineChart, Dumbbell, PlaySquare, FileBarChart, MessageCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

// Mapa de icono (string, definido en content/landing.ts) → componente Lucide.
// Mantener este mapa sincronizado si se añade un nuevo servicio con un icono nuevo.
const iconMap: Record<string, LucideIcon> = {
  CalendarRange,
  LineChart,
  Dumbbell,
  PlaySquare,
  FileBarChart,
  MessageCircle,
};

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  delayMs?: number;
}

export function ServiceCard({ icon, title, description, delayMs = 0 }: ServiceCardProps) {
  const Icon = iconMap[icon] ?? CalendarRange;

  return (
    <Reveal delayMs={delayMs} className="h-full">
      <div className="group flex h-full flex-col gap-4 rounded-card border border-border bg-surface p-6 shadow-subtle transition-all duration-200 hover:-translate-y-1 hover:shadow-elevated">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-foreground">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </Reveal>
  );
}
