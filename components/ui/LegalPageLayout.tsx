import { AlertTriangle } from 'lucide-react';
import { ReactNode } from 'react';

interface LegalPageLayoutProps {
  title: string;
  children: ReactNode;
}

/**
 * Envoltorio compartido por las tres páginas legales (privacidad, aviso legal
 * y cookies) para no repetir el mismo layout tres veces. Todas incluyen un
 * aviso visible de que son plantillas pendientes de revisión legal.
 */
export function LegalPageLayout({ title, children }: LegalPageLayoutProps) {
  return (
    <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-prose">
        <div className="mb-8 flex items-start gap-3 rounded-card border border-accent/30 bg-accent-soft p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-foreground">
            Esta página es una <strong>plantilla provisional</strong> pendiente de revisión por un
            profesional legal. No sustituye asesoramiento jurídico y no debe considerarse
            definitiva hasta su validación.
          </p>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h1>

        <div className="mt-8 flex flex-col gap-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {children}
        </div>
      </div>
    </div>
  );
}
