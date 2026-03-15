import { Blocks, BriefcaseBusiness, Code2, Workflow } from "lucide-react";

const pillars = [
  {
    title: "Visión full-stack",
    text: "Conecto interfaz, backend y datos para construir productos coherentes y funcionales.",
    icon: Blocks,
  },
  {
    title: "Procesos de negocio",
    text: "Transformo operaciones reales en herramientas digitales más claras y eficientes.",
    icon: Workflow,
  },
  {
    title: "Software escalable",
    text: "Desarrollo soluciones mantenibles, modulares y preparadas para crecer.",
    icon: Code2,
  },
  {
    title: "Enfoque profesional",
    text: "Cuido tanto la lógica del sistema como la experiencia de uso final.",
    icon: BriefcaseBusiness,
  },
];

export default function SobreMi() {
  return (
    <section
      id="sobre-mi"
      className="anchor-offset relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      {/* Fondo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.78)_0%,#ffffff_34%,#f8fafc_100%)]" />
        <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="absolute left-[-10rem] top-[20%] h-[24rem] w-[24rem] rounded-full bg-blue-100/50 blur-[120px]" />
        <div className="absolute right-[-10rem] bottom-[10%] h-[22rem] w-[22rem] rounded-full bg-slate-200/50 blur-[120px]" />
      </div>

      <div className="container-site">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          {/* Columna izquierda */}
          <div className="max-w-2xl lg:sticky lg:top-32">
            <span className="section-kicker">Sobre mí</span>

            <h2 className="mt-6 max-w-[12ch] section-title">
              Desarrollo software útil, claro y bien estructurado.
            </h2>

            <div className="mt-6 space-y-5">
              <p className="section-lead">
                Soy ingeniero en sistemas computacionales y me especializo en
                construir aplicaciones web y sistemas internos orientados a
                procesos reales de negocio.
              </p>

              <p className="section-text">
                Mi enfoque combina frontend, backend, lógica de negocio,
                estructura de datos e interfaces limpias para crear soluciones
                que realmente aporten orden, claridad y eficiencia.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4 rounded-[1.5rem] border border-slate-200/90 bg-white/78 px-5 py-4 shadow-[0_10px_28px_rgba(15,23,42,0.04)] backdrop-blur">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm font-extrabold tracking-[-0.04em] text-slate-950 shadow-[0_8px_18px_rgba(15,23,42,0.05)]">
                EG
              </div>

              <div className="min-w-0">
                <p className="truncate font-[var(--font-manrope)] text-base font-extrabold tracking-[-0.03em] text-slate-950">
                  Erick Guevara Morales
                </p>
                <p className="text-sm text-slate-500">
                  Desarrollador de software full-stack
                </p>
              </div>
            </div>
          </div>

          {/* Columna derecha */}
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {pillars.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="group rounded-[1.65rem] border border-slate-200/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,255,255,0.82))] p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_40px_rgba(15,23,42,0.07)]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50 text-slate-900 transition-all duration-300 group-hover:border-blue-100 group-hover:bg-blue-50/80 group-hover:text-blue-700">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>

                    <h3 className="mt-5 font-[var(--font-manrope)] text-[1.05rem] font-extrabold tracking-[-0.03em] text-slate-950">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[0.96rem] leading-7 text-slate-600">
                      {item.text}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="relative overflow-hidden rounded-[1.8rem] border border-slate-200/85 bg-slate-950 px-6 py-7 shadow-[0_18px_44px_rgba(15,23,42,0.12)] sm:px-7 sm:py-8">
              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-500/12 blur-[55px]" />
              <div className="absolute -left-10 bottom-0 h-28 w-28 rounded-full bg-white/5 blur-3xl" />

              <p className="relative max-w-3xl text-lg font-medium leading-8 text-white sm:text-[1.35rem] sm:leading-9">
                Diseño soluciones que no solo funcionan técnicamente, sino que
                también hacen más simple la operación diaria del usuario.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
