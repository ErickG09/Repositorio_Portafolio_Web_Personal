import type { ProjectDetail } from "./types";

export const sistemaNominaProduccionAgricola: ProjectDetail = {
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
  heroLabel: "Caso destacado · Automatización",
  shortMeta: "Nómina, producción y control operativo.",
  images: [
    {
      title: "Control operativo",
      caption:
        "Vista del sistema enfocada en el registro de operaciones y seguimiento interno.",
      suggestedPath: "/images/projects/sistema-nomina-produccion-agricola/01-operacion.jpg",
    },
    {
      title: "Procesos administrativos",
      caption:
        "Pantalla orientada a control de personal, pagos y trazabilidad de información.",
      suggestedPath: "/images/projects/sistema-nomina-produccion-agricola/02-administracion.jpg",
    },
    {
      title: "Resumen y seguimiento",
      caption:
        "Vista general para consulta histórica y revisión de indicadores operativos.",
      suggestedPath: "/images/projects/sistema-nomina-produccion-agricola/03-seguimiento.jpg",
    },
  ],
};
