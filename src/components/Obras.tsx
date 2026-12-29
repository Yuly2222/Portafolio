"use client";

import { useState } from "react";
import Dibujo from "@/components/Dibujo";
import FilaCurva from "@/components/FilaCurva";
import Foto from "@/components/Foto";
import Lightbox from "@/components/Lightbox";
import Tarjeta from "@/components/Tarjeta";
import type { Obra } from "@/data/site";
import type { Photo } from "@/lib/photos";

/** Fila de tarjetas de reconocimientos. Las que tienen foto la abren en grande. */
export default function Obras({ obras }: { obras: (Obra & { foto?: Photo })[] }) {
  const [abierta, setAbierta] = useState<number | null>(null);
  const fotos = obras.flatMap(({ foto }) => foto ?? []);

  return (
    <>
      <FilaCurva>
        {obras.map(({ titulo, year, detalle, foto, foco, entera }) => (
          <Tarjeta
            key={titulo}
            onClick={foto && (() => setAbierta(fotos.indexOf(foto)))}
            mundo="ilustracion"
            titulo={titulo}
            descripcion={detalle}
            pie={String(year)}
            chica
          >
            {foto ? (
              <span className="tarjeta-foto relative block aspect-[4/3]">
                <Foto
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  sizes="(min-width: 1024px) 29vw, 20rem"
                  className={entera ? "object-contain" : "object-cover"}
                  style={{ objectPosition: foco }}
                />
              </span>
            ) : (
              <Dibujo slug="ilustracion" />
            )}
          </Tarjeta>
        ))}
      </FilaCurva>
      <Lightbox
        photos={fotos}
        index={abierta}
        onClose={() => setAbierta(null)}
        onIndexChange={setAbierta}
      />
    </>
  );
}
