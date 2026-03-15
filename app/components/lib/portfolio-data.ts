export type ProjectItem = {
  slug: string;
  titulo: string;
  resumen: string;
  descripcionLarga: string;
  problema: string;
  solucion: string;
  impacto: string;
  stack: string[];
  rol: string;
  tipo: string;
  estado: string;
  anio: string;
  destacados: string[];
  detalleTecnico: string[];
  resultados: string[];
};

export type ExperienciaItem = {
  empresa: string;
  puesto: string;
  periodo: string;
  descripcion: string;
  tecnologias?: string[];
};

export type TecnologiasItem = {
  frontend: string[];
  backend: string[];
  basesDeDatos: string[];
  herramientas: string[];
};

export const personalInfo = {
  nombre: "Erick Guevara Morales",
  rol: "Desarrollador de Software Full-Stack",
  tagline:
    "Construyo aplicaciones web, sistemas internos e integraciones orientadas a procesos de negocio.",
  resumen:
    "Desarrollador enfocado en software profesional para empresas y clientes. Mi trabajo combina frontend, backend, lógica de negocio, APIs, modelado de datos y diseño de interfaces claras para resolver necesidades reales.",
  ubicacion: "Puebla, México",
  email: "witherick11@gmail.com",
  telefono: "+52 797 118 89 78",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/in/erick-guevara-morales-b1b669331",
};

export const proyectos: ProjectItem[] = [
  {
    slug: "sistema-logistico-transporte",
    titulo: "Sistema logístico para operaciones de transporte",
    resumen:
      "Plataforma orientada a procesos operativos y administrativos del sector logístico, con módulos especializados para captura, gestión, seguimiento y control interno.",
    descripcionLarga:
      "Proyecto enfocado en estructurar procesos complejos del área logística dentro de una plataforma web moderna. Se diseñaron flujos de captura, administración y consulta de información crítica, priorizando claridad operativa, trazabilidad y mantenibilidad del sistema.",
    problema:
      "La operación requería centralizar procesos dispersos, reducir trabajo manual y mejorar la consistencia de datos en tareas clave del negocio.",
    solucion:
      "Se desarrolló una solución full-stack con frontend moderno, backend estructurado y persistencia relacional, permitiendo modelar operaciones, validar información y simplificar flujos internos.",
    impacto:
      "El sistema permitió ordenar procesos, mejorar la captura de datos, facilitar la evolución funcional del producto y fortalecer el soporte a operaciones reales del negocio.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Flask",
      "PostgreSQL",
    ],
    rol: "Desarrollo full-stack",
    tipo: "Sistema empresarial",
    estado: "Proyecto privado",
    anio: "2025 - Actualidad",
    destacados: [
      "Diseño de interfaces para flujos operativos complejos.",
      "Implementación de lógica de negocio y validaciones.",
      "Modelado de datos orientado a procesos reales.",
      "Construcción de módulos administrativos escalables.",
    ],
    detalleTecnico: [
      "Estructuración del frontend en componentes reutilizables y páginas modulares.",
      "Integración con backend para captura, consulta y actualización de datos.",
      "Diseño de validaciones y reglas para procesos sensibles del negocio.",
      "Construcción de modelos y relaciones para persistencia de información.",
    ],
    resultados: [
      "Mayor claridad operativa dentro del sistema.",
      "Mejor control y centralización de información.",
      "Base técnica escalable para nuevas funcionalidades.",
    ],
  },
  {
    slug: "sistema-clinica-ventas-inventario",
    titulo: "Sistema de gestión para clínica, ventas e inventario",
    resumen:
      "Aplicación web para administrar citas, ventas, inventario y procesos internos, enfocada en mejorar la operación diaria y concentrar la información en un solo entorno.",
    descripcionLarga:
      "Se desarrolló una plataforma administrativa pensada para entornos con múltiples flujos de trabajo, donde era necesario conectar atención operativa, control comercial e inventario en una experiencia clara y funcional.",
    problema:
      "La administración de citas, productos, ventas y movimientos internos estaba fragmentada y generaba retrabajo, poca visibilidad y riesgo de inconsistencias.",
    solucion:
      "Se creó un sistema con distintos módulos integrados, interfaces de uso diario, registro de operaciones y estructura de datos que permitiera administrar mejor el negocio.",
    impacto:
      "La plataforma ayudó a centralizar procesos, mejorar la consulta de información y hacer más eficiente el trabajo administrativo y operativo.",
    stack: [
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "Python",
      "PostgreSQL",
    ],
    rol: "Frontend y backend",
    tipo: "Sistema de gestión interna",
    estado: "Proyecto privado",
    anio: "2025",
    destacados: [
      "Diseño de módulos para operación diaria.",
      "Interfaces con enfoque en claridad y usabilidad.",
      "Manejo de datos para ventas e inventario.",
      "Organización de procesos administrativos dentro del sistema.",
    ],
    detalleTecnico: [
      "Construcción de formularios complejos y vistas administrativas.",
      "Integración entre interfaz, reglas de negocio y persistencia.",
      "Estructuración de componentes reutilizables para crecimiento del sistema.",
      "Modelado de entidades orientadas a operaciones internas.",
    ],
    resultados: [
      "Mejor centralización de procesos y datos.",
      "Mayor orden en la gestión diaria del sistema.",
      "Interfaz más clara para usuarios operativos y administrativos.",
    ],
  },
  {
    slug: "sistema-nomina-produccion-agricola",
    titulo: "Sistema interno para nómina y control de producción",
    resumen:
      "Sistema interno enfocado en automatizar procesos relacionados con personal, producción y seguimiento operativo dentro de un entorno agrícola.",
    descripcionLarga:
      "Este proyecto se desarrolló para reducir tareas manuales y mejorar la organización de información clave dentro de la operación. Se priorizó la automatización de registros, la trazabilidad y la reducción de errores administrativos.",
    problema:
      "Los procesos manuales de control de personal, pagos y seguimiento de producción generaban carga operativa, errores y dificultad para consultar información histórica.",
    solucion:
      "Se construyó un sistema interno que permitiera registrar operaciones, estructurar datos relevantes y facilitar la administración cotidiana del negocio.",
    impacto:
      "La solución ayudó a reducir errores manuales, mejorar la trazabilidad de los registros y hacer más eficiente la gestión administrativa.",
    stack: ["Python", "Flask", "PostgreSQL", "JavaScript", "HTML", "CSS"],
    rol: "Desarrollo de sistema interno",
    tipo: "Automatización administrativa",
    estado: "Proyecto privado",
    anio: "2024 - 2025",
    destacados: [
      "Automatización de procesos internos.",
      "Registro de información operativa relevante.",
      "Reducción de tareas manuales administrativas.",
      "Mejora en trazabilidad de información.",
    ],
    detalleTecnico: [
      "Diseño de vistas para captura y consulta de información.",
      "Construcción de lógica de negocio para automatización interna.",
      "Persistencia estructurada en base de datos relacional.",
      "Desarrollo orientado a operación real del negocio.",
    ],
    resultados: [
      "Disminución de errores manuales.",
      "Mayor eficiencia en tareas administrativas.",
      "Mejor seguimiento de información histórica y operativa.",
    ],
  },
];

