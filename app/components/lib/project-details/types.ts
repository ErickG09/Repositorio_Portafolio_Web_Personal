export type ProjectImage = {
  title: string;
  caption: string;
  suggestedPath: string;
};

export type ProjectDetail = {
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
  heroLabel: string;
  shortMeta: string;
  images: ProjectImage[];
};
