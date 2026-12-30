import type { CSSProperties } from "react";
import Vecinos from "@/components/Vecinos";
import { disciplinas, type Disciplina } from "@/data/site";

/** Ancho de cada palabra en em con la letra estrecha; hace que llene la pantalla. */
const ANCHO: Record<Disciplina["slug"], number> = {
  diseno: 2.75,
  fotografia: 4.62,
  ilustracion: 7.18,
};

/** Pistas del fondo, como las de un circuito: la mitad derecha es el espejo. */
const PISTAS = Array.from({ length: 9 }, (_, i) => {
  const y = 40 + i * 65;
  const x = 60 + ((i * 97) % 260);
  return `M0 ${y}H${x}L${x + 24} ${y + (i % 2 ? -24 : 24)}H500`;
}).join("");

function Flechas({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 60" className={`terminal-flechas ${className}`}>
      {[0, 1, 2].map((i) => (
        <path key={i} d="M0 0H18L42 30L18 60H0L24 30Z" transform={`translate(${i * 52})`} />
      ))}
    </svg>
  );
}

function Mira() {
  return (
    <svg viewBox="0 0 40 40" className="terminal-mira">
      <circle cx="20" cy="20" r="17" />
      <circle cx="20" cy="20" r="11" strokeDasharray="12 5.28" />
      <path d="M20 14V26M14 20H26" />
    </svg>
  );
}

/** Título de cada disciplina, como la pantalla de una terminal. Los símbolos son adorno. */
export default function PageTitle({ disciplina }: { disciplina: Disciplina }) {
  const numero = disciplinas.indexOf(disciplina) + 1;

  return (
    <div className="terminal" style={{ "--em": ANCHO[disciplina.slug] } as CSSProperties}>
      <svg aria-hidden viewBox="0 0 1000 600" preserveAspectRatio="none" className="terminal-pistas">
        <path d={PISTAS} />
        <path d={PISTAS} transform="translate(1000) scale(-1 1)" />
      </svg>

      <Vecinos slug={disciplina.slug} />

      <div className="terminal-pantalla">
        <div aria-hidden className="terminal-franja">
          <span className="flex gap-1">
            {["+", "×", "–"].map((simbolo) => (
              <span key={simbolo} className="terminal-boton">
                {simbolo}
              </span>
            ))}
          </span>
          <span className="candado">
            <svg viewBox="0 0 24 24">
              <path d="M7.5 12V7.5a4.5 4.5 0 0 1 9 0V12" className="candado-arco" />
              <path d="M4 11H20V22H4Z" className="candado-cuerpo" />
            </svg>
            <span className="candado-texto">Desbloqueado</span>
          </span>
          <span className="terminal-ficha">0{numero}</span>
        </div>
        <h1 className="estrecha">{disciplina.label}</h1>
      </div>
      <p className="terminal-aviso">{disciplina.intro}</p>

      <div aria-hidden className="mt-8 flex items-center justify-between md:mt-12">
        <Flechas className="h-9 -scale-x-100 md:h-16" />
        <Mira />
        <Mira />
        <Mira />
        <Flechas className="h-9 md:h-16" />
      </div>
    </div>
  );
}
