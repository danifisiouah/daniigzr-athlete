// ============================================================================
// CONTENIDO CENTRAL DE LA LANDING — daniigzr.athlete
// ----------------------------------------------------------------------------
// Este archivo concentra TODOS los textos, enlaces y datos editables de la web.
// Para cambiar un titular, una pregunta frecuente, un testimonio o un enlace,
// edita únicamente este archivo: los componentes se limitan a renderizarlo.
//
// Busca los comentarios "EDITAR:" para localizar rápidamente los puntos que
// necesitan contenido real (fotografías, testimonios, enlaces sociales, etc.).
// ============================================================================

export const siteConfig = {
  brandName: 'daniigzr.athlete',
  professionalName: 'Daniel González',
  // Rol corto mostrado junto al nombre en la barra de navegación (se oculta en
  // móvil para que el logotipo no se apriete contra el botón de menú).
  professionalRoleShort: 'Fisio y entrenador',
  positioning: 'Entrenador de corredores y fisioterapeuta',
  // EDITAR: sustituir por la URL definitiva una vez desplegada la web.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.daniigzr-athlete.com',
  contactEmail: 'holadaniigzr@gmail.com',
  // Color de acento centralizado también en app/globals.css (--color-accent).
  accentColorHex: '#2954FF',
  locale: 'es_ES',
};

export const seo = {
  title: 'Entrenamiento online para corredores | daniigzr.athlete',
  description:
    'Entrenamiento online individualizado para corredores, con criterio de fisioterapeuta: fuerza para que tu cuerpo tolere el entrenamiento, series y ritmos de carrera, y seguimiento semanal. Asfalto y trail.',
};

// ----------------------------------------------------------------------------
// NAVEGACIÓN
// ----------------------------------------------------------------------------
export const navLinks = [
  { label: 'Cómo funciona', href: '/#proceso' },
  { label: 'Qué incluye', href: '/#que-incluye' },
  { label: 'Diferencias', href: '/#diferencias' },
  { label: 'Precios', href: '/#precios' },
  { label: 'Preguntas frecuentes', href: '/#faq' },
];

export const navCta = {
  label: 'Solicitar una plaza',
  href: '/#solicitud',
};

// ----------------------------------------------------------------------------
// HERO
// ----------------------------------------------------------------------------
export const hero = {
  eyebrow: 'ENTRENAMIENTO ONLINE PARA CORREDORES',
  title: 'Entrena para mejorar como corredor, con criterio de fisio.',
  subtitle:
    'Planificación individual de fuerza y carrera, adaptada a tu semana real y revisada cada semana por un fisioterapeuta que también compite.',
  primaryCta: { label: 'Solicitar una plaza', href: '/#solicitud' },
  secondaryCta: { label: 'Descubrir cómo funciona', href: '/#proceso' },
  indicators: [
    'Fuerza con criterio de fisio',
    'Series y ritmos de carrera',
    'Seguimiento semanal cercano',
  ],
  // Los dos motivos de entrada de la estrategia 2027. Cada bloque lleva al formulario.
  entryPaths: [
    {
      title: 'Vuelve a entrenar con confianza',
      text: 'Has tenido una lesión o un parón y quieres retomar sin volver a recaer. Planificamos tu vuelta paso a paso.',
      cta: { label: 'Solicitar una plaza', href: '/#solicitud' },
    },
    {
      title: 'Entrena con estructura',
      text: 'Corres con constancia pero sin un plan claro. Integramos la fuerza y la carrera para que progreses hacia tu objetivo.',
      cta: { label: 'Solicitar una plaza', href: '/#solicitud' },
    },
  ],
  // Para quien todavía no quiere contratar: la guía gratuita (llega en el correo de bienvenida).
  guideLink: {
    text: '¿Prefieres empezar por tu cuenta?',
    label: 'Descarga gratis la guía Corredor fuerte: tus primeras 4 semanas',
    href: 'https://elmapadelcorredor.beehiiv.com/subscribe',
  },
};

