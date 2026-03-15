import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projectDetails } from "../lib/project-details";

export default function Proyectos() {
  const primaryProjects = projectDetails.slice(0, 2);
  const supportingProject = projectDetails[2];

  return (
    <section
      id="proyectos"
      className="anchor-offset relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_36%,#f8fafc_100%)]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,rgba(148,163,184,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.10)_1px,transparent_1px)] [background-size:54px_54px]" />
        <div className="absolute left-[-8rem] top-[16%] h-[20rem] w-[20rem] rounded-full bg-blue-100/50 blur-[110px]" />
        <div className="absolute right-[-10rem] bottom-[8%] h-[22rem] w-[22rem] rounded-full bg-slate-200/55 blur-[120px]" />
      </div>

      <div className="container-site">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="section-kicker">Proyectos</span>

            <h2 className="mt-6 section-title max-w-[11ch]">
              Trabajo seleccionado con enfoque real.
            </h2>

            <p className="mt-5 max-w-2xl section-lead">
              Una selección de proyectos donde el objetivo fue resolver procesos
              reales con claridad, estructura y una ejecución técnica sólida.
            </p>
          </div>

          <div className="flex">
            <Link
              href="/proyectos"
              className="secondary-button inline-flex items-center gap-2"
            >
              <span>Ver todos los proyectos</span>
              <ArrowRight size={16} className="stroke-current" />
            </Link>
          </div>
        </div>

        <div className="mt-16 space-y-7 sm:space-y-8">
          <div className="grid gap-7 xl:grid-cols-2">
            {primaryProjects.map((project, index) => (
              <article
                key={project.slug}
                className="group relative overflow-hidden rounded-[2rem] border border-slate-200/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.88))] p-7 shadow-[0_14px_36px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_22px_54px_rgba(15,23,42,0.08)] sm:p-8 lg:p-9"
              >
                <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-blue-100/55 blur-3xl" />
                <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(148,163,184,0.65),transparent)]" />

                <div className="relative flex h-full flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="chip chip-accent">
                      Caso {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                      {project.anio}
                    </span>
                  </div>

                  <div className="mt-8 space-y-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="chip">{project.tipo}</span>
                      <span className="chip">{project.estado}</span>
                    </div>

                    <h3 className="font-[var(--font-manrope)] text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-[2.15rem]">
                      {project.titulo}
                    </h3>

                    <p className="max-w-2xl text-[1rem] leading-9 text-slate-600">
                      {project.resumen}
                    </p>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-[1.3rem] border border-slate-200/85 bg-white/82 px-5 py-5">
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Rol
                      </p>
                      <p className="mt-3 text-[1rem] font-semibold leading-7 text-slate-950">
                        {project.rol}
                      </p>
                    </div>

                    <div className="rounded-[1.3rem] border border-slate-200/85 bg-white/82 px-5 py-5">
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Enfoque
                      </p>
                      <p className="mt-3 text-[1rem] font-semibold leading-7 text-slate-950">
                        {project.shortMeta}
                      </p>
                    </div>

                    <div className="rounded-[1.3rem] border border-slate-200/85 bg-white/82 px-5 py-5">
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Stack
                      </p>
                      <p className="mt-3 text-[1rem] font-semibold leading-7 text-slate-950">
                        {project.stack.slice(0, 3).join(" · ")}
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {project.stack.slice(0, 6).map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-9 flex flex-col gap-4 border-t border-slate-200/80 pt-7 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm leading-7 text-slate-500">
                      {project.heroLabel}
                    </p>

                    <Link
                      href={`/proyectos/${project.slug}`}
                      className="primary-button inline-flex items-center gap-2 !text-white [&_*]:!text-white [&>svg]:!stroke-white [&>svg]:!fill-white"
                    >
                      <span className="!text-white">Ver proyecto</span>
                      <ArrowUpRight
                        size={16}
                        className="!text-white !stroke-white"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {supportingProject ? (
            <article className="group relative overflow-hidden rounded-[2rem] border border-slate-200/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.90))] p-7 shadow-[0_14px_36px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_20px_48px_rgba(15,23,42,0.07)] sm:p-8 lg:p-9">
              <div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-blue-100/45 blur-3xl" />
              <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(148,163,184,0.65),transparent)]" />

              <div className="relative grid gap-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)] lg:items-end">
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="chip chip-accent">Caso 03</span>
                    <span className="chip">{supportingProject.tipo}</span>
                    <span className="chip">{supportingProject.estado}</span>
                  </div>

                  <h3 className="max-w-3xl font-[var(--font-manrope)] text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-[2.25rem]">
                    {supportingProject.titulo}
                  </h3>

                  <p className="max-w-3xl text-[1rem] leading-9 text-slate-600">
                    {supportingProject.resumen}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {supportingProject.stack.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-[1.6rem] border border-slate-200/85 bg-white/84 p-6 shadow-[0_8px_22px_rgba(15,23,42,0.04)] sm:p-7">
                  <div className="space-y-6">
                    <div>
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Rol
                      </p>
                      <p className="mt-3 text-[1rem] font-semibold leading-7 text-slate-950">
                        {supportingProject.rol}
                      </p>
                    </div>

                    <div>
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Periodo
                      </p>
                      <p className="mt-3 text-[1rem] font-semibold leading-7 text-slate-950">
                        {supportingProject.anio}
                      </p>
                    </div>

                    <div>
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Enfoque
                      </p>
                      <p className="mt-3 text-[1rem] font-semibold leading-7 text-slate-950">
                        {supportingProject.shortMeta}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/proyectos/${supportingProject.slug}`}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3.5 text-sm font-semibold !text-white shadow-[0_14px_28px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-900 [&_*]:!text-white [&>svg]:!stroke-white [&>svg]:!fill-white"
                  >
                    <span className="!text-white">Ver proyecto</span>
                    <ArrowUpRight
                      size={16}
                      className="!text-white !stroke-white"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </section>
  );
}