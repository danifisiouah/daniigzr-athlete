# daniigzr.athlete — landing page

Landing page del entrenamiento online individualizado para corredores de **Daniel González** (`daniigzr.athlete`): fuerza para prevenir lesiones y preparación específica de carrera. Construida con Next.js (App Router) + TypeScript + Tailwind CSS + Lucide Icons.

## 1. Instalar el proyecto

Requisitos: Node.js 18.18 o superior (recomendado 20+).

```bash
npm install
```

## 2. Ejecutar en local

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Los cambios en el código se reflejan al momento.

Otros comandos disponibles:

```bash
npm run build   # build de producción
npm run start   # sirve el build de producción
npm run lint    # ESLint
```

## 3. Cambiar textos

Todo el contenido editable (titulares, descripciones, preguntas frecuentes, testimonios, servicios, textos de botones, enlaces, datos de contacto) está centralizado en un único archivo:

```
content/landing.ts
```

Edita ese archivo y guarda: no hace falta tocar ningún componente para cambiar un texto.

## 4. Cambiar colores

Todos los colores de la web están centralizados como variables CSS en:

```
app/globals.css → :root
```

El color de acento (azul eléctrico por defecto) es `--color-accent`. Para cambiarlo, sustituye el valor HSL (formato `H S% L%`, sin la función `hsl()`) por el de tu nuevo color. El resto de la web (botones, iconos, enlaces activos, etc.) se actualizará automáticamente porque todo referencia esa variable a través de `tailwind.config.ts`.

## 5. Sustituir fotografías

Actualmente todas las imágenes son placeholders locales en SVG (no hay fotos de stock ni imágenes externas):

- `public/images/daniel-photo.jpg` → fotografía profesional de Daniel (sección "Mi enfoque"). Ya es la foto real; para cambiarla por otra, sustituye el archivo (manteniendo el nombre) o actualiza la ruta en `components/sections/AboutSection.tsx`.
- Foto de cada testimonio: mientras no exista, la tarjeta muestra automáticamente un avatar con las iniciales del nombre. Para poner la foto real de un atleta, añade el archivo en `public/images/` e indica su ruta en el campo `photo` de ese testimonio en `content/landing.ts` (`testimonialsSection.testimonials`).
- `app/icon.svg` → favicon provisional. Sustitúyelo por el logotipo/isotipo definitivo (puede seguir siendo `.svg` o convertirse a `.png`).

## 6. Añadir o editar testimonios

En `content/landing.ts`, dentro de `testimonialsSection.testimonials`, cada testimonio tiene esta forma:

```ts
{
  name: 'Nombre del atleta',
  runnerType: 'Tipo de corredor',
  goal: 'Objetivo',
  quote: 'Texto del testimonio',
  result: 'Resultado conseguido',
}
```

Los textos actuales están marcados como contenido provisional ("Añadir aquí el testimonio real..."). Sustitúyelos por testimonios reales antes de publicar. Las métricas agregadas (carrera preparada, tiempo entrenando, etc.) están desactivadas (`showMetrics: false`) hasta que existan cifras reales verificadas.

## 7. Conectar el formulario de solicitud

El formulario (`components/sections/ApplicationForm.tsx`) llama a una única función central:

```
lib/submit-application.ts
```

Ese archivo **no está conectado a ningún backend todavía** (solo registra la solicitud en la consola durante desarrollo). Dentro del archivo encontrarás bloques de comentarios ya preparados para conectar, sin tocar el componente del formulario:

- **Formspree** (la opción más rápida sin backend propio)
- **Resend** (email transaccional vía API route)
- **Supabase** (guardar en una tabla `applications`)
- **Airtable** (API REST)
- **Base de datos propia** (API route + tu ORM)
- **Automatización externa** (Zapier, Make, n8n mediante webhook)

Copia `.env.example` como `.env.local` y rellena las variables necesarias según la integración elegida.

## 8. Conectar Calendly, WhatsApp, Google Analytics y Meta Pixel

- **Calendly / WhatsApp**: no están conectados todavía. El sitio deja preparados los botones de llamada a la acción (`Solicitar una plaza`); puedes sustituir su `href` en `content/landing.ts` (`navCta`, `hero.primaryCta`, `finalCtaSection.cta`) por un enlace directo a Calendly o a un chat de WhatsApp (`https://wa.me/<numero>`) cuando decidas activarlo, o añadir un botón adicional donde lo necesites.
- **Google Analytics 4**: define `NEXT_PUBLIC_GA_MEASUREMENT_ID` en `.env.local`. El componente `Analytics` (`lib/analytics.tsx`), ya incluido en `app/layout.tsx`, cargará el script automáticamente solo si la variable existe.
- **Meta Pixel**: define `NEXT_PUBLIC_META_PIXEL_ID` en `.env.local`. Mismo mecanismo que GA4.

Mientras estas variables no estén definidas, no se carga ningún script de terceros ni se instala ninguna cookie no esencial (por eso no hay banner de cookies activo). Si activas GA4, Meta Pixel u otra herramienta similar, revisa si necesitas añadir un banner de consentimiento antes de publicar.

## 9. Cambiar enlaces sociales y de contacto

En `content/landing.ts` → `footerConfig`:

```ts
socials: [
  { label: 'Instagram', href: '#', platform: 'instagram' },
  { label: 'YouTube', href: '#', platform: 'youtube' },
],
newsletter: { label: 'Newsletter', href: '#' },
```

Sustituye los `href: '#'` por las URLs reales. El correo de contacto se cambia en `siteConfig.contactEmail`.

## 10. Páginas legales

`app/privacidad-datos`, `app/aviso-legal` y `app/cookies` son plantillas provisionales, claramente marcadas en la propia página, pendientes de revisión por un profesional legal antes de publicarse. No contienen datos fiscales, domicilio ni información inventada.

## 11. Desplegar en Vercel

1. Sube el proyecto a un repositorio de GitHub (o similar).
2. Entra en [vercel.com](https://vercel.com), pulsa "Add New Project" e importa el repositorio.
3. Vercel detectará automáticamente que es un proyecto Next.js (no requiere configuración adicional).
4. Añade las variables de entorno de `.env.example` que necesites (sitio, Formspree, GA4, Meta Pixel) en la configuración del proyecto en Vercel.
5. Despliega. En despliegues posteriores, cada `git push` a la rama principal genera un nuevo deploy automáticamente.

## Estructura del proyecto

```
app/            Rutas de Next.js (App Router): página principal, páginas legales, metadata, sitemap y robots
components/
  nav/          Navegación (Navbar, MobileMenu)
  ui/           Componentes de interfaz reutilizables (botones, cabeceras de sección, etc.)
  sections/     Una sección de la landing por archivo
content/        landing.ts — todo el contenido editable
lib/            Funciones de integración (envío del formulario, analítica)
hooks/          useInView — animación de aparición al hacer scroll
public/         Imágenes locales (placeholders) y favicon
```

## Pendiente de contenido real antes de publicar

- Testimonios reales (`content/landing.ts` → `testimonialsSection`).
- Dominio final (`NEXT_PUBLIC_SITE_URL` en `.env.local`).
- Integración real del formulario de solicitud: activar `NEXT_PUBLIC_FORMSPREE_ENDPOINT` en `.env.local` (ver `lib/submit-application.ts`).
- Revisión legal de las páginas de privacidad, aviso legal y cookies.

Ya resueltos: fotografía profesional de Daniel y enlaces sociales (Instagram, YouTube, newsletter).

