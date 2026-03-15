import { Braces, Database, Layers3, Wrench } from "lucide-react";
import { tecnologias } from "../lib/portfolio-data";

type TechGroup = {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  items: string[];
};

const groups: TechGroup[] = [
  {
    id: "01",
    title: "Frontend",
    description:
      "Interfaces modernas, consistentes y responsivas para productos web profesionales.",
    icon: Layers3,
    items: tecnologias.frontend,
  },
  {
    id: "02",
    title: "Backend e integraciones",
    description:
      "Lógica de negocio, APIs, arquitectura de servicios e integración entre módulos.",
    icon: Braces,
    items: tecnologias.backend,
  },
  {
    id: "03",
    title: "Bases de datos",
    description:
      "Estructura, consultas y modelado orientado a datos sólidos y mantenibles.",
    icon: Database,
    items: tecnologias.basesDeDatos,
  },
  {
    id: "04",
    title: "Herramientas y enfoque",
    description:
      "Prácticas, herramientas y criterio técnico para construir software escalable.",
    icon: Wrench,
    items: tecnologias.herramientas,
  },
];

export default function Tecnologias() {
  return (
    <section
      id="tecnologias"
      className="anchor-offset relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_45%,#ffffff_100%)]" />
        <div className="absolute left-[-10rem] top-[12%] h-[22rem] w-[22rem] rounded-full bg-blue-100/45 blur-[120px]" />
        <div className="absolute right-[-8rem] bottom-[10%] h-[20rem] w-[20rem] rounded-full bg-slate-200/55 blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.10] [background-image:radial-gradient(rgba(148,163,184,0.55)_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>

      <div className="container-site">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="section-kicker">Tecnologías</span>

            <h2 className="mt-6 section-title max-w-[11ch]">
              Stack principal y criterio técnico.
            </h2>

            <p className="mt-5 max-w-2xl section-lead">
              Tecnologías y herramientas con las que construyo productos web,
              sistemas internos y soluciones orientadas a operación real.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[1.25rem] border border-slate-200/85 bg-white/78 px-4 py-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                Enfoque
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-950">
                Full-stack
              </p>
            </div>

            <div className="rounded-[1.25rem] border border-slate-200/85 bg-white/78 px-4 py-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                Prioridad
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-950">
                Negocio y claridad
              </p>
            </div>

            <div className="rounded-[1.25rem] border border-slate-200/85 bg-white/78 px-4 py-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                Resultado
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-950">
                Software mantenible
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {groups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                key={group.id}
                className="group relative overflow-hidden rounded-[2rem] border border-slate-200/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.88))] p-6 shadow-[0_14px_34px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_22px_50px_rgba(15,23,42,0.07)] sm:p-7"
              >
                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-blue-100/50 blur-3xl" />
                <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(148,163,184,0.72),transparent)]" />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-200/85 bg-white/84 text-slate-900 shadow-[0_8px_18px_rgba(15,23,42,0.04)] transition-all duration-300 group-hover:border-blue-100 group-hover:bg-blue-50/80 group-hover:text-blue-700">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </div>

                      <div className="min-w-0">
                        <div className="inline-flex rounded-full border border-slate-200/85 bg-white/80 px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                          {group.id}
                        </div>

                        <h3 className="mt-4 font-[var(--font-manrope)] text-[1.35rem] font-extrabold tracking-[-0.04em] text-slate-950 sm:text-[1.5rem]">
                          {group.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 max-w-2xl text-[0.98rem] leading-7 text-slate-600">
                    {group.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-slate-200/85 bg-white px-3.5 py-2 text-[0.82rem] font-semibold text-slate-700 shadow-[0_6px_14px_rgba(15,23,42,0.03)] transition-all duration-200 hover:border-slate-300 hover:bg-slate-50"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 overflow-hidden rounded-[2rem] border border-slate-200/85 bg-slate-950 px-6 py-7 shadow-[0_18px_42px_rgba(15,23,42,0.12)] sm:px-7 sm:py-8">
          <div className="absolute" />
          <div className="relative grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-blue-300">
                Criterio de trabajo
              </p>
              <p className="mt-3 max-w-3xl text-lg leading-8 text-white sm:text-[1.25rem] sm:leading-9">
                No se trata solo de usar tecnologías modernas, sino de elegir
                bien, estructurar mejor y construir software que funcione de
                forma clara, estable y útil.
              </p>
            </div>

            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur">
              Arquitectura · claridad · mantenimiento
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}