import { CircleAlert } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

interface ProblemCardProps {
  text: string;
  delayMs?: number;
}

export function ProblemCard({ text, delayMs = 0 }: ProblemCardProps) {
  return (
    <Reveal delayMs={delayMs} className="h-full">
      <div className="flex h-full items-start gap-3 rounded-card border border-border bg-surface p-5 shadow-subtle">
        <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-foreground sm:text-base">{text}</p>
      </div>
    </Reveal>
  );
}
