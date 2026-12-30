import type { ReactNode } from "react";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import TransitionLink from "@/components/TransitionLink";
import type { Disciplina } from "@/data/site";

/**
 * Marco de visor que se colorea al activarse. `children` es el dibujo o la foto.
 * Con `href` es un enlace, con `onClick` un botón y sin ninguno, solo un marco.
 * `rompe`: el enlace se agrieta como un vidrio al oprimirlo.
 */
export default function Tarjeta({
  href,
  onClick,
  mundo,
  titulo,
  descripcion,
  pie,
  chica = false,
  rompe = false,
  children,
}: {
  href?: string;
  onClick?: () => void;
  mundo: Disciplina["slug"];
  titulo: string;
  descripcion: string;
  pie: string;
  chica?: boolean;
  rompe?: boolean;
  children: ReactNode;
}) {
  const Icono = href ? ArrowUpRight : Maximize2;
  const contenido = (
    <>
      <span aria-hidden className="tarjeta-barra" />
      {/* 7.2: ancho en em de «Reconocimientos», para que quepa junto a la flecha. */}
      <span className="@container flex items-start justify-between gap-4">
        <span className={`estrecha ${chica ? "text-3xl lg:text-[2.6rem]" : "text-[min(3.75rem,(100cqi-3.25rem)/7.2)]"}`}>
          {titulo}
        </span>
        {(href || onClick) && (
          <Icono
            aria-hidden
            size={chica ? 26 : 34}
            strokeWidth={2.5}
            className="tarjeta-flecha shrink-0"
          />
        )}
      </span>
      <span className={`mt-3 block font-bold leading-snug ${chica ? "lg:text-xl" : "lg:text-lg"}`}>
        {descripcion}
      </span>
      <span className="my-auto block py-4">{children}</span>
      <span className={`block font-bold ${chica ? "lg:text-xl" : ""}`}>{pie}</span>
      <span aria-hidden className="tarjeta-barra tarjeta-barra-abajo" />
    </>
  );
  const marco = { "data-mundo": mundo, className: "tarjeta snap-start text-left" };

  if (href)
    return (
      <TransitionLink href={href} rompe={rompe} {...marco}>
        {contenido}
      </TransitionLink>
    );
  if (onClick)
    return (
      <button type="button" onClick={onClick} {...marco}>
        {contenido}
      </button>
    );
  return <div {...marco}>{contenido}</div>;
}