// Datos de la composición visual del hero (HeroTrainingDashboard).
// Simula una pantalla de una plataforma de entrenamiento: semana, carga, sesiones y mensaje.
export const heroDashboard = {
  weekLabel: 'Semana 6 · Bloque de fuerza',
  days: [
    { day: 'L', type: 'rest', label: 'Descanso' },
    { day: 'M', type: 'run', label: 'Rodaje suave' },
    { day: 'X', type: 'strength', label: 'Fuerza' },
    { day: 'J', type: 'run', label: 'Series' },
    { day: 'V', type: 'rest', label: 'Descanso' },
    { day: 'S', type: 'strength', label: 'Fuerza' },
    { day: 'D', type: 'run', label: 'Tirada larga' },
  ],
  loadChart: [42, 55, 48, 63, 58, 70, 66, 74],
  runSession: {
    title: 'Series en pista',
    detail: '8 × 400 m · Z4',
    distance: '10,2 km',
  },
  strengthSession: {
    title: 'Fuerza tren inferior',
    detail: 'Sentadilla búlgara · Peso muerto rumano',
    duration: '45 min',
  },
  coachMessage: {
    author: 'Daniel',
    text: 'Buen trabajo en la tirada larga. Esta semana bajamos un poco el volumen para asimilar la carga.',
  },
  progressCard: {
    label: 'Semanas sin molestias',
    value: '9',
  },
};

// ----------------------------------------------------------------------------
// PROBLEMA
// ----------------------------------------------------------------------------
export const problemSection = {
  eyebrow: 'ENTRENAR MÁS NO SIEMPRE ES ENTRENAR MEJOR',
  title: 'Puede que no te falte esfuerzo. Puede que te falte una dirección clara.',
  intro:
    'Muchos corredores entrenan con constancia, pero siguen teniendo dudas sobre qué hacer, cuánto correr o cómo combinar todas las piezas.',
  items: [
    'Encadenas molestias que nunca terminan de desaparecer.',
    'No sabes cómo integrar el entrenamiento de fuerza sin descuidar la carrera.',
    'Entrenas mucho, pero no tienes claro si realmente estás progresando.',
    'No entiendes por qué te lesionas ni cómo evitar que se repita.',
  ],
  closing:
    'Probablemente no necesitas hacer más. Necesitas que cada entrenamiento tenga un motivo.',
};

// ----------------------------------------------------------------------------
// PARA QUIÉN ES
// ----------------------------------------------------------------------------
export const audienceSection = {
  title: 'Un entrenamiento para corredores que quieren entrenar con criterio.',
  profiles: [
    'Quieres preparar una carrera concreta y mejorar tus marcas.',
    'Vienes de una lesión o un parón, o tienes molestias con frecuencia, y quieres volver a entrenar con confianza.',
    'No sabes cómo organizar tus semanas y necesitas adaptar el entrenamiento a tu vida.',
    'Practicas asfalto, trail o ambas modalidades, y quieres sentir que alguien supervisa tu proceso.',
  ],
  transparency: {
    title: 'Para quién no está pensado este entrenamiento',
    text:
      'Puede que este entrenamiento no sea para ti si buscas únicamente una tabla estándar, no quieres comunicar tus sensaciones o no estás dispuesto a mantener cierta constancia.',
  },
};

// ----------------------------------------------------------------------------
// PROCESO
// ----------------------------------------------------------------------------
export const processSection = {
  eyebrow: 'EL PROCESO',
  title: 'Antes de planificar, necesito entenderte.',
  steps: [
    {
      number: '01',
      title: 'Solicitud',
      description: 'Rellenas una solicitud inicial para conocer brevemente tu situación y tu objetivo. Después me pongo en contacto contigo para concretar la videollamada.',
    },
    {
      number: '02',
      title: 'Videollamada',
      description: 'Una videollamada de unos 20 minutos en un horario que te venga bien. Hablamos sobre tu experiencia, tu forma de entrenar y lo que esperas conseguir.',
    },
    {
      number: '03',
      title: 'Evaluación inicial',
      description: 'Analizamos tu historial deportivo, tus molestias, tus entrenamientos anteriores y varias pruebas funcionales en vídeo.',
    },
    {
      number: '04',
      title: 'Planificación',
      description: 'Diseño una planificación individualizada de carrera y fuerza adaptada a tu contexto.',
    },
    {
      number: '05',
      title: 'Seguimiento semanal',
      description: 'Revisamos cómo respondes al entrenamiento y ajustamos el plan según tus sensaciones, evolución y disponibilidad.',
    },
    {
      number: '06',
      title: 'Revisión de progreso',
      description: 'De forma periódica revisamos juntos cómo está funcionando el proceso y qué conviene ajustar.',
    },
  ],
};

