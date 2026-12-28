import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import TransitionLink from "@/components/TransitionLink";
import type { Disciplina } from "@/data/site";

/** Marco de visor que se colorea al activarse. `children` es el dibujo o la foto. */
export default function Tarjeta({
  href,
  mundo,
  titulo,
  descripcion,
  pie,
  chica = false,
  children,
}: {
  href: string;
  mundo: Disciplina["slug"];
  titulo: string;
  descripcion: string;
  pie: string;
  chica?: boolean;
  children: ReactNode;
}) {
  return (
    <TransitionLink href={href} data-mundo={mundo} className="tarjeta snap-start">
      <span aria-hidden className="tarjeta-barra" />
      <span className="flex items-start justify-between gap-4">
        <span className={`estrecha ${chica ? "text-3xl" : "text-5xl lg:text-[4vw] 2xl:text-6xl"}`}>
          {titulo}
        </span>
        <ArrowUpRight
          aria-hidden
          size={chica ? 26 : 34}
          strokeWidth={2.5}
          className="tarjeta-flecha shrink-0"
        />
      </span>
      <span className={`mt-3 block font-bold leading-snug ${chica ? "" : "lg:text-lg"}`}>
        {descripcion}
      </span>
      <span className="my-auto block py-4">{children}</span>
      <span className="block font-bold">{pie}</span>
      <span aria-hidden className="tarjeta-barra tarjeta-barra-abajo" />
    </TransitionLink>
  );
}