export const experiencia: ExperienciaItem[] = [
  {
    empresa: "Inaltum Systems",
    puesto: "Desarrollador de Software",
    periodo: "Enero 2024 – Actualidad",
    descripcion:
      "Desarrollo de aplicaciones web y sistemas a medida para clientes y negocios, implementando soluciones full-stack, estructuras de datos relacionales e interfaces orientadas a requerimientos reales.",
    tecnologias: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Flask",
      "PostgreSQL",
      "APIs REST",
    ],
  },
  {
    empresa: "El Semillero",
    puesto: "Desarrollador de Sistemas Internos",
    periodo: "Junio 2024 – Mayo 2025",
    descripcion:
      "Desarrollo de un sistema interno para procesos administrativos y de producción, con enfoque en automatización, trazabilidad de datos y reducción de errores manuales.",
    tecnologias: [
      "Python",
      "Flask",
      "PostgreSQL",
      "JavaScript",
      "HTML",
      "CSS",
    ],
  },
  {
    empresa: "Forvia",
    puesto: "Local IT Trainee",
    periodo: "Julio 2025 – Enero 2026",
    descripcion:
      "Soporte técnico en entorno corporativo, monitoreo de indicadores internos, documentación de incidencias y colaboración en procesos relacionados con infraestructura y sistemas locales.",
    tecnologias: [
      "Soporte TI",
      "Documentación técnica",
      "Monitoreo",
      "Infraestructura local",
      "Sistemas corporativos",
    ],
  },
];

export const tecnologias: TecnologiasItem = {
  frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "HTML",
    "CSS",
  ],
  backend: [
    "Python",
    "Flask",
    "Django",
    "APIs REST",
    "Integraciones",
  ],
  basesDeDatos: [
    "PostgreSQL",
    "Modelado relacional",
    "Consultas y estructuras de datos",
  ],
  herramientas: [
    "Git",
    "GitHub",
    "Diseño de sistemas",
    "Arquitectura modular",
    "Documentación técnica",
  ],
};