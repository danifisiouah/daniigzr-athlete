import { CheckCircle2 } from 'lucide-react';

interface AudienceCardProps {
  text: string;
}

export function AudienceCard({ text }: AudienceCardProps) {
  return (
    <li className="flex items-start gap-3 rounded-card border border-border bg-surface p-4">
      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
      <span className="text-sm leading-relaxed text-foreground sm:text-base">{text}</span>
    </li>
  );
}
