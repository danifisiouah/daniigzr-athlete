// ============================================================================
// INTEGRACIÓN DE ANALÍTICA (Google Analytics 4 y Meta Pixel)
// ----------------------------------------------------------------------------
// Desactivado por defecto. No se carga ningún script de terceros mientras
// las variables de entorno correspondientes no estén definidas, por lo que
// actualmente esta web NO utiliza cookies no esenciales ni de terceros.
//
// Para activar:
// 1. Añade NEXT_PUBLIC_GA_MEASUREMENT_ID y/o NEXT_PUBLIC_META_PIXEL_ID en
//    tu archivo .env.local (ver .env.example).
// 2. Importa <Analytics /> (exportado desde este mismo archivo) en
//    app/layout.tsx, dentro de <body>, después del contenido principal.
// 3. Si activas analítica o píxeles publicitarios, revisa si necesitas
//    añadir un banner de consentimiento de cookies antes de cargarlos en
//    producción (actualmente no incluido porque no hace falta).
// ============================================================================

import Script from 'next/script';

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

/**
 * Envía un evento personalizado a Google Analytics (si está configurado).
 * Útil, por ejemplo, para registrar el envío del formulario de solicitud:
 *   trackEvent('application_submitted');
 */
export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;

  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (GA_MEASUREMENT_ID && typeof gtag === 'function') {
    gtag('event', eventName, params);
  }

  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  if (META_PIXEL_ID && typeof fbq === 'function') {
    fbq('trackCustom', eventName, params);
  }
}

/**
 * Componente a incluir en app/layout.tsx para cargar los scripts de GA4 y
 * Meta Pixel únicamente cuando sus IDs están configurados.
 */
export function Analytics() {
  return (
    <>
      {GA_MEASUREMENT_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `}
          </Script>
        </>
      )}

      {META_PIXEL_ID && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
    </>
  );
}
