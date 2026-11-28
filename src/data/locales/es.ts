import { SiteContent } from '../../types';
import { ASSETS } from '../shared';

export const esContent: SiteContent = {
  metaTitle: 'MarketingWizards — Agencia de Marketing Digital, Ingeniería Web y SEO',
  nav: {
    services: 'Servicios',
    portfolio: 'Proyectos',
    about: 'Nosotros',
    blog: 'Artículos',
    contact: 'Contacto',
    cta: 'Solicitar Presupuesto',
    skipToContent: 'Saltar al contenido principal',
    menuLabel: 'Abrir menú de navegación',
    closeMenuLabel: 'Cerrar menú de navegación',
    switchLanguageLabel: 'Seleccionar idioma',
  },
  hero: {
    kicker: 'Tánger, Marruecos · Entrega Internacional en 6 Idiomas',
    headline: 'Sitios web y estrategias SEO diseñados para un crecimiento medible.',
    subheadline:
      'MarketingWizards desarrolla sitios rápidos orientados a conversión, arquitecturas SEO técnicas y campañas digitales multimercado para empresas ambiciosas en Europa, Norteamérica y todo el mundo.',
    primaryCta: 'Agendar una Consulta',
    secondaryCta: 'Ver Proyectos',
    imageAlt: 'Estación de trabajo minimalista mostrando una interfaz web de MarketingWizards en portátil',
    stats: [
      {
        value: '14+',
        label: 'Años en Producción',
        context: 'Sistemas web y crecimiento desde 2012',
      },
      {
        value: '180+',
        label: 'Sitios Lanzados',
        context: 'En React, WordPress, Webflow y Shopify',
      },
      {
        value: '+142%',
        label: 'Aumento Tráfico Orgánico',
        context: 'Promedio medido en 6 meses de SEO',
      },
      {
        value: '6',
        label: 'Idiomas Soportados',
        context: 'EN · FR · ES · IT · NL · DE',
      },
    ],
  },
  capabilities: {
    kicker: 'Capacidades Clave',
    heading: 'Diseño, ingeniería web y captación integrados bajo un mismo techo.',
    subheading:
      'Cada proyecto conecta la claridad visual con la velocidad técnica y el posicionamiento en buscadores, uniendo presencia de marca y resultados comerciales.',
    viewAll: 'Ver Todos los Servicios',
    items: [
      {
        id: 'custom-web',
        number: '01.',
        category: 'development',
        categoryLabel: 'Ingeniería Web',
        title: 'Desarrollo de Sitios Web a Medida y Dinámicos',
        summary:
          'Plataformas corporativas adaptables, interfaces React, ecosistemas WordPress y aplicaciones dinámicas diseñadas para cargar en menos de un segundo y administrarse con facilidad.',
        deliverables: [
          'Desarrollo a medida en React, WordPress, Webflow y Squarespace',
          'Portales dinámicos PHP, Node y SQL con paneles de gestión',
          'Accesibilidad WCAG AA y arquitectura multilingüe',
          'Optimización Core Web Vitals y control técnico',
        ],
        outcomeMetric: 'Objetivo Lighthouse 95+ en cada lanzamiento',
        featured: true,
        image: ASSETS.webflowWorkspace,
      },
      {
        id: 'seo-ai-search',
        number: '02.',
        category: 'seo',
        categoryLabel: 'SEO y Búsqueda IA',
        title: 'SEO Técnico y Optimización para Búsqueda IA',
        summary:
          'Captación orgánica basada en datos que combina auditorías técnicas de rastreo, marcado estructurado, contenido de autoridad y visibilidad en buscadores asistidos por IA.',
        deliverables: [
          'Auditoría técnica completa y arquitectura de indexación',
          'Jerarquía semántica on-page y mapa de palabras clave',
          'Datos estructurados JSON-LD y visibilidad en búsqueda IA',
          'SEO local, nacional e internacional multilingüe',
        ],
        outcomeMetric: '+140% sesiones orgánicas cualificadas en 6 meses',
        featured: true,
      },
      {
        id: 'ecommerce',
        number: '03.',
        category: 'commerce',
        categoryLabel: 'E-Commerce',
        title: 'Tiendas Online Orientadas a Conversión',
        summary:
          'Tiendas de alto rendimiento en Shopify, WooCommerce y BigCommerce diseñadas para reducir el abandono en el pago, gestionar catálogos complejos y aumentar el pedido medio.',
        deliverables: [
          'Arquitectura UX de producto y carrito optimizada',
          'Configuración multidivisa y tienda multilingüe',
          'Integración de pagos, envíos y sistemas ERP',
        ],
        outcomeMetric: '28% menos abandono de carrito de media',
        image: ASSETS.ecommerceMockup,
      },
      {
        id: 'digital-marketing',
        number: '04.',
        category: 'seo',
        categoryLabel: 'Campañas de Crecimiento',
        title: 'Publicidad de Pago y Redes Sociales',
        summary:
          'Campañas disciplinadas de búsqueda, publicidad social y pruebas de páginas de destino optimizadas por coste por lead cualificado y retorno real.',
        deliverables: [
          'Arquitectura de campañas Google Ads y Meta',
          'Páginas de aterrizaje enfocadas en conversión',
          'Seguimiento de atribución e informes mensuales de ROI',
        ],
        outcomeMetric: '3,4x retorno mediano sobre inversión publicitaria',
      },
      {
        id: 'ceo-branding',
        number: '05.',
        category: 'branding',
        categoryLabel: 'Estrategia de Marca',
        title: 'Branding Corporativo y de Directivos',
        summary:
          'Sistemas de posicionamiento para fundadores, ejecutivos y empresas en expansión que unifican identidad visual, mensaje editorial y autoridad digital.',
        deliverables: [
          'Posicionamiento ejecutivo y marco de mensajería',
          'Identidad visual y guías tipográficas',
          'Espacios de liderazgo editorial y dossiers de prensa',
        ],
        outcomeMetric: 'Reconocimiento coherente en cada punto de contacto',
      },
      {
        id: 'maintenance',
        number: '06.',
        category: 'development',
        categoryLabel: 'Soporte Continuo',
        title: 'Mantenimiento Web, Seguridad y Soporte',
        summary:
          'Monitorización proactiva, parches de seguridad, optimización de velocidad, corrección de errores y mejoras continuas para mantener tu plataforma estable.',
        deliverables: [
          'Copias de seguridad diarias y refuerzo de seguridad',
          'Resolución rápida de incidencias y actualizaciones CMS',
          'Informes mensuales de rendimiento y disponibilidad',
        ],
        outcomeMetric: 'SLA de disponibilidad del 99,9% con soporte prioritario',
      },
    ],
  },
  featuredWork: {
    kicker: 'Proyectos Destacados',
    heading: 'Proyectos reales en arquitectura interior, selección europea y marcas globales.',
    subheading:
      'Explora sitios web y campañas diseñados por nuestro equipo. Selecciona cualquier proyecto para ver el alcance, los entregables y visitar el sitio en vivo.',
    viewAll: 'Ver Todo el Portfolio',
    inspectProject: 'Ver Caso de Estudio',
    visitLiveSite: 'Visitar Sitio',
  },
  process: {
    kicker: 'Metodología de Entrega',
    heading: 'Cómo convertimos una estrategia en un activo digital rentable.',
    subheading:
      'Un proceso transparente en cuatro fases que elimina conjeturas, protege los plazos y alinea cada decisión de diseño con objetivos comerciales claros.',
    steps: [
      {
        number: '01',
        title: 'Auditoría y Diagnóstico Comercial',
        description:
          'Analizamos tu sitio actual, huella SEO, competencia y recorrido del cliente para definir KPI concretos, arquitectura web y prioridades multilingües.',
        deliverable: 'Hoja de Ruta y Mapa Técnico',
      },
      {
        number: '02',
        title: 'Arquitectura de Interfaz y Marca',
        description:
          'Diseñamos maquetas a medida y accesibles alineadas con tu identidad, priorizando la jerarquía visual, la lectura cómoda y las rutas de conversión.',
        deliverable: 'Sistema de Diseño y Prototipos',
      },
      {
        number: '03',
        title: 'Ingeniería Full-Stack y SEO',
        description:
          'Construimos páginas rápidas y adaptables con HTML semántico limpio, SEO técnico, marcado estructurado y analítica preconfigurada.',
        deliverable: 'Entorno de Pruebas y Control Core Web Vitals',
      },
      {
        number: '04',
        title: 'Lanzamiento y Crecimiento Continuo',
        description:
          'Tras publicar el sitio, monitorizamos posiciones SEO, mejoramos la conversión y ofrecemos soporte técnico y actualizaciones constantes.',
        deliverable: 'Despliegue y Revisión Mensual',
      },
    ],
  },
  whyUs: {
    kicker: 'Por Qué MarketingWizards',
    heading: 'Ejecución senior sin burocracia de agencia.',
    subheading:
      'Nuestros clientes continúan con nosotros porque hablamos claro, cumplimos los plazos y creamos sistemas digitales mantenibles que aumentan su valor con el tiempo.',
    imageAlt: 'Bocetos de wireframes UX en un cuaderno junto a un móvil sobre una mesa de madera',
    points: [
      {
        title: 'Enfoque Comercial Primero',
        description:
          'Estructuramos cada página alrededor de la intención del usuario, la cualificación de contactos y llamadas a la acción claras.',
      },
      {
        title: '14+ Años de Dominio Multiplataforma',
        description:
          'Experiencia real en React, WordPress, Shopify, Webflow, Squarespace y PHP/SQL para recomendar la tecnología adecuada para tu equipo.',
      },
      {
        title: 'Accesibilidad Europea y Global',
        description:
          'Desde Marruecos y Europa hasta Norteamérica, construimos sitios localizados en varios idiomas con SEO hreflang y cumplimiento WCAG AA.',
      },
      {
        title: 'Responsabilidad Directa de Principio a Fin',
        description:
          'Desde la auditoría inicial hasta el mantenimiento posterior, trabajas directamente con los estrategas e ingenieros que ejecutan tu proyecto.',
      },
    ],
  },
  testimonials: {
    kicker: 'Opiniones de Clientes',
    heading: 'Resultados medibles reportados por los equipos con los que trabajamos.',
    subheading:
      'Colaboraciones a largo plazo basadas en fiabilidad técnica, informes transparentes y generación constante de oportunidades.',
    items: [
      {
        id: 'ryan',
        quote:
          'MarketingWizards rehízo nuestro sitio web y reestructuró nuestra captación digital desde cero. En un solo trimestre duplicamos las consultas cualificadas y redujimos el coste por contacto.',
        author: 'Ryan Brooks',
        role: 'Director General',
        company: 'Brooks Advisory Group',
        outcome: '2,1x Leads Cualificados / Mes',
      },
      {
        id: 'olivia',
        quote:
          'Combinaron ingeniería web precisa con campañas de búsqueda y pago muy disciplinadas. La visibilidad en nuestros mercados clave creció de forma constante con reportes claros.',
        author: 'Olivia Carter',
        role: 'VP de Crecimiento',
        company: 'Veridian Commerce',
        outcome: '+138% Ingresos Orgánicos en 6 Meses',
      },
      {
        id: 'emily',
        quote:
          'Antes nuestro sitio anticuado restaba credibilidad ante clientes corporativos. La nueva web carga en menos de un segundo y aumentó de inmediato las reservas de demos.',
        author: 'Emily Parker',
        role: 'Fundadora',
        company: 'Northstar Logistics',
        outcome: '+64% Reservas de Consulta',
      },
      {
        id: 'daniel',
        quote:
          'Valoramos cómo integraron posicionamiento de marca, SEO técnico y desarrollo limpio. Nuestro sitio refleja ahora el nivel del estudio y genera clientes cada mes.',
        author: 'Daniel Walker',
        role: 'Socio Principal',
        company: 'Walker & Co. Architecture',
        outcome: 'Top 3 en 18 Términos Clave',
      },
      {
        id: 'sophia',
        quote:
          'Proactivos, comunicativos y muy técnicos. MarketingWizards modernizó toda nuestra presencia web e implantó una medición clara del retorno de campaña.',
        author: 'Sophia Mitchell',
        role: 'Directora de Marketing',
        company: 'Meridian Health Clinics',
        outcome: 'ROAS Verificado de 3,6x',
      },
      {
        id: 'michael',
        quote:
          'Gracias a su rediseño y auditoría SEO técnica, ahora superamos a competidores históricos y atraemos clientes B2B cualificados en múltiples mercados internacionales.',
        author: 'Michael Thompson',
        role: 'Director de Operaciones',
        company: 'Apex Global Supply',
        outcome: '+165% Tráfico Orgánico Internacional',
      },
    ],
  },
  ctaBand: {
    kicker: 'Inicia un Proyecto',
    heading: '¿Listo para construir una presencia digital más rápida y rentable?',
    subheading:
      'Solicita una consulta gratuita de 30 minutos. Revisaremos tu sitio actual, identificaremos mejoras inmediatas de SEO y trazaremos un plan claro.',
    primaryCta: 'Solicitar Consulta Gratuita',
    secondaryCta: 'Explorar Proyectos',
  },
  servicesPage: {
    kicker: 'Capacidades y Tecnología',
    heading: 'Ingeniería web integral, posicionamiento SEO y crecimiento de marca.',
    subheading:
      'Filtra nuestras capacidades por disciplina para revisar entregables, experiencia en plataformas y nuestra metodología SEO.',
    filterAll: 'Todos los Servicios',
    filterDev: 'Ingeniería Web',
    filterSeo: 'SEO y Crecimiento',
    filterCommerce: 'E-Commerce',
    filterBranding: 'Marca',
    deliverablesLabel: 'Entregables Incluidos',
    requestServiceCta: 'Consultar Este Servicio',
    platformsHeading: 'Plataformas y Frameworks que Desarrollamos',
    platformsSubheading:
      'Ya necesites una aplicación React a medida, una web editorial en Webflow o una tienda WordPress o Shopify, entregamos código limpio y escalable.',
    platforms: [
      {
        name: 'React y Tailwind CSS',
        role: 'Aplicaciones Web Modernas',
        description: 'Interfaces rápidas por componentes con soporte multilingüe, accesibilidad e integraciones API.',
      },
      {
        name: 'WordPress y WooCommerce',
        role: 'CMS Flexible y Editorial',
        description: 'Temas a medida ligeros, seguridad reforzada, caché avanzada y gestión sencilla de contenidos.',
      },
      {
        name: 'Webflow',
        role: 'Sitios de Marketing de Diseño',
        description: 'Sitios adaptables con colecciones CMS estructuradas para que tu equipo edite sin fricción.',
      },
      {
        name: 'Shopify y BigCommerce',
        role: 'E-Commerce Escalable',
        description: 'Tiendas optimizadas para pago rápido en móvil, múltiples monedas y fidelización.',
      },
      {
        name: 'Squarespace y Wix Studio',
        role: 'Lanzamientos Ágiles',
        description: 'Rediseños completos, migraciones limpias, extensiones CSS/JS y reestructuración SEO.',
      },
      {
        name: 'PHP, Node y SQL Dinámico',
        role: 'Portales Empresariales a Medida',
        description: 'Portales de miembros, paneles administrativos, optimización de bases de datos y automatización CRM.',
      },
    ],
    seoHeading: 'Nuestro Marco SEO y Búsqueda IA en 4 Pilares',
    seoSubheading:
      'Un posicionamiento sostenible exige rigor técnico, contenido relevante y autoridad externa coordinados.',
    seoPillars: [
      {
        number: '01.',
        title: 'SEO Técnico y Rendimiento',
        description: 'Eliminamos bloqueos de rastreo y optimizamos la velocidad en escritorio y móvil.',
        items: [
          'Core Web Vitals y compresión de activos',
          'Sitemaps XML, canónicas y presupuesto de rastreo',
          'Datos estructurados JSON-LD para Google y motores IA',
          'Implementación limpia de hreflang multilingüe',
        ],
      },
      {
        number: '02.',
        title: 'Arquitectura On-Page y Semántica',
        description: 'Alineamos cada página con la intención de búsqueda comercial de tus clientes.',
        items: [
          'Agrupación temática de palabras clave por intención',
          'Jerarquía de encabezados semánticos y metadatos',
          'Enlazado interno estratégico para distribuir autoridad',
          'Diseño de páginas enfocado en conversión',
        ],
      },
      {
        number: '03.',
        title: 'Contenido y Visibilidad en Búsqueda IA',
        description: 'Publicamos respuestas estructuradas y verificables que destacan en resultados clásicos e IA.',
        items: [
          'Planes editoriales para consultas de alta intención',
          'Localización nativa en varios idiomas europeos',
          'Definición clara de entidades y pruebas cuantitativas',
          'Actualización continua de páginas clave',
        ],
      },
      {
        number: '04.',
        title: 'Autoridad Externa y Visibilidad Local',
        description: 'Construimos señales de confianza duraderas que fortalecen tu dominio.',
        items: [
          'Relaciones públicas digitales y enlaces editoriales',
          'Google Business Profile y citas locales precisas',
          'Análisis de brechas frente a competidores',
          'Informes mensuales claros de posiciones y leads',
        ],
      },
    ],
  },
  portfolioPage: {
    kicker: 'Portfolio de Clientes',
    heading: 'Sitios web diseñados para ofrecer claridad, velocidad y conversión.',
    subheading:
      'Cada vista previa corresponde a un proyecto real entregado por nuestro equipo. Haz clic en cualquier trabajo para revisar su enfoque técnico y resultados.',
    filters: {
      all: 'Todos los Proyectos',
      web: 'Diseño Web',
      ecommerce: 'E-Commerce',
      branding: 'Marca y Editorial',
      multilingual: 'Multilingue',
    },
    modal: {
      close: 'Cerrar vista previa',
      challenge: 'El Reto',
      solution: 'Nuestro Enfoque',
      deliverables: 'Entregables Clave',
      platform: 'Plataforma',
      impact: 'Resultado Medido',
      startSimilar: 'Iniciar un Proyecto Similar',
      visitLiveSite: 'Visitar Sitio Web',
      scrollHint: 'Desplázate dentro de la vista para explorar el diseño completo',
    },
    items: [
      {
        id: 'luxury-design-tangier',
        title: 'Luxury Design',
        client: 'Luxury Design — Tánger',
        industry: 'Arquitectura Interior, Mobiliario a Medida y Cocinas',
        category: 'branding',
        categoryLabel: 'Marca y Editorial',
        platform: 'Web Multilingüe, SEO y Campañas de Marca',
        metric: '+155% Consultas Cualificadas de Showroom en 6 Meses',
        summary:
          'Sitio insignia multilingüe, arquitectura SEO técnica y campañas digitales para la firma referente en Tánger de arquitectura interior, cocinas modernas y mobiliario de lujo.',
        challenge:
          'Luxury Design necesitaba un showroom digital refinado capaz de mostrar proyectos residenciales, hoteleros y corporativos y captar solicitudes cualificadas en Marruecos y Europa.',
        solution:
          'Desarrollamos una plataforma web multilingüe rápida organizada por líneas clave (mobiliario, cocinas modernas, parquet, textiles y exteriores), apoyada en SEO regional y campañas digitales.',
        deliverables: [
          'Diseño y Desarrollo Web',
          'SEO Técnico y Marketing de Búsqueda',
          'Configuración Web Multilingüe',
          'Branding y Campañas Digitales',
        ],
        image: ASSETS.portfolio.luxuryDesign,
        imageFit: 'center',
        liveUrl: 'https://www.luxurydesign.ma/fr/',
        featured: true,
      },
      {
        id: 'fisa-bv-netherlands',
        title: 'FISA BV',
        client: 'FISA BV — Utrecht, Países Bajos',
        industry: 'Selección de Personal en Transporte, Logística y Administración',
        category: 'multilingual',
        categoryLabel: 'Multilingüe',
        platform: 'Web a Medida, SEO y Campañas de Reclutamiento',
        metric: '+128% Leads Cualificados de Empresas y Candidatos',
        summary:
          'Plataforma corporativa orientada a conversión, posicionamiento en buscadores y branding digital para una agencia neerlandesa de empleo especializada en transporte y logística.',
        challenge:
          'En un sector de contratación muy competitivo en Países Bajos, FISA BV necesitaba un sitio ágil y fiable capaz de convertir tanto empresas logísticas como candidatos desde el móvil.',
        solution:
          'Creamos una presencia B2B europea preparada para múltiples idiomas, con marketing de búsqueda enfocado en puestos de transporte y campañas de marca empleadora.',
        deliverables: [
          'Diseño y Desarrollo Web',
          'SEO y Marketing de Búsqueda',
          'Configuración Web Multilingüe',
          'Branding y Campañas Digitales',
        ],
        image: ASSETS.portfolio.fisaBv,
        imageFit: 'center',
        liveUrl: 'https://fisabv.nl',
        featured: true,
      },
      {
        id: 'ground-up-truss-haus',
        title: 'Ground Up — Truss Haus',
        client: 'Ground Up Architecture',
        industry: 'Arquitectura y Diseño de Interiores',
        category: 'web',
        categoryLabel: 'Diseño Web',
        platform: 'Web Adaptable a Medida',
        metric: '+84% Consultas de Proyectos Privados en 4 Meses',
        summary:
          'Portfolio arquitectónico de fondo oscuro que resalta proyectos residenciales contemporáneos mediante fotografía espacial a pantalla completa.',
        challenge:
          'El estudio buscaba un portfolio sobrio donde la fotografía arquitectónica protagonizara la experiencia sin distracciones visuales.',
        solution:
          'Diseñamos una retícula minimalista con narrativas fijas por proyecto, galerías WebP progresivas y contacto directo para consultas.',
        deliverables: ['Diseño Editorial a Medida', 'Galería Progresiva', 'Navegación Móvil', 'SEO Técnico'],
        image: ASSETS.portfolio.trussHaus,
        featured: false,
      },
      {
        id: 'enueke-foundation',
        title: 'Enueke Foundation',
        client: 'Fundación Enueke',
        industry: 'Educación y ONG Juvenil',
        category: 'multilingual',
        categoryLabel: 'Multilingüe',
        platform: 'Plataforma Web Bilingüe FR / EN',
        metric: '+112% Solicitudes de Socios Internacionales',
        summary:
          'Sitio institucional bilingüe francés/inglés que impulsa la modernización educativa y el liderazgo juvenil en África Occidental.',
        challenge:
          'La fundación requería una presencia accesible y fiable tanto para docentes francófonos como para donantes internacionales.',
        solution:
          'Construimos una jerarquía editorial clara con selector de idioma, pilares de intervención estructurados y flujos de captación simplificados.',
        deliverables: ['Arquitectura Bilingüe FR/EN', 'Catálogo de Programas', 'Flujos de Reclutamiento', 'Accesibilidad WCAG'],
        image: ASSETS.portfolio.enueke,
        featured: true,
      },
      {
        id: 'goldenberry-farms',
        title: 'Goldenberry Farms',
        client: 'Goldenberry Farms',
        industry: 'Exportación Agroalimentaria y Trazabilidad',
        category: 'multilingual',
        categoryLabel: 'Multilingüe',
        platform: 'WordPress Multilingüe',
        metric: '+95% Consultas de Importadores B2B',
        summary:
          'Plataforma multilingüe centrada en la trazabilidad agrícola desde el cultivo hasta el distribuidor internacional.',
        challenge:
          'Los compradores mayoristas necesitaban consultar trazabilidad, certificaciones y catálogos estacionales en varios idiomas.',
        solution:
          'Diseñamos una experiencia visual clara con localización multilingüe, fichas interactivas de producto y formularios B2B.',
        deliverables: ['Localización Multilingüe', 'Narrativa de Trazabilidad', 'Catálogo de Productos', 'Captación B2B'],
        image: ASSETS.portfolio.goldenberry,
        featured: false,
      },
      {
        id: 'garrett-field-estancia',
        title: 'Garrett Field Estancia',
        client: 'Garrett Field',
        industry: 'Finca de Eventos de Lujo y Polo',
        category: 'branding',
        categoryLabel: 'Marca y Editorial',
        platform: 'Squarespace a Medida',
        metric: '3,2x Reservas de Visitas Privadas',
        summary:
          'Sitio patrimonial elegante para una histórica finca de polo y celebraciones de lujo fundada en 1959.',
        challenge:
          'Transmitir el carácter histórico del lugar mientras se agilizan las solicitudes de visita privada para organizadores.',
        solution:
          'Combinamos tipografía editorial clásica, galerías seleccionadas, vídeo integrado y un recorrido de reserva sin fricción.',
        deliverables: ['Diseño Web de Marca', 'Galerías Multimedia', 'Integración de Vídeo', 'Embudo de Visitas'],
        image: ASSETS.portfolio.garrettField,
      },
      {
        id: 'sharlas-law',
        title: "Sharla's Law, PL",
        client: 'Sharla J. Edwards, Esq.',
        industry: 'Despacho Jurídico de Propiedad Intelectual',
        category: 'branding',
        categoryLabel: 'Marca y Editorial',
        platform: 'Tema WordPress a Medida',
        metric: '+76% Consultas Jurídicas Agendadas',
        summary:
          'Plataforma jurídica ejecutiva dirigida a emprendedores, creadores y marcas en propiedad intelectual y contratos.',
        challenge:
          'Comunicar rigor legal y autoridad profesional resultando cercana para fundadores creativos.',
        solution:
          'Creamos un diseño contrastado con áreas de práctica bien estructuradas, prueba social y reserva directa de consultas.',
        deliverables: ['Posicionamiento Ejecutivo', 'Arquitectura de Práctica', 'Embudo de Consulta', 'SEO Jurídico Local'],
        image: ASSETS.portfolio.sharlasLaw,
      },
      {
        id: 'cult-aesthetics',
        title: 'CULT Aesthetics Conferences',
        client: 'CULT Aesthetics',
        industry: 'Medicina Estética y Eventos',
        category: 'ecommerce',
        categoryLabel: 'E-Commerce',
        platform: 'Shopify y Venta de Entradas',
        metric: 'Ediciones Agotadas en 3 Semanas',
        summary:
          'Sitio editorial de conferencias y membresía creado para vender plazas de formación y conectar especialistas acreditados.',
        challenge:
          'Acelerar la venta de entradas para retiros formativos exclusivos filtrando claramente los requisitos de admisión.',
        solution:
          'Estructuramos una página de conversión detallada con temario, criterios de elegibilidad y solicitud de invitación directa.',
        deliverables: ['Página de Conversión', 'Flujo de Entradas', 'Galería Editorial', 'Captación por Email'],
        image: ASSETS.portfolio.cultAesthetics,
      },
      {
        id: 'allison-villa',
        title: 'Allison Villa — Práctica Ejecutiva',
        client: 'Allison Villa',
        industry: 'Coaching, Podcast y Programas Digitales',
        category: 'branding',
        categoryLabel: 'Marca y Editorial',
        platform: 'CMS a Medida y Embudo Quiz',
        metric: '+120% Registros en Lista de Espera',
        summary:
          'Ecosistema de marca personal que integra programas de acompañamiento, podcast, blog editorial y cuestionario interactivo.',
        challenge:
          'Reunir servicios individuales, formación online, episodios de podcast y newsletter en una plataforma serena y coherente.',
        solution:
          'Diseñamos una experiencia cálida con navegación clara entre programas, cuestionario de diagnóstico y artículos.',
        deliverables: ['Sistema de Marca Personal', 'Cuestionario Interactivo', 'Hub de Podcast y Blog', 'Optimización SEO'],
        image: ASSETS.portfolio.allisonVilla,
      },
      {
        id: 'torren-foot',
        title: 'Torren Foot — Hub de Gira Mundial',
        client: 'Torren Foot Management',
        industry: 'Música y Espectáculos en Vivo',
        category: 'ecommerce',
        categoryLabel: 'E-Commerce',
        platform: 'Web a Medida y Entradas Seated',
        metric: '+58% Conversión Directa de Lista de Fans',
        summary:
          'Sitio de gira de alto contraste que integra fechas internacionales de festivales, venta directa de entradas y suscripción de fans.',
        challenge:
          'Convertir el tráfico móvil de festivales en venta de entradas y registros directos por email/SMS sin demoras.',
        solution:
          'Construimos una experiencia móvil en tonos oscuros con calendario Seated en vivo y módulo rápido de suscripción.',
        deliverables: ['Web de Artista a Medida', 'API de Entradas', 'Embudo de Fans', 'Optimización de Velocidad'],
        image: ASSETS.portfolio.torrenFoot,
      },
      {
        id: 'why-oh-why-music',
        title: 'Why Oh Why Music',
        client: 'Why Oh Why Studios',
        industry: 'Composición Musical para Cine y TV',
        category: 'web',
        categoryLabel: 'Diseño Web',
        platform: 'CMS Portfolio a Medida',
        metric: 'Carga del Archivo Multimedia en < 1,2s',
        summary:
          'Archivo editorial limpio para producciones musicales originales emitidas en HBO, Viceland y documentales internacionales.',
        challenge:
          'Presentar decenas de créditos televisivos y reels audiovisuales a supervisores musicales manteniendo una carga rápida.',
        solution:
          'Desarrollamos una galería ligera con carga diferida, directorio de compositores y contacto directo para licencias.',
        deliverables: ['Galería de Archivo', 'CMS de Compositores', 'Carga Diferida', 'Flujo de Licencias'],
        image: ASSETS.portfolio.whyOhWhy,
      },
    ],
  },
  aboutPage: {
    kicker: 'Sobre MarketingWizards',
    heading: 'Catorce años uniendo rigor técnico y crecimiento comercial.',
    subheading:
      'Somos una agencia digital multidisciplinar que ayuda a empresas y organizaciones internacionales a convertir su sitio web en un motor fiable de negocio.',
    storyHeading: 'Construida sobre disciplina, claridad y resultados comprobables.',
    storyParagraphs: [
      'MarketingWizards nació de una convicción práctica: demasiadas empresas invierten en sitios visualmente atractivos el día del estreno que no posicionan en buscadores, cargan lento en móvil o no convierten visitas.',
      'Durante más de 14 años, nuestros estrategas, diseñadores e ingenieros han lanzado más de 180 sitios en producción y campañas multicanal sobre React, WordPress, Webflow, Shopify y plataformas dinámicas.',
      'Desde nuestra sede en Tánger, Marruecos, y con soporte nativo en seis idiomas europeos, acompañamos a clientes en Europa, Norteamérica y MENA que valoran la comunicación directa y los resultados reales.',
    ],
    imageAlt: 'Cuaderno de wireframes UX de MarketingWizards y prototipo móvil sobre mesa de madera',
    valuesHeading: 'Cómo Trabajamos',
    values: [
      {
        number: '01.',
        title: 'Claridad Antes que Complejidad',
        description:
          'Estrategia comprensible, interfaces limpias y bases de código mantenibles que tu equipo interno puede gestionar con autonomía.',
      },
      {
        number: '02.',
        title: 'El Rendimiento es Diseño',
        description:
          'Velocidad, accesibilidad e indexación SEO se integran desde el inicio del proyecto, nunca como un parche final.',
      },
      {
        number: '03.',
        title: 'Medidos por Ingresos',
        description:
          'Evaluamos cada proyecto por leads cualificados, cuota orgánica y mejora de conversión, no por métricas vacías.',
      },
      {
        number: '04.',
        title: 'Preparados para Europa y el Mundo',
        description:
          'El soporte en inglés, francés, español, italiano, neerlandés y alemán garantiza una comunicación natural en cada mercado.',
      },
    ],
    globalHeading: 'Alcance Global, Precisión Local',
    globalDescription:
      'Desde nuestra sede en Tánger, Marruecos, trabajamos con equipos internacionales en Europa, Norteamérica, Oriente Medio y África.',
    regions: [
      {
        city: 'Tánger, Marruecos',
        region: 'Sede Central',
        focus: 'Marketing estratégico, ingeniería web, SEO/SEM y centro multilingüe',
      },
      {
        city: 'Europa y Benelux',
        region: 'Mercados Europeos',
        focus: 'Localización en ES, FR, IT, NL y DE, accesibilidad europea y crecimiento B2B',
      },
      {
        city: 'Norteamérica e Internacional',
        region: 'Entrega Global',
        focus: 'E-commerce transfronterizo, portales dinámicos y soporte técnico dedicado',
      },
    ],
  },
  blogPage: {
    kicker: 'Artículos y Análisis',
    heading: 'Guías prácticas sobre ingeniería web, SEO y crecimiento internacional.',
    subheading:
      'Métodos y aprendizajes técnicos escritos por los ingenieros y especialistas que desarrollan los sistemas de nuestros clientes.',
    readArticle: 'Leer Artículo',
    backToAll: 'Volver a Artículos',
    relatedHeading: 'Seguir Leyendo',
    posts: [
      {
        id: 'dynamic-website-design-redesign-seo',
        title: 'Diseño y Rediseño de Sitios Dinámicos y SEO: Plataformas que Escalan',
        category: 'Ingeniería Web',
        date: 'Marzo 2026',
        readTime: '5 min de lectura',
        author: 'Equipo de Ingeniería MarketingWizards',
        excerpt:
          'Cómo una arquitectura orientada a datos, componentes React modulares y SEO estructurado transforman una web estática en un sistema escalable.',
        image: ASSETS.dynamicDesign,
        sections: [
          {
            heading: 'Por Qué las Plantillas Estáticas Llegan a un Límite',
            paragraphs: [
              'Muchas empresas arrancan con plantillas rígidas para salir rápido al mercado. Al cabo de un año, los equipos de marketing no pueden publicar páginas localizadas ni conectar su CRM sin romper el diseño.',
              'Una arquitectura dinámica separa el contenido estructurado de la presentación, permitiendo publicar nuevos proyectos y versiones en varios idiomas manteniendo tiempos de carga óptimos.',
            ],
          },
          {
            heading: 'Proteger tu Capital SEO Durante un Rediseño',
            paragraphs: [
              'Uno de los errores más costosos al rediseñar un sitio es perder años de posicionamiento orgánico por URL rotas, metadatos eliminados o falta de redirecciones 301.',
              'En MarketingWizards, cada rediseño comienza con un rastreo completo, mapa de redirecciones ponderado por tráfico y validación de datos estructurados antes de publicar.',
            ],
          },
          {
            heading: 'Mejora Continua Tras el Lanzamiento',
            paragraphs: [
              'Un sitio de alto rendimiento evoluciona cada mes. Combinar código modular con revisiones analíticas permite afinar titulares, simplificar formularios y ampliar posiciones SEO.',
            ],
          },
        ],
      },
      {
        id: 'ai-search-optimization-technical-seo',
        title: 'SEO Técnico y Optimización para Búsqueda IA: Ganar Visibilidad en 2026',
        category: 'Estrategia SEO',
        date: 'Febrero 2026',
        readTime: '6 min de lectura',
        author: 'Práctica de Búsqueda MarketingWizards',
        excerpt:
          'Cómo el HTML semántico limpio, las entidades JSON-LD y el contenido respaldado por datos destacan tanto en Google como en respuestas IA.',
        image: ASSETS.webflowWorkspace,
        sections: [
          {
            heading: 'Cómo Ha Cambiado el Descubrimiento Online',
            paragraphs: [
              'Los compradores comparan proveedores tanto en resultados orgánicos tradicionales como en resúmenes generados por IA. Aunque los algoritmos cambien, la claridad técnica y la experiencia verificable siguen mandando.',
              'Las páginas lentas o llenas de palabras vacías quedan relegadas frente a contenidos rápidos, estructurados y centrados en responder preguntas reales de negocio.',
            ],
          },
          {
            heading: 'Cuatro Bases Técnicas Esenciales',
            paragraphs: [
              'Primero, una jerarquía de encabezados limpia y enlaces internos claros. Segundo, datos estructurados JSON-LD validados. Tercero, un LCP móvil por debajo de 1,8 segundos. Cuarto, casos de estudio con resultados medibles.',
            ],
          },
        ],
      },
      {
        id: 'bilingual-en-fr-global-accessibility',
        title: 'Diseñar Sitios Multilingües Accesibles para Mercados Europeos y Globales',
        category: 'UX Global',
        date: 'Enero 2026',
        readTime: '4 min de lectura',
        author: 'Equipo de Diseño MarketingWizards',
        excerpt:
          'Claves de expansión de texto, contraste WCAG AA, redacción nativa y SEO internacional al atender audiencias en seis idiomas.',
        image: ASSETS.wireframeDesk,
        sections: [
          {
            heading: 'Planificar la Expansión de Texto Desde el Inicio',
            paragraphs: [
              'Los textos en español, francés o alemán suelen ser entre un 15% y un 30% más largos que en inglés. Los botones y menús rígidos suelen desbordarse si no se diseñan pensando en varios idiomas.',
              'Al probar cada componente en múltiples idiomas desde el prototipo, el diseño se mantiene equilibrado y profesional en cualquier pantalla.',
            ],
          },
          {
            heading: 'Accesibilidad Técnica y Atributos de Idioma',
            paragraphs: [
              'La accesibilidad global va más allá de traducir: actualizar dinámicamente el atributo HTML lang, garantizar contrastes 4.5:1 y cuidar la navegación con teclado asegura una experiencia impecable.',
            ],
          },
        ],
      },
    ],
  },
  contactPage: {
    kicker: 'Contacto',
    heading: 'Cuéntanos sobre tu proyecto y tus objetivos de crecimiento.',
    subheading:
      'Comparte algunos detalles a continuación y un estratega senior te responderá en un día laborable en tu idioma con observaciones iniciales.',
    directHeading: 'Canales Directos',
    emailLabel: 'Correo Electrónico',
    phoneLabel: 'Teléfono',
    officeLabel: 'Sede Central',
    hoursLabel: 'Tiempo de Respuesta',
    hoursValue: 'En 1 día laborable (Lun–Vie, WET / CET)',
    languagesLabel: 'Idiomas de Consulta',
    languagesValue: 'EN · FR · ES · IT · NL · DE',
    formHeading: 'Solicitar Presupuesto',
    fields: {
      name: 'Nombre Completo',
      namePlaceholder: 'Carlos Mendoza',
      email: 'Correo Profesional',
      emailPlaceholder: 'carlos@empresa.es',
      phone: 'Teléfono',
      phonePlaceholder: '+212 661 40 37 38',
      postalCode: 'Código Postal',
      postalCodePlaceholder: '90000',
      service: 'Servicio Principal Requerido',
      serviceOptions: [
        'Diseño y Desarrollo Web a Medida',
        'SEO Técnico y Optimización Búsqueda IA',
        'Tienda E-Commerce (Shopify / WooCommerce)',
        'Publicidad Digital y Marketing de Crecimiento',
        'Estrategia de Marca y Directivos',
        'Mantenimiento Web y Soporte',
      ],
      source: '¿Cómo nos conociste?',
      sourceOptions: [
        'Búsqueda en Google',
        'Anuncio en Buscadores',
        'LinkedIn / Redes Sociales',
        'Recomendación de Cliente',
        'Perfil de Empresa en Google',
      ],
      message: 'Detalles del Proyecto',
      messagePlaceholder:
        'Cuéntanos sobre tu sitio actual, plazos estimados y principales metas comerciales...',
      submit: 'Enviar Solicitud',
      submitting: 'Enviando Solicitud...',
    },
    errors: {
      nameRequired: 'Por favor, introduce tu nombre completo.',
      emailInvalid: 'Por favor, introduce una dirección de correo válida.',
      phoneInvalid: 'Por favor, introduce un número de teléfono válido (al menos 7 dígitos).',
      messageShort: 'Por favor, incluye una breve descripción de tu proyecto (mínimo 15 caracteres).',
    },
    success: {
      heading: 'Solicitud enviada — gracias.',
      body: 'Tu consulta se ha enviado directamente a info@marketingwizards.ma. Nuestro equipo responderá en un día laborable.',
      fallbackHeading: 'Listo para enviar desde tu correo.',
      fallbackBody:
        'El envío automático no pudo conectar desde esta red. Haz clic abajo para enviar tu solicitud pre-rellenada directamente a info@marketingwizards.ma.',
      sentToLabel: 'Destinatario',
      openEmailApp: 'Abrir Correo Pre-rellenado para info@marketingwizards.ma',
      summaryTitle: 'Resumen de la Solicitud',
      resetButton: 'Enviar Otra Solicitud',
    },
  },
  footer: {
    description:
      'MarketingWizards es una agencia integral de marketing digital e ingeniería web que ayuda a las empresas a crecer mediante sitios rápidos, SEO técnico y campañas medibles.',
    navTitle: 'Agencia',
    servicesTitle: 'Servicios',
    contactTitle: 'Contacto',
    serviceLinks: [
      { label: 'Ingeniería Web a Medida', category: 'development' },
      { label: 'SEO y Búsqueda IA', category: 'seo' },
      { label: 'Soluciones E-Commerce', category: 'commerce' },
      { label: 'Estrategia de Marca', category: 'branding' },
    ],
    languageLabel: 'Idioma',
    copyright: '© 2026 MarketingWizards. Todos los derechos reservados.',
  },
};
