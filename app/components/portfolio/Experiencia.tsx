import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import { experiencia } from "../lib/portfolio-data";

export default function Experiencia() {
  return (
    <section
      id="experiencia"
      className="anchor-offset relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_45%,#ffffff_100%)]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,rgba(148,163,184,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.10)_1px,transparent_1px)] [background-size:56px_56px]" />
        <div className="absolute left-[-10rem] top-[18%] h-[22rem] w-[22rem] rounded-full bg-blue-100/45 blur-[120px]" />
        <div className="absolute right-[-8rem] bottom-[10%] h-[20rem] w-[20rem] rounded-full bg-slate-200/50 blur-[110px]" />
      </div>

      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          {/* Columna izquierda */}
          <div className="max-w-2xl lg:sticky lg:top-32 lg:self-start">
            <span className="section-kicker">Experiencia</span>

            <h2 className="mt-6 section-title max-w-[10ch]">
              Trayectoria profesional enfocada en software útil.
            </h2>

            <p className="mt-5 max-w-2xl section-lead">
              Experiencia construyendo aplicaciones web, sistemas internos y
              soluciones orientadas a procesos reales de operación y negocio.
            </p>

            <div className="mt-8 rounded-[1.75rem] border border-slate-200/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.82))] p-5 shadow-[0_12px_28px_rgba(15,23,42,0.04)]">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                Enfoque
              </p>
              <p className="mt-3 text-[1rem] leading-8 text-slate-600">
                Desarrollo full-stack, estructura de datos, interfaces claras,
                lógica de negocio e implementación de sistemas pensados para uso
                real.
              </p>
            </div>
          </div>

          {/* Columna derecha */}
          <div className="relative">
            <div className="absolute left-[1.15rem] top-0 hidden h-full w-px bg-[linear-gradient(to_bottom,rgba(203,213,225,0.2),rgba(148,163,184,0.7),rgba(203,213,225,0.2))] md:block" />

            <div className="space-y-6 sm:space-y-7">
              {experiencia.map((item, index) => (
                <article
                  key={`${item.empresa}-${index}`}
                  className="group relative md:pl-14"
                >
                  {/* Nodo desktop */}
                  <div className="absolute left-0 top-8 hidden md:block">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white text-slate-500 shadow-[0_8px_20px_rgba(15,23,42,0.05)] transition-all duration-300 group-hover:border-blue-100 group-hover:bg-blue-50/80 group-hover:text-blue-700">
                      <BriefcaseBusiness size={16} />
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-[2rem] border border-slate-200/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.90))] p-6 shadow-[0_12px_34px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_22px_48px_rgba(15,23,42,0.08)] sm:p-7 lg:p-8">
                    <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(148,163,184,0.75),transparent)] opacity-80" />

                    {/* Header */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4 md:hidden">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200/90 bg-white text-slate-500 shadow-[0_8px_18px_rgba(15,23,42,0.05)]">
                          <BriefcaseBusiness size={18} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                            {item.periodo}
                          </p>
                          <h3 className="mt-1 font-[var(--font-manrope)] text-[1.3rem] font-extrabold leading-tight tracking-[-0.04em] text-slate-950">
                            {item.puesto}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-slate-600">
                            {item.empresa}
                          </p>
                        </div>
                      </div>

                      <div className="hidden sm:block md:hidden" />

                      <div className="hidden md:block">
                        <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                          {item.periodo}
                        </p>
                        <h3 className="mt-2 font-[var(--font-manrope)] text-[1.55rem] font-extrabold leading-tight tracking-[-0.04em] text-slate-950 lg:text-[1.75rem]">
                          {item.puesto}
                        </h3>
                        <p className="mt-2 text-sm font-semibold text-slate-600">
                          {item.empresa}
                        </p>
                      </div>

                      <div className="hidden rounded-full border border-slate-200/80 bg-white/80 px-3 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-slate-500 shadow-[0_6px_16px_rgba(15,23,42,0.04)] sm:inline-flex">
                        Trayectoria
                      </div>
                    </div>

                    {/* Descripción */}
                    <div className="mt-6">
                      <p className="max-w-3xl text-[1rem] leading-8 text-slate-600">
                        {item.descripcion}
                      </p>
                    </div>

                    {/* Tecnologías */}
                    {item.tecnologias && item.tecnologias.length > 0 ? (
                      <div className="mt-7 border-t border-slate-200/75 pt-6">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                            Tecnologías y herramientas
                          </p>

                          <ArrowUpRight
                            size={16}
                            className="hidden text-slate-300 transition-colors duration-300 group-hover:text-blue-600 sm:block"
                          />
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                          {item.tecnologias.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-slate-200/85 bg-white px-3.5 py-2 text-[0.78rem] font-semibold text-slate-600 shadow-[0_4px_12px_rgba(15,23,42,0.03)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}