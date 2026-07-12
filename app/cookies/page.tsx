import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/ui/LegalPageLayout';

export const metadata: Metadata = {
  title: 'Política de cookies',
  description: 'Información sobre el uso de cookies en daniigzr.athlete.',
  robots: { index: false, follow: true },
};

export default function CookiesPage() {
  return (
    <LegalPageLayout title="Política de cookies">
      <p>
        Actualmente esta web <strong>no utiliza cookies no esenciales</strong>: no hay analítica
        (Google Analytics) ni píxeles publicitarios (Meta Pixel) activos, por lo que no se muestra
        ningún banner de consentimiento de cookies.
      </p>
      <p>
        El componente de analítica (<code>lib/analytics.tsx</code>) está preparado para activarse
        en el futuro configurando variables de entorno. Si se activa Google Analytics, Meta Pixel o
        cualquier otra herramienta que utilice cookies no esenciales, esta página deberá
        actualizarse antes de publicarse, y deberá incorporarse un banner de consentimiento de
        cookies conforme a la normativa aplicable.
      </p>
      <p>
        <strong>EDITAR:</strong> detallar aquí, cuando corresponda, qué cookies concretas se
        instalan, su finalidad, duración y cómo puede el usuario gestionarlas o rechazarlas.
      </p>
    </LegalPageLayout>
  );
}