// ----------------------------------------------------------------------------
// EVALUACIÓN INICIAL
// ----------------------------------------------------------------------------
export const evaluationSection = {
  eyebrow: 'NO EMPEZAMOS CON UNA TABLA',
  title: 'Primero construimos una imagen completa de ti como corredor.',
  intro:
    'Antes de diseñar la primera semana, necesito entender tu situación. No solo cuántos kilómetros corres, sino cómo es tu vida, qué has vivido entrenando, qué molestias aparecen y qué te está limitando.',
  areas: [
    {
      title: 'Tu vida',
      description: 'Trabajo, horarios, familia, descanso y disponibilidad real.',
    },
    {
      title: 'Historia deportiva',
      description: 'Experiencia, volumen, entrenamientos previos y aprendizajes.',
    },
    {
      title: 'Objetivos',
      description: 'Carreras, marcas y motivos personales.',
    },
    {
      title: 'Lesiones y molestias',
      description: 'Qué aparece, cuándo aparece, cómo evoluciona y qué has probado.',
    },
    {
      title: 'Pruebas funcionales',
      description: 'Vídeos sencillos para valorar movilidad, fuerza, estabilidad y control.',
    },
    {
      title: 'Forma de entrenar',
      description: 'Ritmos, cargas, distribución semanal, fuerza y recuperación.',
    },
  ],
  closing: 'La planificación empieza después de entender el problema, no antes.',
};

// ----------------------------------------------------------------------------
// QUÉ INCLUYE
// ----------------------------------------------------------------------------
export const servicesSection = {
  eyebrow: 'TODO LO QUE NECESITAS PARA AVANZAR',
  title: 'Más que una planificación semanal.',
  services: [
    {
      icon: 'CalendarRange',
      title: 'Planificación individualizada',
      description: 'Cada semana combina fuerza, series, rodajes y descanso, adaptada a tu objetivo, tu disponibilidad y tu evolución.',
    },
    {
      icon: 'Dumbbell',
      title: 'Fuerza con criterio de fisio',
      description: 'Sesiones de fuerza integradas con la carrera, para que tu cuerpo tolere mejor el entrenamiento y reducir el riesgo de lesión.',
    },
    {
      icon: 'LineChart',
      title: 'Seguimiento y revisión continua',
      description: 'Revisamos periódicamente cómo respondes al entrenamiento para ajustar la carga y entender qué está funcionando, antes de acumular problemas.',
    },
    {
      icon: 'MessageCircle',
      title: 'Recursos y contacto directo',
      description: 'Vídeos explicativos de cada ejercicio, y contacto directo conmigo para resolver dudas, sensaciones o imprevistos.',
    },
  ],
};

// ----------------------------------------------------------------------------
// DIFERENCIAS
// ----------------------------------------------------------------------------
export const comparisonSection = {
  eyebrow: 'UNA FORMA DIFERENTE DE ENTRENAR ONLINE',
  title: 'No se trata de encajarte en un plan. Se trata de construir el plan alrededor de ti.',
  generic: {
    title: 'Un plan genérico',
    items: [
      'Mismas semanas para todos.',
      'Sin evaluación inicial.',
      'Fuerza añadida sin contexto.',
      'Pocos ajustes.',
      'Sin análisis de molestias.',
      'El corredor debe adaptarse al plan.',
    ],
  },
  individual: {
    title: 'El entrenamiento individualizado',
    items: [
      'Evaluación completa.',
      'Planificación adaptada.',
      'Carrera y fuerza integradas.',
      'Ajustes semanales.',
      'Seguimiento de molestias.',
      'El plan se adapta al corredor.',
    ],
  },
};

// ----------------------------------------------------------------------------
// MI ENFOQUE (SOBRE MÍ)
// ----------------------------------------------------------------------------
export const aboutSection = {
  title: 'Entrenamiento y fisioterapia dentro del mismo proceso.',
  // Fotografía real en public/images/daniel-photo.jpg (ver AboutSection.tsx).
  paragraphs: [
    'Soy Daniel González, fisioterapeuta, entrenador y corredor.',
    'Mi forma de trabajar nace de unir tres perspectivas: la experiencia de entrenar, el conocimiento del rendimiento y la comprensión de las lesiones.',
    'Por eso el trabajo de fuerza tiene tanto peso en mis planificaciones: es la base para que tu cuerpo tolere el entrenamiento, reducir el riesgo de lesión y rendir mejor corriendo, sin descuidar la preparación específica de carrera (series, ritmos y tiradas) que también marca la diferencia.',
    'No busco que completes el plan a cualquier precio. Busco que entiendas el proceso, que puedas mantener la continuidad y que llegues a tus objetivos con confianza.',
  ],
  pillars: ['Rendimiento', 'Continuidad', 'Autonomía'],
  method: {
    label: 'Mi método',
    steps: ['Carga', 'Adaptación', 'Rendimiento'],
  },
};

