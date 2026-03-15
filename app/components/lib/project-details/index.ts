import { sistemaClinicaVentasInventario } from "./sistema-clinica-ventas-inventario";
import { sistemaLogisticoTransporte } from "./sistema-logistico-transporte";
import { sistemaNominaProduccionAgricola } from "./sistema-nomina-produccion-agricola";
import type { ProjectDetail } from "./types";

export const projectDetails: ProjectDetail[] = [
  sistemaLogisticoTransporte,
  sistemaClinicaVentasInventario,
  sistemaNominaProduccionAgricola,
];

export function getProjectBySlug(slug: string) {
  return projectDetails.find((project) => project.slug === slug);
}
