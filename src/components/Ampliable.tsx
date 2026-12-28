"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Maximize2, X } from "lucide-react";

/**
 * Muestra `children` y, al tocarlo, lo abre a pantalla completa. En un celular
 * vertical lo apaisado se gira para aprovechar el largo de la pantalla
 * (clases en globals.css). `grande` es la versión ampliada, si es distinta.
 */
export default function Ampliable({
  nombre,
  ancho,
  alto,
  grande,
  aviso = false,
  children,
}: {
  nombre: string;
  ancho: number;
  alto: number;
  grande?: ReactNode;
  /** Escribe "Toca para ampliar" en celular, para lo que no se lee en pequeño. */
  aviso?: boolean;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [abierto, setAbierto] = useState(false);
  const proporcion = ancho / alto;
  const forma = proporcion > 1.2 ? "apaisada" : proporcion < 0.35 ? "larga" : "vertical";

  return (
    <>
      <div className="relative">
        {children}
        {aviso && (
          <p aria-hidden className="mt-3 flex items-center gap-2 text-base font-bold text-amarillo md:hidden">
            <Maximize2 size={18} strokeWidth={2.5} />
            Toca para ampliar
          </p>
        )}
        <button
          type="button"
          aria-label={`Ampliar: ${nombre}`}
          onClick={() => {
            setAbierto(true);
            dialogRef.current?.showModal();
          }}
          className="group absolute inset-0 cursor-zoom-in"
        >
          <span
            aria-hidden
            className={`absolute bottom-2 right-2 bg-tinta p-2 text-amarillo group-hover:bg-amarillo group-hover:text-tinta ${aviso ? "hidden md:block" : ""}`}
          >
            <Maximize2 size={18} strokeWidth={2.5} />
          </span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={nombre}
        onClose={() => setAbierto(false)}
        // Un toque en cualquier parte cierra.
        onClick={() => dialogRef.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none cursor-zoom-out overflow-y-auto overflow-x-hidden overscroll-contain bg-tinta text-hueso"
      >
        {abierto && (
          <>
            <div
              className={`ampliada ampliada-${forma}`}
              style={{ "--r": proporcion, "--ancho": `${ancho}px` } as CSSProperties}
            >
              {grande ?? children}
            </div>
            <button
              type="button"
              aria-label="Cerrar"
              className="fixed right-2 top-2 bg-amarillo p-2.5 text-tinta"
            >
              <X size={26} strokeWidth={2.5} />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
