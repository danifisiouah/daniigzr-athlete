// ============================================================================
// FUNCIÓN DE ENVÍO DEL FORMULARIO DE SOLICITUD
// ----------------------------------------------------------------------------
// Este archivo NO está conectado a ningún backend todavía. Su única misión
// actual es centralizar el punto de integración para que, cuando exista un
// destino real, solo haga falta modificar esta función (no el componente
// ApplicationForm ni el resto de la web).
//
// IMPORTANTE: mientras no se conecte una integración real, esta función NO
// persiste los datos en ningún sitio (ni base de datos, ni email, ni hoja de
// cálculo). Solo registra la solicitud en la consola del navegador durante
// desarrollo para poder probar el flujo de UI. No presentar esto como un
// envío real en producción sin conectar antes una de las opciones de abajo.
// ============================================================================

export interface ApplicationFormData {
  name: string;
  email: string;
  phone: string;
  age: string;
  location: string;
  runnerType: string;
  mainGoal: string;
  availableDays: string;
  injuryHistory: string;
  desiredOutcome: string;
  discoverySource: string;
  privacyAccepted: boolean;
}

export interface SubmitApplicationResult {
  success: boolean;
  error?: string;
}

export async function submitApplication(
  data: ApplicationFormData
): Promise<SubmitApplicationResult> {
  // --------------------------------------------------------------------
  // OPCIÓN 1 — Formspree (la más rápida de conectar sin backend propio)
  // ACTIVA: en cuanto definas NEXT_PUBLIC_FORMSPREE_ENDPOINT en .env.local
  // (ver .env.example), cada solicitud te llegará por email a través de
  // Formspree. Mientras esa variable no exista, se usa el modo de desarrollo
  // de más abajo (solo consola, nada se envía a ningún sitio).
  // --------------------------------------------------------------------
  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      return { success: response.ok };
    } catch {
      return { success: false, error: 'No se ha podido conectar con Formspree.' };
    }
  }

  // --------------------------------------------------------------------
  // OPCIÓN 2 — Resend (envío de email transaccional desde una API route)
  // --------------------------------------------------------------------
  // Crear app/api/solicitudes/route.ts que reciba este `data` por POST y
  // llame al SDK de Resend desde el servidor (nunca exponer la API key en
  // el cliente). Aquí solo haría falta:
  // const response = await fetch('/api/solicitudes', { method: 'POST', body: JSON.stringify(data) });

  // --------------------------------------------------------------------
  // OPCIÓN 3 — Supabase (guardar la solicitud en una tabla `applications`)
  // --------------------------------------------------------------------
  // import { createClient } from '@supabase/supabase-js';
  // const supabase = createClient(url, anonKey);
  // const { error } = await supabase.from('applications').insert([data]);
  // return { success: !error, error: error?.message };

  // --------------------------------------------------------------------
  // OPCIÓN 4 — Airtable (vía su API REST, ideal para gestionar leads a mano)
  // --------------------------------------------------------------------
  // fetch(`https://api.airtable.com/v0/<BASE_ID>/<TABLE_NAME>`, { ... })

  // --------------------------------------------------------------------
  // OPCIÓN 5 — Base de datos propia
  // --------------------------------------------------------------------
  // Crear una API route (app/api/solicitudes/route.ts) que inserte `data`
  // en tu base de datos (Postgres, MySQL, etc.) mediante tu ORM habitual.

  // --------------------------------------------------------------------
  // OPCIÓN 6 — Automatización externa (Zapier, Make, n8n...)
  // --------------------------------------------------------------------
  // fetch('<URL_DEL_WEBHOOK>', { method: 'POST', body: JSON.stringify(data) })

  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.info(
      '[submit-application] Ninguna integración conectada todavía. Datos recibidos (solo visibles en consola, no se han guardado en ningún sitio):',
      data
    );
  }

  return { success: true };
}