// ----------------------------------------------------------------------------
// TESTIMONIOS
// ----------------------------------------------------------------------------
// PROVISIONAL: testimonios inventados a petición de Daniel para tener la
// sección presentable mientras no existan reseñas reales. NO son de atletas
// reales — sustituir por testimonios auténticos antes de promocionar la web
// o de mandar tráfico real (mostrar reseñas inventadas como si fueran de
// clientes reales puede ser publicidad engañosa si se queda así en producción).
interface TestimonialEntry {
  name: string;
  runnerType: string;
  goal: string;
  quote: string;
  result: string;
  // EDITAR: ruta de la fotografía real del atleta (ej. '/images/testimonio-1.jpg').
  // Mientras no se indique, la tarjeta muestra un avatar con las iniciales del nombre.
  photo?: string;
}

const testimonials: TestimonialEntry[] = [
  {
    name: 'Marta S.',
    runnerType: 'Corredora popular de asfalto',
    goal: 'Preparar su primera media maratón',
    quote:
      'Antes entrenaba un poco a mi aire, sin saber muy bien si lo estaba haciendo bien. Ahora cada semana tiene un motivo y entreno con mucha más confianza.',
    result: 'Terminó su primera media maratón sintiéndose fuerte.',
  },
  {
    name: 'Javier R.',
    runnerType: 'Corredor de trail',
    goal: 'Volver a entrenar después de una lesión',
    quote:
      'Venía arrastrando molestias en la rodilla desde hacía tiempo. El trabajo de fuerza me ha ayudado a coger confianza y a entrenar sin miedo a que volviera a aparecer.',
    result: 'Lleva varios meses entrenando con normalidad y sin molestias.',
  },
  {
    name: 'Laura M.',
    runnerType: 'Corredora que compagina running con trabajo y familia',
    goal: 'Organizar mejor sus semanas de entrenamiento',
    quote:
      'Lo que más valoro es que la planificación se adapta a mí, no al revés. Cuando una semana se complica, ajustamos y seguimos, sin sentir que empiezo de cero.',
    result: 'Ha ganado constancia y mejorado sus sensaciones entrenando.',
  },
];

export const testimonialsSection = {
  // Sección oculta (enabled: false) porque los testimonios de arriba no son de
  // atletas reales. Cambiar a true solo cuando se sustituyan por testimonios
  // reales con permiso de cada atleta.
  enabled: false,
  eyebrow: 'EXPERIENCIAS REALES',
  title: 'El proceso se entiende mejor a través de quienes ya lo han vivido.',
  testimonials,
  // Métricas de ejemplo desactivadas por defecto: no mostrar en producción hasta
  // disponer de datos reales. Activar showMetrics: true cuando existan cifras reales.
  showMetrics: false,
  metricLabels: ['Carrera preparada', 'Tiempo entrenando', 'Mejora conseguida', 'Semanas sin molestias'],
};

// ----------------------------------------------------------------------------
// PREGUNTAS FRECUENTES
// ----------------------------------------------------------------------------
export const faqSection = {
  eyebrow: 'PREGUNTAS FRECUENTES',
  title: 'Todo lo que necesitas saber antes de empezar.',
  items: [
    {
      question: '¿Hay permanencia?',
      answer:
        'No. El servicio se plantea mes a mes. La idea es trabajar el tiempo necesario para construir un proceso útil, pero no existe una permanencia obligatoria.',
    },
    {
      question: '¿Cuánto tiempo debería entrenar contigo?',
      answer:
        'Depende de tu objetivo. Preparar una carrera, volver después de una lesión o construir una base sólida requieren plazos diferentes.',
    },
    {
      question: '¿Qué ocurre si aparece una lesión o una molestia?',
      answer:
        'La asesoría es entrenamiento, no tratamiento. Si aparece una molestia, revisaremos la situación y adaptaremos la carga. Si un caso necesita valoración o tratamiento presencial, te lo diré y te orientaré hacia el profesional adecuado.',
    },
    {
      question: '¿Puedo empezar aunque nunca haya entrenado fuerza?',
      answer: 'Sí. Las sesiones se adaptarán a tu experiencia, material disponible y nivel inicial.',
    },
    {
      question: '¿Sirve para corredores de trail?',
      answer: 'Sí. La planificación puede adaptarse a asfalto, montaña o una combinación de ambas modalidades.',
    },
    {
      question: '¿Qué pasa si una semana no puedo entrenar?',
      answer: 'El plan se adapta a tu vida. Si surge un viaje, trabajo, enfermedad o imprevisto, reorganizaremos la semana.',
    },
    {
      question: '¿Con cuánta antelación recibiré la planificación?',
      answer:
        'La planificación se entregará con tiempo suficiente para revisar la semana y organizar tus horarios. Este detalle podrá concretarse durante la videollamada inicial.',
    },
    {
      question: '¿Tengo contacto directo contigo?',
      answer: 'Sí. El seguimiento y la comunicación forman parte del servicio.',
    },
    {
      question: '¿Necesito gimnasio?',
      answer: 'No necesariamente. El trabajo de fuerza puede adaptarse al material que tengas disponible.',
    },
    {
      question: '¿Cuándo puedo empezar?',
      answer: 'Después de enviar la solicitud, revisaremos tu caso y concretaremos una videollamada inicial.',
    },
  ],
};

