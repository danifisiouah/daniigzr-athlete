import type { ReactNode } from 'react';
import { Dumbbell, Footprints, Moon, MessageCircle, TrendingUp } from 'lucide-react';
import { heroDashboard } from '@/content/landing';

const dayStyles: Record<string, string> = {
  rest: 'bg-muted text-muted-foreground',
  run: 'bg-accent-soft text-accent',
  strength: 'bg-foreground text-background',
};

const dayIcons: Record<string, ReactNode> = {
  rest: <Moon className="h-3.5 w-3.5" aria-hidden="true" />,
  run: <Footprints className="h-3.5 w-3.5" aria-hidden="true" />,
  strength: <Dumbbell className="h-3.5 w-3.5" aria-hidden="true" />,
};

/**
 * Composición visual del hero: simula la pantalla de una plataforma de
 * entrenamiento (semana, carga, sesiones y mensaje de seguimiento) construida
 * enteramente en HTML/CSS — sin fotografías genéricas de stock.
 *
 * EDITAR: si en el futuro se sustituye por una captura real del producto,
 * este componente puede eliminarse o convertirse en un <Image> optimizado.
 */
export function HeroTrainingDashboard() {
  const maxLoad = Math.max(...heroDashboard.loadChart);

  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      {/* Tarjeta principal: semana de entrenamiento */}
      <div className="rounded-card border border-border bg-surface p-5 shadow-elevated sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {heroDashboard.weekLabel}
          </p>
        </div>

        <div className="mb-5 grid grid-cols-7 gap-1.5">
          {heroDashboard.days.map((d) => (
            <div key={d.day} className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-medium text-muted-foreground">{d.day}</span>
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full ${dayStyles[d.type]}`}
              >
                {dayIcons[d.type]}
              </div>
            </div>
          ))}
        </div>

        {/* Gráfico de carga semanal */}
        <div className="mb-5 rounded-xl bg-muted p-4">
          <p className="mb-3 text-xs font-medium text-muted-foreground">Carga de entrenamiento</p>
          <div className="flex h-16 items-end gap-1.5">
            {heroDashboard.loadChart.map((value, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-sm bg-accent/80 last:bg-accent"
                style={{ height: `${(value / maxLoad) * 100}%` }}
              />
            ))}
          </div>
        </div>

        {/* Sesión de carrera */}
        <div className="mb-3 flex items-center justify-between rounded-xl border border-border p-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent">
              <Footprints className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{heroDashboard.runSession.title}</p>
              <p className="text-xs text-muted-foreground">{heroDashboard.runSession.detail}</p>
            </div>
          </div>
          <span className="text-xs font-medium text-muted-foreground">
            {heroDashboard.runSession.distance}
          </span>
        </div>

        {/* Sesión de fuerza */}
        <div className="flex items-center justify-between rounded-xl border border-border p-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground">
              <Dumbbell className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{heroDashboard.strengthSession.title}</p>
              <p className="text-xs text-muted-foreground">{heroDashboard.strengthSession.detail}</p>
            </div>
          </div>
          <span className="text-xs font-medium text-muted-foreground">
            {heroDashboard.strengthSession.duration}
          </span>
        </div>
      </div>

      {/* Tarjeta flotante: mensaje de seguimiento */}
      <div className="absolute -left-4 -top-5 hidden max-w-[210px] rounded-xl border border-border bg-surface p-3.5 shadow-elevated sm:block sm:animate-fade-in">
        <div className="flex items-start gap-2">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-foreground">{heroDashboard.coachMessage.author}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
              {heroDashboard.coachMessage.text}
            </p>
          </div>
        </div>
      </div>

      {/* Tarjeta flotante: progreso */}
      <div className="absolute -bottom-5 -right-3 rounded-xl border border-border bg-surface p-3.5 shadow-elevated sm:animate-fade-in">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-lg font-semibold leading-none text-foreground">
              {heroDashboard.progressCard.value}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">{heroDashboard.progressCard.label}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
