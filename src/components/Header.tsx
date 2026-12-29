"use client";

import { usePathname } from "next/navigation";
import TransitionLink from "@/components/TransitionLink";
import { useSeccionActiva } from "@/components/useSeccionActiva";
import { disciplinas } from "@/data/site";

const tabClass = "pestana flex h-11 items-center px-1 sm:px-3 lg:px-6";

export default function Header() {
  const pathname = usePathname();
  const enContacto = useSeccionActiva("contacto") === "contacto";
  const pagina = disciplinas.find(({ slug }) => pathname.split("/")[1] === slug)?.slug;
  const activa = enContacto ? "contacto" : pagina;

  return (
    <header
      data-mundo={activa}
      className="fixed inset-x-0 top-0 z-40 flex h-14 items-end justify-between bg-tinta pl-3 text-[min(0.8rem,3.4vw)] font-semibold text-hueso sm:text-sm md:pl-8"
    >
      <TransitionLink
        href="/"
        className="estrecha flex h-14 items-center text-[min(2rem,8vw)] text-amarillo -outline-offset-4 hover:text-hueso sm:text-[2.75rem]"
      >
        Yuly<span className="hidden lg:inline">&nbsp;Dayana</span>
        <span className="sr-only">, inicio</span>
      </TransitionLink>

      <nav aria-label="Principal" className="flex gap-1 pr-2 sm:gap-2 md:pr-8">
        {disciplinas.map(({ slug, label }) => (
          <TransitionLink
            key={slug}
            href={`/${slug}`}
            data-mundo={slug}
            data-activa={activa === slug}
            aria-current={pathname === `/${slug}` ? "page" : pagina === slug ? "true" : undefined}
            className={tabClass}
          >
            {label}
          </TransitionLink>
        ))}
        <a
          href="#contacto"
          data-mundo="contacto"
          data-activa={enContacto}
          className={tabClass}
        >
          Contacto
        </a>
      </nav>

      {/* Panel al que se une la pestaña seleccionada. */}
      {activa && (
        <span
          aria-hidden
          className="borde-panel pointer-events-none absolute inset-x-0 top-full -mt-px h-7 bg-mundo"
        />
      )}
    </header>
  );
}
