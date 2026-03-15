import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import Navbar from "@/app/components/portfolio/Navbar";
import {
  getProjectBySlug,
  projectDetails,
} from "@/app/components/lib/project-details";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projectDetails.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Proyecto no encontrado",
    };
  }

  return {
    title: `${project.titulo} | Erick Guevara Morales`,
    description: project.resumen,
  };
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-[1rem] leading-8 text-slate-600"
        >
          <span className="mt-3 h-2.5 w-2.5 shrink-0 rounded-full bg-slate-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-hidden bg-[var(--background)] pt-[104px] text-[var(--foreground)] sm:pt-[112px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#f8fafc_0%,#ffffff_42%,#f8fafc_100%)]" />
          <div className="absolute left-[-8rem] top-[-4rem] h-[20rem] w-[20rem] rounded-full bg-blue-100/50 blur-[100px]" />
          <div className="absolute right-[-10rem] top-[10%] h-[22rem] w-[22rem] rounded-full bg-slate-200/45 blur-[110px]" />
        </div>

        <div className="container-site py-8 sm:py-10 lg:py-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="secondary-button">
              <ArrowLeft size={16} />
              Volver al inicio
            </Link>

            <Link href="/proyectos" className="ghost-button">
              Ver todos los proyectos
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <section className="relative overflow-hidden rounded-[2rem] border border-slate-200/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.86))] p-6 shadow-[0_16px_40px_rgba(15,23,42,0.05)] sm:p-8 lg:p-10">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-100/50 blur-3xl" />

            <div className="relative max-w-5xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="section-kicker">{project.heroLabel}</span>
                <span className="chip">{project.estado}</span>
              </div>

              <h1 className="mt-6 font-[var(--font-manrope)] text-[2.5rem] font-extrabold leading-[0.95] tracking-[-0.06em] text-slate-950 sm:text-[3.4rem] lg:text-[4.6rem]">
                {project.titulo}
              </h1>

              <p className="mt-6 max-w-4xl text-[1.05rem] leading-8 text-slate-600 sm:text-[1.12rem] sm:leading-9">
                {project.descripcionLarga}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-[1.4rem] border border-slate-200 bg-white/85 p-4">
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Tipo
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-950">
                    {project.tipo}
                  </p>
                </div>

                <div className="rounded-[1.4rem] border border-slate-200 bg-white/85 p-4">
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Rol
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-950">
                    {project.rol}
                  </p>
                </div>

                <div className="rounded-[1.4rem] border border-slate-200 bg-white/85 p-4">
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Estado
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-950">
                    {project.estado}
                  </p>
                </div>

                <div className="rounded-[1.4rem] border border-slate-200 bg-white/85 p-4">
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Periodo
                  </p>
                  <p className="mt-2 text-sm font-semibold text-slate-950">
                    {project.anio}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <article className="rounded-[2rem] border border-slate-200/85 bg-white/92 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:p-8">
              <h2 className="font-[var(--font-manrope)] text-[1.6rem] font-extrabold tracking-[-0.04em] text-slate-950">
                Contexto y enfoque
              </h2>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="text-sm font-extrabold text-slate-950">
                    Problema
                  </p>
                  <p className="mt-2 text-[1rem] leading-8 text-slate-600">
                    {project.problema}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-extrabold text-slate-950">
                    Solución
                  </p>
                  <p className="mt-2 text-[1rem] leading-8 text-slate-600">
                    {project.solucion}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-extrabold text-slate-950">
                    Impacto
                  </p>
                  <p className="mt-2 text-[1rem] leading-8 text-slate-600">
                    {project.impacto}
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-[2rem] border border-slate-200/85 bg-white/92 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:p-8">
              <h2 className="font-[var(--font-manrope)] text-[1.6rem] font-extrabold tracking-[-0.04em] text-slate-950">
                Aspectos destacados
              </h2>

              <div className="mt-6">
                <BulletList items={project.destacados} />
              </div>
            </article>
          </section>

          <section className="mt-6 grid gap-6 lg:grid-cols-2">
            <article className="rounded-[2rem] border border-slate-200/85 bg-white/92 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:p-8">
              <h2 className="font-[var(--font-manrope)] text-[1.6rem] font-extrabold tracking-[-0.04em] text-slate-950">
                Detalle técnico
              </h2>

              <div className="mt-6">
                <BulletList items={project.detalleTecnico} />
              </div>
            </article>

            <article className="rounded-[2rem] border border-slate-200/85 bg-white/92 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:p-8">
              <h2 className="font-[var(--font-manrope)] text-[1.6rem] font-extrabold tracking-[-0.04em] text-slate-950">
                Resultados
              </h2>

              <div className="mt-6">
                <BulletList items={project.resultados} />
              </div>
            </article>
          </section>

          <section className="mt-6 rounded-[2rem] border border-slate-200/85 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.90))] p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] sm:p-8">
            <div className="max-w-3xl">
              <span className="section-kicker">Galería del proyecto</span>

              <h2 className="mt-6 font-[var(--font-manrope)] text-[1.8rem] font-extrabold tracking-[-0.04em] text-slate-950">
                Espacio preparado para 2–3 vistas del proyecto
              </h2>

              <p className="mt-4 text-[1rem] leading-8 text-slate-600">
                Esta sección ya está lista para que agregues capturas del
                proyecto. Solo coloca tus imágenes en la ruta sugerida de cada
                bloque.
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {project.images.map((image) => (
                <article
                  key={image.suggestedPath}
                  className="overflow-hidden rounded-[1.6rem] border border-slate-200/85 bg-white shadow-[0_8px_22px_rgba(15,23,42,0.04)]"
                >
                  <div className="flex aspect-[16/10] items-center justify-center bg-[linear-gradient(135deg,rgba(248,250,252,1),rgba(239,246,255,0.9))] p-6">
                    <div className="w-full rounded-[1.25rem] border border-dashed border-slate-300 bg-white/80 px-4 py-6 text-center">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                        Imagen sugerida
                      </p>
                      <p className="mt-3 text-sm font-semibold text-slate-900">
                        {image.title}
                      </p>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-sm font-semibold text-slate-950">
                      {image.title}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {image.caption}
                    </p>
                    <p className="mt-3 break-all text-xs text-slate-400">
                      Ruta sugerida: {image.suggestedPath}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
