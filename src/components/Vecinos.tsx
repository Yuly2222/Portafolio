import TransitionLink from "@/components/TransitionLink";
import { disciplinas, type Disciplina } from "@/data/site";

/**
 * Botones al módulo anterior y al siguiente, cada uno del color de su destino.
 * Dan la vuelta: después del último viene el primero.
 */
export default function Vecinos({
  slug,
  grande = false,
}: {
  slug: Disciplina["slug"];
  grande?: boolean;
}) {
  const actual = disciplinas.findIndex((d) => d.slug === slug);
  const total = disciplinas.length;

  return (
    <nav
      aria-label={grande ? "Otros módulos, al final" : "Otros módulos"}
      className={`vecinos ${grande ? "vecinos-grandes" : ""}`}
    >
      {([["Anterior", total - 1], ["Siguiente", 1]] as const).map(([texto, salto]) => {
        const { slug: destino, label } = disciplinas[(actual + salto) % total];
        return (
          <TransitionLink key={texto} href={`/${destino}`} data-mundo={destino} className="vecino">
            <span>
              {texto} <strong className={grande ? "estrecha" : ""}>{label}</strong>
            </span>
            <svg aria-hidden viewBox="0 0 94 60" className="terminal-flechas">
              <path d="M0 0H18L42 30L18 60H0L24 30Z" />
              <path d="M0 0H18L42 30L18 60H0L24 30Z" transform="translate(52)" />
            </svg>
          </TransitionLink>
        );
      })}
    </nav>
  );
}
