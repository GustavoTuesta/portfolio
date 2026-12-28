import { PortfolioData } from './portfolio.models';

/**
 * Set this to '/cv-gustavo-tuesta.pdf' once the PDF file is placed inside `public/`.
 * While `null`, CV actions gracefully route to a prefilled email request so there is never a 404.
 */
const CV_URL: string | null = null;
const CONTACT_EMAIL = 'gustavo.tuesta.puse@gmail.com';
const CV_REQUEST_MAILTO = `mailto:${CONTACT_EMAIL}?subject=Solicitud%20de%20CV%20-%20Gustavo%20Tuesta`;

export const PORTFOLIO_DATA: PortfolioData = {
  navItems: [
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Experiencia', href: '#experiencia' },
    { label: 'Stack', href: '#stack' },
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Contacto', href: '#contacto' },
  ],
  hero: {
    name: 'Gustavo Tuesta',
    initials: 'GT',
    headline: 'Desarrollador Full Stack',
    location: 'Lima, Perú',
    availability: 'Disponible para oportunidades Full-Stack / Backend',
    experienceFact: '+1 año de experiencia en prácticas',
    summary:
      'Formado en Ingeniería de Software con Inteligencia Artificial (SENATI), con más de 1 año de experiencia en prácticas diseñando APIs, aplicaciones web y sistemas de automatización en producción.',
    primaryCtaLabel: 'Ver proyectos',
    primaryCtaHref: '#proyectos',
    cvUrl: CV_URL,
    cvDownloadLabel: 'Descargar CV',
    cvRequestLabel: 'Solicitar CV',
    cvRequestMailto: CV_REQUEST_MAILTO,
    metadata: [
      { label: 'Ubicación', value: 'Lima, Perú' },
      { label: 'Foco principal', value: 'Backend & Cloud' },
      { label: 'Experiencia', value: '+1 año en producción' },
      { label: 'Metodología', value: 'Scrum' },
    ],
  },
  experiences: [
    {
      id: 'technical-lead-fullstack-internship',
      role: 'Líder Técnico y Desarrollador Full-Stack (Prácticas)',
      period: 'Feb 2026 — Dic 2026',
      context: 'Sistema interno en producción · SOFI',
      highlights: [
        'Coordiné al equipo técnico en las áreas de frontend y backend bajo metodología Scrum, participando en el diseño y desarrollo de módulos clave en ambas capas.',
        'Construí SOFI, un sistema integral para la gestión de asistencia y supervisión de practicantes compuesto por una API en NestJS, una plataforma web en Next.js y un bot interactivo de Discord en Python.',
        'Implementé el registro de asistencia en un clic, el monitoreo en tiempo real de salas (validación de conexión desde computadora/laptop, control de pair programming y cierre automático por inactividad) y el cálculo automatizado de calificaciones según horas cumplidas.',
      ],
      stack: [
        'NestJS',
        'Next.js',
        'Python',
        'TypeScript',
        'PostgreSQL',
        'Prisma',
        'Discord Bot',
        'Scrum',
      ],
    },
    {
      id: 'automation-developer-internship',
      role: 'Desarrollador de Automatización (Prácticas)',
      period: 'Jul 2025 — Dic 2025',
      context: 'Automatización operativa · Monitoreo CCTV',
      highlights: [
        'Desarrollé una automatización en Python ejecutada antes del inicio de turno para evaluar de forma automática el estado operativo de cámaras CCTV.',
        'Implementé la generación programada de reportes estructurados en Excel con totales, cámaras activas, inactivas y distribución por área, reemplazando verificaciones manuales repetitivas.',
      ],
      stack: ['Python', 'Automatización', 'Excel', 'Reportes'],
    },
  ],
  projects: [
    {
      id: 'sofi-attendance-supervision-system',
      name: 'SOFI',
      subtitle: 'Sistema de Gestión de Asistencia y Supervisión',
      badge: 'Caso de estudio principal · Código privado',
      problem:
        'La gestión de asistencia, el control de presencia en salas de trabajo y la evaluación de horas de los practicantes dependían de seguimiento manual propenso a errores y demoras.',
      solution:
        'Sistema distribuido de tres componentes conectados a una base de datos relacional: un bot interactivo en Discord para registro y monitoreo continuo, una API central en NestJS con reglas de negocio y una aplicación web administrativa en Next.js.',
      role: 'Liderazgo técnico coordinando el equipo de frontend y backend bajo Scrum, más implementación directa de módulos en ambas capas.',
      highlights: [
        'Registro de asistencia en un clic desde Discord persistido en tiempo real.',
        'Monitoreo de salas: verificación de dispositivo de escritorio (no móvil) y cumplimiento de pair programming.',
        'Cierre automático de sesión ante desconexiones prolongadas fuera de sala.',
        'Cálculo y administración automatizada de calificaciones según horas efectivas.',
      ],
      stack: ['NestJS', 'Next.js', 'Python', 'TypeScript', 'PostgreSQL', 'Prisma', 'Discord API'],
      architectureNodes: [
        {
          id: 'bot',
          name: 'Bot de Discord',
          stack: 'Python',
          roleLabel: 'Interfaz operativa y telemetría',
          summary:
            'Canal de interacción diaria para los practicantes y vigilancia continua de presencia en salas.',
          responsibilities: [
            'Registro de entrada y salida en un clic directamente desde Discord.',
            'Verificación en tiempo real de conexión desde computadora o laptop (bloqueando sesiones móviles).',
            'Control de presencia en salas de pair programming y cierre automático ante inactividad prolongada.',
          ],
        },
        {
          id: 'api',
          name: 'API Backend',
          stack: 'NestJS · TypeScript',
          roleLabel: 'Núcleo de reglas de negocio',
          summary:
            'Servicio central que valida eventos de asistencia, aplica reglas operativas y expone endpoints para los clientes.',
          responsibilities: [
            'Orquestación de sesiones activas, validaciones de estado y trazabilidad de incidencias.',
            'Cálculo automatizado de calificaciones en función de las horas efectivas cumplidas.',
            'Integración unificada entre eventos del bot de Discord y la plataforma web administrativa.',
          ],
        },
        {
          id: 'db',
          name: 'Base de Datos',
          stack: 'PostgreSQL · Prisma',
          roleLabel: 'Persistencia relacional',
          summary:
            'Modelo relacional consistente para historial de asistencias, métricas de sala y evaluaciones.',
          responsibilities: [
            'Almacenamiento transaccional de jornadas, eventos de presencia y estados de sesión.',
            'Esquema tipado y migraciones controladas con Prisma ORM.',
            'Consultas agregadas para consolidación de horas y reportes de desempeño.',
          ],
        },
        {
          id: 'web',
          name: 'Web Administrativa',
          stack: 'Next.js · TypeScript',
          roleLabel: 'Supervisión y administración',
          summary:
            'Panel de control orientado a supervisores para consulta histórica, seguimiento operativo y gestión de notas.',
          responsibilities: [
            'Visualización estructurada de asistencias, horas acumuladas e incidencias por practicante.',
            'Administración y consulta de calificaciones calculadas automáticamente.',
            'Interfaz responsiva consumiendo la API central bajo permisos por rol.',
          ],
        },
      ],
    },
    // Future projects (e.g., an Azure AI conversational agent) can be appended here as additional ProjectItem entries.
  ],
  skillCategories: [
    {
      id: 'backend',
      index: '01',
      title: 'Backend',
      items: ['Node.js', 'NestJS', 'TypeScript', 'JavaScript', 'Python'],
    },
    {
      id: 'frontend',
      index: '02',
      title: 'Frontend',
      items: ['React', 'Next.js', 'Angular', 'Tailwind CSS'],
    },
    {
      id: 'databases-orm',
      index: '03',
      title: 'Bases de Datos y ORM',
      items: ['PostgreSQL', 'MySQL', 'Prisma'],
    },
    {
      id: 'cloud-ai',
      index: '04',
      title: 'Cloud e IA',
      items: [
        'AWS VPC',
        'AWS EC2',
        'AWS ECS',
        'Security Groups',
        'AWS IAM',
        'AWS S3',
        'Azure (Agentes conversacionales)',
        'Azure (Entrenamiento de modelos de IA)',
      ],
    },
    {
      id: 'workflow',
      index: '05',
      title: 'Metodología y Flujo de Trabajo',
      items: ['Scrum', 'Ingeniería asistida por IA (Claude, OpenCode, Antigravity)'],
      note: 'Uso de asistentes de IA como acelerador con enfoque estricto en arquitectura, revisión crítica de código y pruebas.',
    },
  ],
  about: {
    paragraphs: [
      'Me formé en Ingeniería de Software con Inteligencia Artificial en SENATI (Lima, Perú), con especial interés en el diseño de backends confiables, APIs bien estructuradas y automatizaciones que eliminan trabajo operativo manual. Disfruto comprender los sistemas de extremo a extremo, desde el modelo de datos y la infraestructura cloud hasta la experiencia final del usuario.',
      'Durante más de un año de experiencia en prácticas he trabajado bajo metodología Scrum liderando y construyendo soluciones en producción con NestJS, Next.js, Python y PostgreSQL. Complemento mi flujo de trabajo con herramientas de ingeniería asistida por IA bajo criterio técnico propio: priorizando claridad arquitectónica, revisión crítica de cada cambio y código mantenible.',
    ],
    education: {
      degree: 'Ingeniería de Software con Inteligencia Artificial',
      institution: 'SENATI',
      location: 'Lima, Perú',
    },
    principlesTitle: 'Forma de trabajo',
    principles: [
      'Diseño modular con separación clara de responsabilidades entre API, datos e interfaz.',
      'Automatización orientada a impacto operativo real y reducción de errores manuales.',
      'Revisión crítica de arquitectura, tipos estrictos y pruebas antes de desplegar.',
    ],
  },
  contact: {
    title: 'Construyamos sistemas sólidos',
    description:
      'Disponible para integrarme a equipos Full-Stack o Backend donde pueda aportar en diseño de APIs, arquitectura web, automatización y servicios en la nube.',
    email: CONTACT_EMAIL,
    cvUrl: CV_URL,
    cvDownloadLabel: 'Descargar CV',
    cvRequestLabel: 'Solicitar CV',
    cvRequestMailto: CV_REQUEST_MAILTO,
    socialLinks: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/gustavo-tuesta',
        handle: 'linkedin.com/in/gustavo-tuesta',
      },
      {
        id: 'github',
        label: 'GitHub',
        url: 'https://github.com/GustavoTuesta',
        handle: 'github.com/GustavoTuesta',
      },
      {
        id: 'instagram',
        label: 'Instagram',
        url: 'https://www.instagram.com/gustavo_tuesta/',
        handle: '@gustavo_tuesta',
      },
    ],
  },
};
