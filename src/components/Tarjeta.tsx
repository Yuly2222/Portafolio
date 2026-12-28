import { ArrowUpRight } from "lucide-react";
import Dibujo from "@/components/Dibujo";
import TransitionLink from "@/components/TransitionLink";
import type { Disciplina } from "@/data/site";

/** Tarjeta de una disciplina: marco de visor y dibujo técnico que se colorea. */
export default function Tarjeta({
  disciplina: { slug, label, descripcion },
  total,
}: {
  disciplina: Disciplina;
  total: string;
}) {
  return (
    <TransitionLink href={`/${slug}`} data-mundo={slug} className="tarjeta snap-start">
      <span aria-hidden className="tarjeta-barra" />
      <span className="flex items-start justify-between gap-4">
        <span className="estrecha text-5xl lg:text-[4vw] 2xl:text-6xl">{label}</span>
        <ArrowUpRight aria-hidden size={34} strokeWidth={2.5} className="tarjeta-flecha shrink-0" />
      </span>
      <span className="mt-3 block font-bold leading-snug lg:text-lg">{descripcion}</span>
      <span className="my-auto block py-4">
        <Dibujo slug={slug} />
      </span>
      <span className="block font-bold">{total}</span>
      <span aria-hidden className="tarjeta-barra tarjeta-barra-abajo" />
    </TransitionLink>
  );
}
