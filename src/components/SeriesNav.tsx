"use client";

import { useSeccionActiva } from "@/components/useSeccionActiva";

/** Subpestañas de las series: siguen visibles al bajar y marcan la serie actual. */
export default function SeriesNav({
  series,
}: {
  series: { slug: string; label: string; total: number }[];
}) {
  const activa = useSeccionActiva(
    [...series.map(({ slug }) => slug), "contacto"].join(" "),
  );

  return (
    <nav
      aria-label="Series"
      // En contacto se retira para no competir con el panel de esa pestaña.
      data-oculta={activa === "contacto"}
      className="borde-panel data-[oculta=true]:invisible sticky top-14 z-30 -mb-5 flex gap-1 bg-magenta px-3 pb-5 pt-4 text-sm font-bold sm:gap-2 md:px-8 md:text-lg"
    >
      {series.map(({ slug, label, total }) => (
        <a
          key={slug}
          href={`#${slug}`}
          data-mundo="ilustracion"
          data-activa={activa === slug}
          className="pestana flex h-11 items-center px-3 sm:px-8 md:h-12"
        >
          {label} ({total})
        </a>
      ))}
    </nav>
  );
}
