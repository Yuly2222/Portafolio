import type { CSSProperties } from "react";
import type { Disciplina } from "@/data/site";

/** Ancho de cada palabra en em con la letra estrecha; hace que llene la pantalla. */
const ANCHO: Record<Disciplina["slug"], number> = {
  diseno: 2.75,
  fotografia: 4.62,
  ilustracion: 7.18,
};

export default function PageTitle({ disciplina }: { disciplina: Disciplina }) {
  const style = {
    "--em": ANCHO[disciplina.slug],
    "--lamina": `url("/images/poster/${disciplina.slug}.webp")`,
  } as CSSProperties;

  return (
    <div className="bg-mundo pt-14">
      <div className="partido overflow-hidden border-t-[1.75rem] border-tinta" style={style}>
        <h1 className="estrecha">{disciplina.label}</h1>
      </div>
      <p className="bg-mundo px-4 pb-16 pt-6 text-2xl font-semibold leading-snug text-tinta md:px-8 md:pb-24 md:text-4xl">
        <span className="block max-w-[34ch] text-pretty">{disciplina.intro}</span>
      </p>
    </div>
  );
}
