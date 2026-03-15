import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { personalInfo } from "../lib/portfolio-data";

const techHighlights = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Python",
  "Flask",
  "PostgreSQL",
];

const stats = [
  {
    value: "Full-Stack",
    label: "Enfoque técnico",
  },
  {
    value: "Sistemas web",
    label: "Tipo de producto",
  },
  {
    value: personalInfo.ubicacion,
    label: "Ubicación",
  },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="anchor-offset relative isolate overflow-x-clip"
    >
      {/* Fondo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f8fafc_0%,#f4f7fc_42%,#ffffff_100%)]" />

        <div className="absolute left-[-10rem] top-[-8rem] h-[28rem] w-[28rem] rounded-full bg-blue-200/30 blur-[120px]" />
        <div className="absolute right-[-12rem] top-[8%] h-[26rem] w-[26rem] rounded-full bg-sky-200/30 blur-[120px]" />
        <div className="absolute bottom-[-10rem] left-1/2 h-[24rem] w-[50rem] -translate-x-1/2 rounded-full bg-slate-200/55 blur-[130px]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.95),transparent_28%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.8),transparent_24%),radial-gradient(circle_at_bottom_center,rgba(255,255,255,0.56),transparent_30%)]" />

        <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(148,163,184,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.14)_1px,transparent_1px)] [background-size:64px_64px]" />

        <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.9),transparent)]" />
      </div>

      <div className="container-site relative pt-[112px] pb-16 sm:pt-[124px] sm:pb-20 lg:pt-[136px] lg:pb-24">
        <div className="mx-auto grid w-full max-w-7xl items-start gap-10 lg:min-h-[calc(100vh-136px)] lg:grid-cols-[minmax(0,1.1fr)_420px] lg:gap-12">
          {/* Columna principal */}
          <div className="max-w-4xl self-start pt-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/82 px-4 py-2 text-[0.72rem] font-extrabold uppercase tracking-[0.22em] text-slate-700 shadow-[0_10px_28px_rgba(15,23,42,0.05)] backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-blue-700 shadow-[0_0_0_6px_rgba(37,99,235,0.10)]" />
              Portafolio profesional
            </div>

            <div className="mt-6 space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                {personalInfo.rol}
              </p>

              <div className="overflow-visible pb-3 sm:pb-4">
                <h1 className="max-w-[13ch] overflow-visible font-[var(--font-manrope)] text-[2.55rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-slate-950 sm:text-[3.45rem] md:text-[4rem] lg:text-[4.45rem] xl:text-[4.9rem]">
                  <span className="block">Software con</span>
                  <span className="block">enfoque</span>
                  <span className="block pb-[0.1em] text-gradient-accent">
                    profesional y de
                  </span>
                  <span className="block pb-[0.12em] text-gradient-accent">
                    negocio
                  </span>
                </h1>
              </div>

              <p className="max-w-3xl text-[1.05rem] leading-8 text-slate-600 sm:text-[1.12rem] sm:leading-9">
                {personalInfo.tagline}
              </p>

              <p className="max-w-3xl text-[0.98rem] leading-8 text-slate-500 sm:text-[1rem]">
                {personalInfo.resumen}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#proyectos"
                className="inline-flex min-w-[190px] items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-semibold !text-white shadow-[0_18px_40px_rgba(15,23,42,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-900 [&_*]:!text-white [&>svg]:!stroke-white [&>svg]:!fill-white"
              >
                <span className="!text-white">Ver proyectos destacados</span>
                <ArrowRight size={16} className="!text-white !stroke-white" />
              </a>

              <a
                href="#contacto"
                className="inline-flex min-w-[190px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-[0_12px_30px_rgba(15,23,42,0.06)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white"
              >
                <span>Contacto</span>
                <ArrowDownRight size={16} className="stroke-current" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-500">
              <div className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-blue-700" />
                <span>{personalInfo.ubicacion}</span>
              </div>

              <div className="hidden h-4 w-px bg-slate-300 sm:block" />

              <div className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Disponible para proyectos y oportunidades</span>
              </div>
            </div>

            <div className="mt-10 flex max-w-4xl flex-wrap items-center gap-3">
              {techHighlights.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200/85 bg-white/82 px-4 py-2 text-xs font-semibold tracking-[0.01em] text-slate-700 shadow-[0_8px_22px_rgba(15,23,42,0.04)] backdrop-blur"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Columna lateral */}
          <div className="relative lg:ml-auto lg:self-center">
            <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.10),transparent_38%)]" />

            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.86),rgba(255,255,255,0.74))] p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-2xl sm:p-6">
              <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(148,163,184,0.6),transparent)]" />

              <div className="rounded-[1.6rem] border border-slate-200/80 bg-white/72 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
                <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-slate-500">
                  Perfil profesional
                </p>

                <h2 className="mt-3 font-[var(--font-manrope)] text-[1.45rem] font-extrabold leading-tight tracking-[-0.05em] text-slate-950">
                  Desarrollo soluciones web claras, escalables y bien pensadas.
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Combino interfaz, lógica de negocio, estructura de datos e
                  integración técnica para construir software útil para la
                  operación real de empresas y clientes.
                </p>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.4rem] border border-slate-200/80 bg-white/78 px-4 py-4 shadow-[0_8px_22px_rgba(15,23,42,0.04)]"
                  >
                    <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-2 text-[1rem] font-semibold tracking-[-0.02em] text-slate-900">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-[1.5rem] border border-blue-100/90 bg-[linear-gradient(180deg,rgba(239,246,255,0.72),rgba(255,255,255,0.92))] p-4">
                <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-blue-700">
                  Especialidad
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  Aplicaciones web, sistemas internos, módulos administrativos,
                  integraciones y software orientado a procesos de negocio.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}