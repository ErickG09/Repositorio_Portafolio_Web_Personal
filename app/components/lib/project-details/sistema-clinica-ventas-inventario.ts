import type { ProjectDetail } from "./types";

export const sistemaClinicaVentasInventario: ProjectDetail = {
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
  heroLabel: "Caso destacado · Gestión interna",
  shortMeta: "Operación diaria, ventas e inventario.",
  images: [
    {
      title: "Gestión de citas y operación",
      caption:
        "Vista orientada a la administración de citas y procesos internos del negocio.",
      suggestedPath: "/images/projects/sistema-clinica-ventas-inventario/01-citas.jpg",
    },
    {
      title: "Ventas e inventario",
      caption:
        "Pantalla de control comercial e inventario diseñada para operación cotidiana.",
      suggestedPath: "/images/projects/sistema-clinica-ventas-inventario/02-ventas-inventario.jpg",
    },
    {
      title: "Resumen administrativo",
      caption:
        "Vista general con información centralizada para consulta y toma de decisiones.",
      suggestedPath: "/images/projects/sistema-clinica-ventas-inventario/03-admin.jpg",
    },
  ],
};
