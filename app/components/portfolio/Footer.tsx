import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { personalInfo } from "../lib/portfolio-data";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Tecnologías", href: "#tecnologias" },
  { label: "Contacto", href: "#contacto" },
];

const contactLinks = [
  {
    label: "Correo",
    href: `mailto:${personalInfo.email}`,
    value: personalInfo.email,
    icon: Mail,
  },
  {
    label: "Teléfono",
    href: `tel:${personalInfo.telefono}`,
    value: personalInfo.telefono,
    icon: Phone,
  },
  {
    label: "GitHub",
    href: personalInfo.github,
    value: "Abrir perfil",
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    href: personalInfo.linkedin,
    value: "Abrir perfil",
    icon: Linkedin,
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-slate-800/80 bg-[#020617] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.98)_0%,rgba(2,6,23,1)_100%)]" />
        <div className="absolute left-[-80px] top-[-60px] h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-[-100px] right-[-30px] h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,rgba(148,163,184,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.18)_1px,transparent_1px)] [background-size:54px_54px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(148,163,184,0.38),transparent)]" />
      </div>

      <div className="container-site relative z-10 py-16 sm:py-18 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.68rem] font-extrabold uppercase tracking-[0.2em] text-slate-300 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              <span className="text-slate-200">Portafolio profesional</span>
            </div>

            <h3 className="mt-7 font-[var(--font-manrope)] text-[1.9rem] font-extrabold leading-tight tracking-[-0.045em] text-white sm:text-[2.2rem]">
              Erick Guevara Morales
            </h3>

            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">
              Desarrollador de software full-stack
            </p>

            <p className="mt-6 max-w-xl text-[1rem] leading-8 text-slate-300">
              Desarrollo aplicaciones web, sistemas internos e integraciones
              orientadas a procesos de negocio, combinando frontend, backend,
              lógica de negocio y estructura de datos en productos claros y
              funcionales.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-4 py-2.5 text-sm font-semibold !text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.12] [&_*]:!text-white [&>svg]:!stroke-white [&>svg]:!fill-white"
              >
                <Mail size={16} className="!text-white !stroke-white" />
                <span className="!text-white">Escribirme</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2.5 text-sm font-semibold text-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/30 hover:bg-blue-400/15"
              >
                <Linkedin size={16} className="stroke-current" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-slate-500">
                Navegación
              </p>

              <nav className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm font-semibold text-slate-300 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-slate-500">
                Contacto
              </p>

              <div className="mt-6 space-y-4">
                {contactLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-4 transition-all duration-300 hover:border-white/14 hover:bg-white/[0.06]"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/[0.06] text-slate-300 transition-colors duration-300 group-hover:text-white">
                        <Icon size={16} className="stroke-current" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-slate-500">
                          {item.label}
                        </p>
                        <p className="mt-1.5 truncate text-sm font-semibold leading-6 text-slate-200 group-hover:text-white">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 h-px bg-white/10" />

        <div className="mt-7 flex flex-col gap-4 sm:gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <p>© {new Date().getFullYear()} Erick Guevara Morales</p>

            <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:inline-block" />

            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-slate-300">
              Versión 1.0
            </span>
          </div>

          <p className="text-sm leading-7 text-slate-400">
            Construido con Next.js, TypeScript y Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}