// ----------------------------------------------------------------------------
// PRECIOS
// ----------------------------------------------------------------------------
// EDITAR: cambia availability.status a 'waitlist' cuando no queden plazas.
export const pricingSection = {
  eyebrow: 'PRECIOS',
  title: 'Elige cómo quieres entrenar.',
  plans: [
    {
      name: 'Fuerza',
      price: '50 €',
      period: '/mes',
      description: 'Planificación individual de fuerza para corredores, adaptada a tus días y a tu material.',
      features: ['Planificación semanal de fuerza', 'Seguimiento semanal', 'Vídeos de cada ejercicio', 'Contacto directo'],
    },
    {
      name: 'Fuerza + carrera',
      price: '75 €',
      period: '/mes',
      description: 'Tu entrenamiento completo: fuerza, rodajes, series y tiradas, organizado alrededor de tu objetivo.',
      features: ['Planificación semanal de fuerza y carrera', 'Seguimiento semanal', 'Vídeos de cada ejercicio', 'Contacto directo'],
      highlighted: true,
    },
  ],
  note: 'Pago mensual, sin permanencia. Empezamos con una videollamada de unos 20 minutos para conocerte.',
  availability: {
    status: 'open' as 'open' | 'waitlist',
    openLabel: 'Plazas abiertas',
    waitlistLabel: 'Plazas completas: apúntate a la lista de espera con el formulario',
  },
  cta: { label: 'Solicitar una plaza', href: '/#solicitud' },
};

// ----------------------------------------------------------------------------
// FORMULARIO DE SOLICITUD
// ----------------------------------------------------------------------------
export const applicationFormSection = {
  eyebrow: 'PRIMER PASO',
  title: 'Solicita tu plaza.',
  intro:
    'Cuéntame un poco sobre ti. Te respondo personalmente en menos de 24 horas para valorar si este entrenamiento encaja con lo que necesitas.',
  submitLabel: 'Enviar solicitud',
  successMessage: 'Solicitud enviada correctamente. Revisaré tu caso y recibirás una respuesta próximamente.',
  blockerOptions: [
    'Volver a entrenar tras una lesión o un parón',
    'Falta de estructura',
    'Mejorar mi marca o preparar una carrera',
    'Integrar la fuerza',
    'Otro',
  ],
  daysOptions: ['1–2 días', '3–4 días', '5 o más días'],
  planOptions: ['Fuerza (50 €/mes)', 'Fuerza + carrera (75 €/mes)', 'Aún no lo sé'],
  discoveryOptions: [
    'Instagram',
    'YouTube',
    'Facebook',
    'Newsletter',
    'Biblioteca de ejercicios',
    'Recomendación de otro corredor',
    'Google / búsqueda',
    'Otro',
  ],
};

// ----------------------------------------------------------------------------
// CTA FINAL
// ----------------------------------------------------------------------------
export const finalCtaSection = {
  title: 'Tu objetivo no necesita otro plan genérico. Necesita un proceso construido alrededor de ti.',
  text: 'Da el primer paso y cuéntame qué estás preparando, qué te está frenando y cómo te gustaría entrenar.',
  cta: { label: 'Solicitar una plaza', href: '/#solicitud' },
  smallPrint: 'Enviar la solicitud no implica ningún compromiso.',
};

// ----------------------------------------------------------------------------
// FOOTER
// ----------------------------------------------------------------------------
// Enlaces reales de Instagram, YouTube y newsletter ya configurados.
export const footerConfig = {
  description: 'Entrenamiento online para corredores: fuerza, prevención y rendimiento en carrera.',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/daniigzr.athlete/', platform: 'instagram' },
    { label: 'YouTube', href: 'https://www.youtube.com/@daniigzr', platform: 'youtube' },
  ],
  newsletter: {
    label: 'Newsletter — El Mapa del Corredor',
    href: 'https://elmapadelcorredor.beehiiv.com',
  },
  legalLinks: [
    { label: 'Aviso legal', href: '/aviso-legal' },
    { label: 'Política de privacidad', href: '/privacidad-datos' },
    { label: 'Política de cookies', href: '/cookies' },
  ],
};
