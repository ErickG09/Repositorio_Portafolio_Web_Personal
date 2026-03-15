import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/app/components/portfolio/Navbar";
import { projectDetails } from "@/app/components/lib/project-details";

export const metadata = {
  title: "Proyectos | Erick Guevara Morales",
  description:
    "Selección completa de proyectos de Erick Guevara Morales, desarrollador de software enfocado en sistemas web, procesos internos e integraciones.",
};

export default function ProyectosPage() {
  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-hidden bg-[var(--background)] pt-[104px] text-[var(--foreground)] sm:pt-[112px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_40%,#f8fafc_100%)]" />
          <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,rgba(148,163,184,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.10)_1px,transparent_1px)] [background-size:56px_56px]" />
          <div className="absolute left-[-8rem] top-[-2rem] h-[18rem] w-[18rem] rounded-full bg-blue-100/50 blur-[100px]" />
          <div className="absolute right-[-10rem] top-[15%] h-[20rem] w-[20rem] rounded-full bg-slate-200/45 blur-[110px]" />
        </div>

        <div className="container-site py-8 sm:py-10 lg:py-12">
          <div className="mb-8">
            <Link href="/" className="secondary-button">
              <ArrowLeft size={16} />
              Volver al inicio
            </Link>
          </div>

          <section className="rounded-[2rem] border border-slate-200/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.88))] p-6 shadow-[0_14px_36px_rgba(15,23,42,0.05)] sm:p-8 lg:p-10">
            <span className="section-kicker">Todos los proyectos</span>

            <h1 className="mt-6 section-title max-w-[12ch]">
              Proyectos ordenados para mostrar alcance y enfoque.
            </h1>

            <p className="mt-5 max-w-3xl section-lead">
              Aquí se concentra una vista resumida de mis proyectos más
              relevantes. Cada uno cuenta con su propia página de detalle para
              explicar contexto, solución, decisiones técnicas e impacto.
            </p>
          </section>

          <section className="mt-8 grid gap-6">
            {projectDetails.map((project, index) => (
              <article
                key={project.slug}
                className="rounded-[2rem] border border-slate-200/85 bg-white/92 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:p-8"
              >
                <div className="grid gap-8 lg:grid-cols-[90px_minmax(0,1fr)_auto] lg:items-start">
                  <div className="text-[0.8rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="chip chip-accent">{project.tipo}</span>
                      <span className="chip">{project.estado}</span>
                      <span className="text-sm text-slate-500">
                        {project.anio}
                      </span>
                    </div>

                    <h2 className="mt-4 font-[var(--font-manrope)] text-[1.65rem] font-extrabold tracking-[-0.04em] text-slate-950 sm:text-[1.9rem]">
                      {project.titulo}
                    </h2>

                    <p className="mt-4 max-w-3xl text-[1rem] leading-8 text-slate-600">
                      {project.resumen}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span key={item} className="chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:pl-4">
                    <Link
                      href={`/proyectos/${project.slug}`}
                      className="primary-button"
                    >
                      Ver proyecto
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
