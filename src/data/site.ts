/** Fuente única de precios del plan (home, JSON-LD y preguntas frecuentes leen de aquí). */
export const PLAN = { mensual: 99, anual: 990, setup: 99, usuarioExtra: 9, waExtra: 15 } as const;
import Layout from '../layouts/Layout.astro';
import DemoForm from '../components/DemoForm.astro';

// WhatsApp de ventas de PymsFlow (849-853-3969)
export const whatsapp = (text: string) => "https://wa.me/18498533969?text=" + encodeURIComponent(text);
export const canales = [
  { titulo: "Atiende por mensajería", items: ["WhatsApp", "Instagram", "Messenger", "Formularios de tu web"] },
  { titulo: "Publica en tus redes", items: ["Instagram", "Facebook", "TikTok", "YouTube", "LinkedIn", "X", "Threads", "Pinterest", "Google Business Profile"] },
  { titulo: "Capta con anuncios", items: ["Meta Ads", "Google Ads", "TikTok Ads", "LinkedIn Ads", "Pinterest Ads", "Microsoft Ads"] },
  { titulo: "Conecta tu negocio", items: ["WordPress", "Shopify", "Wix", "Webflow", "HubSpot", "Salesforce", "HighLevel", "Google Analytics", "Search Console", "Stripe"] },
];
export const pilares = [
  {
    titulo: "Responde al instante",
    lema: "Atención con IA, a cualquier hora",
    texto: "text-emerald-400",
    borde: "hover:border-emerald-500/40",
    puntos: [
      "Contesta con los servicios, precios y políticas de tu negocio. En tiendas, con el precio y la existencia del momento.",
      "Entiende las notas de voz: las transcribe y las responde como cualquier mensaje.",
      "Te pasa el chat con un resumen cuando el cliente pide una persona, envía un comprobante o hace un reclamo.",
    ],
  },
  {
    titulo: "Organiza cada oportunidad",
    lema: "Control de tu proceso comercial",
    texto: "text-emerald-400",
    borde: "hover:border-emerald-500/40",
    puntos: [
      "WhatsApp, Instagram, Facebook y los formularios de tu web en una sola bandeja.",
      "Cada prospecto en su etapa del embudo, con el historial de la conversación.",
      "Ves quién espera respuesta y desde cuándo, y de qué anuncio o búsqueda llegó.",
    ],
  },
  {
    titulo: "Vende más",
    lema: "Menos oportunidades perdidas",
    texto: "text-emerald-400",
    borde: "hover:border-emerald-500/40",
    puntos: [
      "Te avisa cuando un prospecto está listo, con lo que pidió y sus datos.",
      "Te recuerda las cotizaciones sin respuesta y te sugiere qué escribir.",
      "Responde las reseñas de Google y los comentarios desde el mismo lugar.",
    ],
  },
];
export const whatsappDemoUrl =whatsapp("¡Hola equipo PymsFlow! Quiero una demostración guiada de 15 minutos de PymsFlow para el WhatsApp de mi empresa.");
