import type { LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

interface EvaluationCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delayMs?: number;
}

export function EvaluationCard({ icon: Icon, title, description, delayMs = 0 }: EvaluationCardProps) {
  return (
    <Reveal delayMs={delayMs} className="h-full">
      <div className="flex h-full flex-col gap-3 rounded-card border border-border bg-surface p-5 shadow-subtle">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </Reveal>
  );
}
