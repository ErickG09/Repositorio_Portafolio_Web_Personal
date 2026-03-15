import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { personalInfo } from "../lib/portfolio-data";

const contactItems = [
  {
    label: "Correo principal",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "Teléfono",
    value: personalInfo.telefono,
    href: `tel:${personalInfo.telefono}`,
    icon: Phone,
    external: false,
  },
  {
    label: "GitHub",
    value: "Ver perfil",
    href: personalInfo.github,
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Ver perfil",
    href: personalInfo.linkedin,
    icon: Linkedin,
    external: true,
  },
];

const quickPoints = [
  {
    label: "Disponibilidad",
    value: "Nuevas oportunidades",
  },
  {
    label: "Interés",
    value: "Desarrollo web y sistemas",
  },
  {
    label: "Enfoque",
    value: "Software útil y profesional",
  },
];

export default function Contacto() {
  return (
    <section
      id="contacto"
      className="anchor-offset relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#ffffff_0%,#f8fafc_45%,#ffffff_100%)]" />
        <div className="absolute left-[-10rem] top-[10%] h-[22rem] w-[22rem] rounded-full bg-blue-100/45 blur-[120px]" />
        <div className="absolute right-[-8rem] bottom-[8%] h-[20rem] w-[20rem] rounded-full bg-slate-200/55 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.10] [background-image:linear-gradient(to_right,rgba(148,163,184,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.10)_1px,transparent_1px)] [background-size:56px_56px]" />
      </div>

      <div className="container-site">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-slate-200/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(255,255,255,0.86))] p-6 shadow-[0_24px_70px_rgba(15,23,42,0.06)] sm:p-8 lg:p-10 xl:p-12">
          <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-blue-100/40 blur-3xl" />
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-slate-200/45 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-36 w-36 rounded-full bg-white/70 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(148,163,184,0.75),transparent)]" />

          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_420px] lg:gap-12 xl:gap-16">
            {/* Columna izquierda */}
            <div className="min-w-0">
              <span className="section-kicker">Contacto</span>

              <h2 className="mt-6 section-title max-w-[12ch]">
                Disponible para colaborar en proyectos y oportunidades serias.
              </h2>

              <p className="mt-5 max-w-2xl section-lead">
                Estoy interesado en colaborar en proyectos donde pueda aportar
                en desarrollo web, sistemas internos, integraciones y mejora de
                productos digitales con enfoque profesional.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="primary-button"
                >
                  Enviar correo
                  <Send size={16} />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="secondary-button"
                >
                  Ver LinkedIn
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {quickPoints.map((point) => (
                  <div
                    key={point.label}
                    className="rounded-[1.3rem] border border-slate-200/85 bg-white/78 px-4 py-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)]"
                  >
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                      {point.label}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-slate-950">
                      {point.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* <div className="mt-8 rounded-[1.75rem] border border-slate-200/85 bg-slate-950 px-5 py-5 shadow-[0_18px_42px_rgba(15,23,42,0.12)] sm:px-6">
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.18em] text-blue-300">
                  Perfil profesional
                </p>
                <p className="mt-3 max-w-3xl text-[1rem] leading-8 text-slate-100">
                  Desarrollador de software enfocado en aplicaciones web,
                  sistemas internos, integraciones y soluciones orientadas a
                  procesos de negocio.
                </p>
              </div> */}
            </div>

            {/* Columna derecha */}
            <div className="min-w-0">
              <div className="overflow-hidden rounded-[1.9rem] border border-slate-200/90 bg-white/92 p-5 shadow-[0_12px_34px_rgba(15,23,42,0.05)] sm:p-6 lg:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.22em] text-slate-400">
                      Información de contacto
                    </p>
                    <p className="mt-2 font-[var(--font-manrope)] text-[1.35rem] font-extrabold tracking-[-0.04em] text-slate-950">
                      Erick Guevara Morales
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Desarrollador de software
                    </p>
                  </div>

                  <div className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-emerald-700">
                    Disponible
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {contactItems.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noreferrer" : undefined}
                        className="group flex items-center justify-between gap-4 rounded-[1.35rem] border border-slate-200/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,250,252,0.92))] px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_24px_rgba(15,23,42,0.05)]"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200/85 bg-white text-slate-700 shadow-[0_6px_16px_rgba(15,23,42,0.04)] transition-all duration-300 group-hover:border-blue-100 group-hover:bg-blue-50/80 group-hover:text-blue-700">
                            <Icon className="h-5 w-5" strokeWidth={1.9} />
                          </div>

                          <div className="min-w-0">
                            <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-slate-400">
                              {item.label}
                            </p>
                            <p className="mt-1 truncate text-[0.98rem] font-semibold text-slate-950">
                              {item.value}
                            </p>
                          </div>
                        </div>

                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-slate-300 transition-colors duration-300 group-hover:text-blue-700"
                        />
                      </a>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-[1.45rem] border border-slate-200/85 bg-slate-50/90 p-4 sm:p-5">
                  <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-slate-400">
                    Ubicación
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    {personalInfo.ubicacion}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Abierto a colaboración profesional, proyectos y
                    oportunidades relacionadas con desarrollo de software.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}