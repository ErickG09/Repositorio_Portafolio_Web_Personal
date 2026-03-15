import type { ProjectDetail } from "./types";

export const sistemaLogisticoTransporte: ProjectDetail = {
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
  heroLabel: "Caso destacado · Logística",
  shortMeta: "Operación, trazabilidad y control interno.",
  images: [
    {
      title: "Vista general del módulo operativo",
      caption:
        "Pantalla principal con flujos de captura, consulta y seguimiento de operaciones.",
      suggestedPath: "/images/projects/sistema-logistico-transporte/01-dashboard.jpg",
    },
    {
      title: "Captura y administración de registros",
      caption:
        "Interfaz de trabajo para procesos administrativos y validación de datos.",
      suggestedPath: "/images/projects/sistema-logistico-transporte/02-captura.jpg",
    },
    {
      title: "Resumen funcional del sistema",
      caption:
        "Vista de métricas, estados y estructura del producto orientada a negocio.",
      suggestedPath: "/images/projects/sistema-logistico-transporte/03-resumen.jpg",
    },
  ],
};
