import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/ui/LegalPageLayout';
import { siteConfig } from '@/content/landing';

export const metadata: Metadata = {
  title: 'Aviso legal',
  description: 'Aviso legal del sitio web de daniigzr.athlete.',
  robots: { index: false, follow: true },
};

export default function AvisoLegalPage() {
  return (
    <LegalPageLayout title="Aviso legal">
      <p>
        Titular del sitio web: {siteConfig.professionalName} ({siteConfig.brandName}). Contacto:{' '}
        {siteConfig.contactEmail}.
      </p>
      <p>
        <strong>EDITAR:</strong> añadir aquí los datos identificativos completos exigidos por la
        normativa aplicable (nombre fiscal, NIF/DNI si corresponde, domicilio, datos de registro
        si existiera), condiciones de uso del sitio, régimen de responsabilidad, propiedad
        intelectual del contenido y legislación aplicable, una vez estén disponibles y revisados.
      </p>
      <p>
        No se ha incluido ningún dato fiscal ni domicilio porque no se dispone de esa información
        en este momento; no debe inventarse.
      </p>
    </LegalPageLayout>
  );
}
