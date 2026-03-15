"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Tecnologías", href: "#tecnologias" },
  { label: "Contacto", href: "#contacto" },
];

const SCROLL_TARGET_OFFSET = 92;
const ACTIVE_LINE_OFFSET = 140;

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#inicio");

  const getNavHref = useCallback(
    (href: string) => (isHome ? href : `/${href}`),
    [isHome]
  );

  const getSections = useCallback(() => {
    if (!isHome) return [];

    return navLinks
      .map((item) => {
        const id = item.href.replace("#", "");
        return document.getElementById(id);
      })
      .filter((section): section is HTMLElement => Boolean(section));
  }, [isHome]);

  const calculateActiveSection = useCallback(() => {
    if (!isHome) return "";

    const sections = getSections();
    if (!sections.length) return "#inicio";

    const activeLine = ACTIVE_LINE_OFFSET;
    let bestId = `#${sections[0].id}`;
    let bestDistance = Number.POSITIVE_INFINITY;

    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      const topDistance = Math.abs(rect.top - activeLine);
      const containsActiveLine =
        rect.top <= activeLine && rect.bottom >= activeLine;

      if (containsActiveLine) {
        return `#${section.id}`;
      }

      if (topDistance < bestDistance) {
        bestDistance = topDistance;
        bestId = `#${section.id}`;
      }
    }

    const first = sections[0];
    if (first && first.getBoundingClientRect().top > activeLine) {
      return `#${first.id}`;
    }

    const last = sections[sections.length - 1];
    if (last && last.getBoundingClientRect().top <= activeLine) {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      if (nearBottom) {
        return `#${last.id}`;
      }
    }

    return bestId;
  }, [getSections, isHome]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      if (!isHome) return;

      const next = calculateActiveSection();
      if (next) {
        setActiveSection((prev) => (prev === next ? prev : next));
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, [calculateActiveSection, isHome]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

    const syncState = () => {
      const hash = window.location.hash;

      if (hash) {
        const hashElement = document.getElementById(hash.replace("#", ""));
        if (hashElement) {
          const rect = hashElement.getBoundingClientRect();

          if (rect.top <= ACTIVE_LINE_OFFSET + 40 && rect.bottom >= 0) {
            setActiveSection(hash);
            return;
          }
        }
      }

      const next = calculateActiveSection();
      if (next) {
        setActiveSection(next);
      }
    };

    syncState();
    window.addEventListener("hashchange", syncState);
    window.addEventListener("load", syncState);

    return () => {
      window.removeEventListener("hashchange", syncState);
      window.removeEventListener("load", syncState);
    };
  }, [calculateActiveSection, isHome]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }

      if (isHome) {
        const next = calculateActiveSection();
        if (next) {
          setActiveSection(next);
        }
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [calculateActiveSection, isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = useCallback(() => {
    setOpen(false);
  }, []);

  const handleNavClick = useCallback(
    (href: string) => {
      setOpen(false);

      if (!isHome) return;

      const element = document.getElementById(href.replace("#", ""));
      if (!element) return;

      const top =
        element.getBoundingClientRect().top +
        window.scrollY -
        SCROLL_TARGET_OFFSET;

      setActiveSection(href);
      window.history.replaceState(null, "", href);

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    },
    [isHome]
  );

  const headerClasses = useMemo(() => {
    return [
      "fixed inset-x-0 top-0 z-50 transition-all duration-300",
      scrolled
        ? "border-b border-slate-200/80 bg-white/80 shadow-[0_16px_50px_rgba(15,23,42,0.07)] backdrop-blur-2xl"
        : "border-b border-transparent bg-white/46 backdrop-blur-xl",
    ].join(" ");
  }, [scrolled]);

  return (
    <>
      <header className={headerClasses}>
        <div className="container-site">
          <div className="flex h-20 items-center justify-between gap-3 lg:h-[88px]">
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={open}
                aria-controls="mobile-nav-panel"
                onClick={() => setOpen((prev) => !prev)}
                className={[
                  "inline-flex h-11 w-11 items-center justify-center rounded-2xl border text-slate-900 transition-all duration-300",
                  "[&>svg]:stroke-current",
                  scrolled
                    ? "border-slate-200/90 bg-white/94 shadow-[0_10px_24px_rgba(15,23,42,0.06)]"
                    : "border-white/80 bg-white/82 shadow-[0_8px_22px_rgba(15,23,42,0.05)]",
                  "hover:-translate-y-0.5 hover:bg-white",
                ].join(" ")}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

            <a
              href={getNavHref("#inicio")}
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  handleNavClick("#inicio");
                }
              }}
              className="group flex min-w-0 items-center gap-3 lg:flex-1"
            >
              <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 text-sm font-black tracking-[-0.04em] text-slate-950 shadow-[0_10px_26px_rgba(15,23,42,0.06)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_16px_32px_rgba(15,23,42,0.08)]">
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.14),transparent_48%)]" />
                <span className="relative text-slate-950">EG</span>
              </span>

              <div className="min-w-0">
                <div className="truncate font-[var(--font-manrope)] text-[0.98rem] font-extrabold tracking-[-0.04em] text-slate-950 sm:text-[1.02rem]">
                  Erick Guevara Morales
                </div>
                <div className="truncate text-[0.72rem] font-medium uppercase tracking-[0.12em] text-slate-500 sm:text-[0.75rem]">
                  Desarrollador de software
                </div>
              </div>
            </a>

            <nav className="hidden items-center rounded-full border border-slate-200/80 bg-white/74 p-1 shadow-[0_12px_32px_rgba(15,23,42,0.05)] backdrop-blur-xl lg:flex">
              {navLinks.map((item) => {
                const isActive = isHome && activeSection === item.href;

                return (
                  <a
                    key={item.href}
                    href={getNavHref(item.href)}
                    onClick={(e) => {
                      if (isHome) {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }
                    }}
                    className={[
                      "relative rounded-full px-4 py-2.5 text-[0.92rem] font-semibold tracking-[-0.01em] transition-all duration-300",
                      isActive
                        ? "bg-slate-950 !text-white shadow-[0_12px_24px_rgba(15,23,42,0.16)] [&_*]:!text-white [&>svg]:!stroke-white [&>svg]:!fill-white"
                        : "text-slate-600 hover:bg-white hover:text-slate-950",
                    ].join(" ")}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span className={isActive ? "!text-white" : ""}>
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="hidden items-center justify-end lg:flex lg:flex-1">
              <a
                href={getNavHref("#contacto")}
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault();
                    handleNavClick("#contacto");
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200/85 bg-white/90 px-4 py-3 text-sm font-semibold text-slate-800 shadow-[0_10px_24px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:text-slate-950"
              >
                <Mail size={16} className="stroke-current" />
                <span>Hablemos</span>
                <ArrowUpRight size={15} className="stroke-current" />
              </a>
            </div>

            <div className="w-11 lg:hidden" aria-hidden="true" />
          </div>
        </div>
      </header>

      <button
        type="button"
        aria-label="Cerrar menú"
        onClick={closeMenu}
        className={[
          "fixed inset-0 z-40 bg-slate-950/24 backdrop-blur-[3px] transition-all duration-300 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        ].join(" ")}
      />

      <aside
        id="mobile-nav-panel"
        aria-hidden={!open}
        className={[
          "fixed left-0 top-0 z-50 h-dvh w-[88%] max-w-[360px] border-r border-slate-200/80 bg-white/94 p-5 shadow-[0_24px_70px_rgba(15,23,42,0.16)] backdrop-blur-2xl transition-transform duration-300 lg:hidden",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="flex h-full flex-col">
          <div className="mb-6 flex items-start justify-between gap-4">
            <a
              href={getNavHref("#inicio")}
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  handleNavClick("#inicio");
                } else {
                  setOpen(false);
                }
              }}
              className="group flex min-w-0 items-center gap-3"
            >
              <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-sm font-black tracking-[-0.04em] text-slate-950 shadow-[0_10px_22px_rgba(15,23,42,0.06)]">
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.14),transparent_48%)]" />
                <span className="relative text-slate-950">EG</span>
              </span>

              <div className="min-w-0">
                <p className="truncate font-[var(--font-manrope)] text-[0.98rem] font-extrabold tracking-[-0.04em] text-slate-950">
                  Erick Guevara Morales
                </p>
                <p className="truncate text-[0.74rem] font-medium uppercase tracking-[0.12em] text-slate-500">
                  Desarrollador de software
                </p>
              </div>
            </a>

            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={closeMenu}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-[0_8px_18px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <X size={18} className="stroke-current" />
            </button>
          </div>

          <nav className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const isActive = isHome && activeSection === item.href;

              return (
                <a
                  key={item.href}
                  href={getNavHref(item.href)}
                  onClick={(e) => {
                    if (isHome) {
                      e.preventDefault();
                      handleNavClick(item.href);
                    } else {
                      setOpen(false);
                    }
                  }}
                  className={[
                    "group flex items-center justify-between rounded-[1.15rem] border px-4 py-3.5 text-sm font-semibold tracking-[-0.01em] transition-all duration-200",
                    isActive
                      ? "border-slate-950 bg-slate-950 !text-white shadow-[0_12px_24px_rgba(15,23,42,0.16)] [&_*]:!text-white [&>svg]:!stroke-white [&>svg]:!fill-white"
                      : "border-transparent bg-transparent text-slate-700 hover:border-slate-200 hover:bg-slate-50 hover:text-slate-950",
                  ].join(" ")}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className={isActive ? "!text-white" : ""}>
                    {item.label}
                  </span>

                  <ArrowUpRight
                    size={16}
                    className={
                      isActive
                        ? "!stroke-white !text-white opacity-100"
                        : "stroke-current opacity-40 transition-opacity group-hover:opacity-70"
                    }
                  />
                </a>
              );
            })}
          </nav>

          <div className="mt-5 rounded-[1.75rem] border border-slate-200/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(248,250,252,0.92))] p-4 shadow-[0_12px_28px_rgba(15,23,42,0.05)]">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Disponible para proyectos
            </div>

            <p className="text-sm leading-7 text-slate-700">
              Desarrollo web, sistemas internos, interfaces profesionales,
              backend, integraciones y software orientado a negocio.
            </p>
          </div>

          <div className="mt-auto pt-5">
            <div className="grid gap-3 rounded-[1.75rem] border border-slate-200/90 bg-white/82 p-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
              <a
                href="mailto:erick.guevara@iberopuebla.mx"
                className="group rounded-2xl border border-slate-200/90 bg-white px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300"
              >
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-slate-500">
                  Correo principal
                </p>
                <p className="mt-1 break-all text-sm font-semibold text-slate-900">
                  erick.guevara@iberopuebla.mx
                </p>
              </a>

              <a
                href={getNavHref("#contacto")}
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault();
                    handleNavClick("#contacto");
                  } else {
                    setOpen(false);
                  }
                }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold !text-white shadow-[0_14px_26px_rgba(15,23,42,0.16)] transition-all duration-300 hover:-translate-y-0.5 [&_*]:!text-white [&>svg]:!stroke-white [&>svg]:!fill-white"
              >
                <span className="!text-white">Ir a contacto</span>
                <ArrowUpRight size={16} className="!stroke-white !text-white" />
              </a>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}