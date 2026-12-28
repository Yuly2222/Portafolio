"use client";

import { useEffect, useRef, useState } from "react";
import { disciplinas } from "@/data/site";

/** Mitad izquierda; la derecha es su espejo. Se dibuja del centro hacia afuera. */
const ALA = "M455 96H408L394 82H376M362 82H336L322 66H296L284 72H262L176 52L110 0";

function Alas({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 1000 110" className={`intro-alas ${className}`}>
      {["", "translate(1000) scale(-1 1)"].map((transform) => (
        <g key={transform} transform={transform || undefined}>
          <path d={ALA} pathLength={1} />
          <path d="M452 104H424L416 96H446Z" className="intro-luz" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Animación de carga: un visor que se enciende y enfoca. Es decorativa; toda la
 * coreografía está en globals.css y cualquier clic, tecla o scroll la salta.
 */
export default function Intro() {
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) return;
    const saltar = () => setVisible(false);
    // `finished` también sirve si la animación acabó antes de cargar el JS, y sin
    // animaciones (movimiento reducido) la lista está vacía y se quita de una vez.
    Promise.all(ref.current?.getAnimations().map((a) => a.finished) ?? []).then(
      saltar,
      () => {},
    );
    const eventos = ["pointerdown", "keydown", "wheel"] as const;
    eventos.forEach((e) => window.addEventListener(e, saltar, { passive: true }));
    return () => eventos.forEach((e) => window.removeEventListener(e, saltar));
  }, [visible]);

  if (!visible) return null;

  return (
    <div ref={ref} aria-hidden className="intro">
      <div className="intro-visor">
        <Alas className="top-[7svh]" />
        <Alas className="bottom-(--ala) -scale-y-100" />

        <svg viewBox="0 0 100 100" className="intro-emblema">
          <circle cx="50" cy="50" r="46" />
          {/* Diafragma de seis hojas */}
          {[0, 60, 120, 180, 240, 300].map((giro) => (
            <path key={giro} d="M50 28L31 39L76 13" transform={`rotate(${giro} 50 50)`} />
          ))}
        </svg>

        <svg viewBox="0 0 200 200" className="intro-mira">
          <circle cx="100" cy="100" r="88" pathLength={4} strokeDasharray=".72 .28" strokeDashoffset="-.14" strokeWidth="12" />
          <circle cx="100" cy="100" r="44" strokeWidth="1.5" />
          <path d="M100 84V116M84 100H116" strokeWidth="2" />
        </svg>

        {["left-0 top-0", "right-0 top-0 -scale-x-100", "bottom-0 left-0 -scale-y-100", "bottom-0 right-0 -scale-100"].map(
          (esquina) => (
            <div key={esquina} className={`absolute m-[clamp(1rem,9vw,9rem)] my-[24svh] ${esquina}`}>
              <svg viewBox="0 0 60 40" className="intro-esquina">
                <path d="M2 38L20 22V8L26 2H58" />
              </svg>
            </div>
          ),
        )}

        <ul className="intro-disciplinas">
          {disciplinas.map(({ slug, label }) => (
            <li key={slug} data-mundo={slug}>
              {label}
            </li>
          ))}
        </ul>

        <div className="intro-carga">
          Cargando
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} style={{ animationDelay: `${2.2 - i * 0.11}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
