import { ServiceItem, WorkStep, TargetAudience } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    id: "instagram-profesional",
    title: "Instagram Profesional",
    description: "Creación y optimización de tu cuenta para convertir visitas casuales en clientes reales.",
    extendedIntro: "Tu biografía, enlace, historias destacadas y diseño visual actúan como la vidriera digital de tu negocio. Si no transmite profesionalismo, estás perdiendo clientes de inmediato.",
    benefits: [
      "Optimización SEO con palabras clave del sector",
      "Rediseño y estructura visual de la cuadrícula",
      "Biografía persuasiva orientada a la conversión"
    ],
    iconName: "Instagram"
  },
  {
    id: "contenido-organico",
    title: "Contenido Orgánico",
    description: "Estrategia constante para fidelizar a tu audiencia y construir autoridad en tu nicho.",
    extendedIntro: "Genera confianza a través del valor. Creamos pilares de contenido para educar, entretener, conectar y vender sin sonar pesado o repetitivo.",
    benefits: [
      "Planificación mensual de contenidos",
      "Guiones estructurados para Reels de alto impacto",
      "Carruseles educativos e historias diarias"
    ],
    iconName: "FileText"
  },
  {
    id: "meta-ads",
    title: "Meta Ads",
    description: "Gestión experta de anuncios pagados para atraer potenciales clientes de manera predecible.",
    extendedIntro: "La publicidad de pago te permite aparecer frente a personas que ya están buscando lo que ofreces o son altamente afines a tu marca.",
    benefits: [
      "Segmentación precisa por zona geográfica y demográficos",
      "Creación de creativos que captan la atención",
      "Optimización de costos por lead adquirido"
    ],
    iconName: "TrendingUp"
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    description: "Creación de páginas web rápidas, optimizadas y preparadas para captar registros y llamadas.",
    extendedIntro: "No lances tráfico de anuncios a un sitio web disperso. Una landing page con un único objetivo multiplica tus tasas de conversión.",
    benefits: [
      "Estructura orientada a la venta directa",
      "Optimización de carga ultrarrápida para celulares",
      "Integración de formularios limpios de contacto"
    ],
    iconName: "Globe"
  },
  {
    id: "automatizaciones",
    title: "Automatizaciones",
    description: "Flujos automatizados simples para responder de inmediato y ahorrar horas de trabajo manual.",
    extendedIntro: "El tiempo de respuesta es clave. Si un potencial cliente te escribe, responder automáticamente duplica la probabilidad de cierre.",
    benefits: [
      "Automatización de palabras clave tipo 'INFO' por DM",
      "Envío instantáneo de recursos gratuitos (Lead Magnets)",
      "Recordatorios automáticos para agendamiento de llamadas"
    ],
    iconName: "Cpu"
  },
  {
    id: "estrategia-digital",
    title: "Estrategia de Embudos",
    description: "Embudos de venta simples diseñados específicamente para captar y cerrar clientes sin fricciones.",
    extendedIntro: "Unimos todos los canales (redes, web, anuncios, mensajes) en una única ruta lógica que lleva al cliente desde el desconocimiento hasta la compra.",
    benefits: [
      "Diagnóstico completo del recorrido del comprador",
      "Diseño de embudo de captación directa",
      "Sistemas de maduración de prospectos"
    ],
    iconName: "GitMerge"
  }
];

export const WORK_STEPS: WorkStep[] = [
  {
    number: 1,
    title: "Analizamos tu negocio",
    description: "Hacemos un diagnóstico completo de tu situación actual, tu perfil de Instagram, tu web actual y tus competidores directos.",
    detail: "Buscamos los cuellos de botella donde estás perdiendo clientes potenciales y definimos la meta de conversión principal."
  },
  {
    number: 2,
    title: "Diseñamos la estrategia",
    description: "Creamos un plan personalizado a tu medida, definiendo los mensajes clave para el público ideal y los pilares estratégicos.",
    detail: "Elegimos los anzuelos de marketing (lead magnets) y el tipo de segmentación con mayor probabilidad de rentabilidad."
  },
  {
    number: 3,
    title: "Creamos tu estructura digital",
    description: "Desarrollamos las landings, configuramos tus campañas en el Administrador de Anuncios y ordenamos tus cuentas o automatizaciones.",
    detail: "Nos aseguramos de que todo esté conectado correctamente para medir cada clic, visita y consulta recibida."
  },
  {
    number: 4,
    title: "Lanzamos contenido y anuncios",
    description: "Ponemos en marcha la distribución de publicidad pagada y el contenido estratégico en tus perfiles activos.",
    detail: "Iniciamos el flujo de atracción de tráfico calificado hacia tus puntos de conversión."
  },
  {
    number: 5,
    title: "Optimizamos progresivamente",
    description: "Medimos resultados diariamente, ajustamos los creativos publicitarios, las audiencias y afinamos los mensajes para el cierre.",
    detail: "Buscamos constantemente reducir el costo de adquisición de clientes para estirar el rendimiento de tu presupuesto."
  }
];

export const TARGET_AUDIENCES: TargetAudience[] = [
  {
    id: "negocios-locales",
    title: "Negocios Físicos y Locales",
    description: "Centros de salud, estéticas, tiendas físicas, academias, gastronomía y servicios de cercanía.",
    keyStrategy: "Atracción por cercanía, anuncios geolocalizados y captación de reservas/visitas directas.",
    iconName: "MapPin"
  },
  {
    id: "negocios-online",
    title: "Negocios Online y E-commerce",
    description: "Marcas con venta a todo el país o servicios digitales globales que buscan escalar su facturación.",
    keyStrategy: "Embudos de conversión de compra directa, remarketing y anuncios de catálogo.",
    iconName: "ShoppingBag"
  },
  {
    id: "profesionales",
    title: "Profesionales Independientes",
    description: "Abogados, contadores, psicólogos, médicos, consultores, coaches y asesores especializados.",
    keyStrategy: "Posicionamiento de marca, generación de confianza y agendamiento interactivo de citas.",
    iconName: "Briefcase"
  },
  {
    id: "marcas-personales",
    title: "Marcas Personales y Creadores",
    description: "Expertos en nichos que quieren monetizar sus conocimientos construyendo una comunidad sólida.",
    keyStrategy: "Reels estratégicos, fomento de comunidad y captación de leads mediante recursos gratuitos.",
    iconName: "Sparkles"
  },
  {
    id: "emprendedores",
    title: "Emprendedores",
    description: "Pequeños equipos y startups lanzando un nuevo producto o servicio con recursos iniciales limitados.",
    keyStrategy: "Validación rápida de mercado, campañas de bajo costo y embudos de WhatsApp directo.",
    iconName: "Rocket"
  }
];
