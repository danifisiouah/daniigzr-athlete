import type { Metadata } from 'next';
import { LegalPageLayout } from '@/components/ui/LegalPageLayout';
import { siteConfig } from '@/content/landing';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Información sobre el tratamiento de datos personales en daniigzr.athlete.',
  robots: { index: false, follow: true },
};

export default function PrivacidadPage() {
  return (
    <LegalPageLayout title="Política de privacidad">
      <p>
        Responsable del tratamiento: {siteConfig.professionalName} ({siteConfig.brandName}). Contacto:{' '}
        {siteConfig.contactEmail}.
      </p>
      <p>
        <strong>EDITAR:</strong> completar esta política con el detalle real de los datos que se
        recogen (formulario de solicitud, cookies técnicas, analítica si se activa), la finalidad
        del tratamiento, la base legal, el plazo de conservación, si se ceden datos a terceros
        (por ejemplo, al conectar el formulario a Formspree, Airtable u otro proveedor) y los
        derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad,
        indicando cómo ejercerlos.
      </p>
      <p>
        No se han incluido datos fiscales, domicilio ni número de registro porque no se dispone de
        ellos en este momento. No inventar esta información: debe añadirse cuando exista y se haya
        validado legalmente.
      </p>
      <p>
        El formulario de solicitud incluye una casilla de consentimiento explícito que debe
        marcarse para poder enviar la solicitud.
      </p>
    </LegalPageLayout>
  );
}
