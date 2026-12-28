/** Piezas que comparten los casos de estudio. */
import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Ampliable from "@/components/Ampliable";
import TransitionLink from "@/components/TransitionLink";
import type { Proyecto } from "@/data/site";
import { getPhotos, type Photo } from "@/lib/photos";

export async function Encabezado({
  proyecto,
  antetitulo,
  entrada,
  ficha,
  altPortada,
}: {
  proyecto: Proyecto;
  antetitulo: string;
  entrada: string;
  ficha: string[][];
  altPortada: string;
}) {
  const [portada] = await getPhotos(`diseno/${proyecto.slug}`, proyecto.titulo);
  return (
    <header className="pt-14">
      <div className="relative">
        <Image
          src={portada.src}
          alt={altPortada}
          width={portada.width}
          height={portada.height}
          sizes="100vw"
          priority
          className="h-auto w-full object-cover object-top md:max-h-[85svh]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-tinta to-transparent"
        />
      </div>
      <div className="px-4 pb-12 pt-6 md:px-8 md:pb-16">
        <TransitionLink
          href="/diseno"
          className="inline-flex min-h-11 items-center gap-2 text-lg font-extrabold underline decoration-2 underline-offset-4"
        >
          <ArrowLeft aria-hidden size={22} strokeWidth={2.5} />
          Todos los proyectos
        </TransitionLink>
        <p className="mt-6 text-xl font-extrabold md:text-3xl">{antetitulo}</p>
        <h1 className="estrecha mt-2 text-[15vw] text-amarillo md:text-[11vw]">
          {proyecto.titulo}
        </h1>
        <p className="mt-6 max-w-[42ch] text-xl font-semibold leading-snug md:text-3xl">
          {entrada}
        </p>
        {proyecto.enlaces?.map(({ texto, href }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex min-h-12 items-center gap-2 bg-amarillo px-5 text-lg font-extrabold text-tinta hover:bg-hueso"
          >
            {texto}
            <ArrowUpRight aria-hidden size={22} strokeWidth={2.5} />
            <span className="sr-only">(se abre en otra pestaña)</span>
          </a>
        ))}
      </div>
      <dl className="grid gap-6 bg-amarillo px-4 py-8 text-tinta sm:grid-cols-2 md:px-8 lg:grid-cols-5">
        {ficha.map(([dato, valor]) => (
          <div key={dato}>
            <dt className="font-extrabold">{dato}</dt>
            <dd className="mt-1">{valor}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

export function Seccion({
  titulo,
  amarilla = false,
  children,
}: {
  titulo: string;
  amarilla?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={`py-14 md:py-24 ${amarilla ? "bg-amarillo text-tinta" : ""}`}>
      <div className="mx-auto max-w-6xl space-y-8 px-4 text-lg leading-relaxed md:space-y-10 md:px-8">
        <h2
          className={`estrecha mx-auto max-w-3xl text-balance text-5xl md:text-7xl ${amarilla ? "" : "text-amarillo"}`}
        >
          {titulo}
        </h2>
        {children}
      </div>
    </section>
  );
}

/** Columna angosta para leer; las imágenes y los diagramas usan todo el ancho. */
export function Texto({ titulo, children }: { titulo?: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl space-y-4 [&_li]:pl-1 [&_ul]:ml-5 [&_ul]:list-[square] [&_ul]:space-y-2 [&_ul]:marker:text-magenta">
      {titulo && <h3 className="text-2xl font-extrabold leading-tight md:text-3xl">{titulo}</h3>}
      {children}
    </div>
  );
}

/** `archivo` es "<slug>/<nombre>" en src/casos: SVG propios con los colores del sitio. */
export function Diagrama({
  archivo,
  nombre,
  children,
}: {
  archivo: string;
  nombre: string;
  children: ReactNode;
}) {
  const svg = fs.readFileSync(
    path.join(process.cwd(), "src/casos", `${archivo}.svg`),
    "utf8",
  );
  const [ancho, alto] = svg.match(/viewBox="([^"]+)"/)![1].split(" ").slice(2).map(Number);
  return (
    <figure>
      <div className="border-2 border-amarillo p-3 md:p-8">
        <Ampliable nombre={`diagrama, ${nombre}`} ancho={ancho} alto={alto} aviso>
          <div dangerouslySetInnerHTML={{ __html: svg }} />
        </Ampliable>
      </div>
      <Pie>{children}</Pie>
    </figure>
  );
}

function Pie({ children }: { children: ReactNode }) {
  return <figcaption className="mt-3 max-w-[70ch] text-base leading-snug">{children}</figcaption>;
}

const COLUMNAS = {
  1: "mx-auto max-w-3xl",
  2: "md:grid-cols-2",
  4: "grid-cols-2 lg:grid-cols-4",
};

/** [archivo, texto alternativo, pie] */
type Captura = [string, string, string];

/**
 * Galería con las imágenes de public/images/diseno/<slug>/caso/, por nombre de
 * archivo. "portada" es la primera imagen de la carpeta del proyecto.
 */
export async function crearGaleria(slug: string) {
  const carpeta = `diseno/${slug}`;
  const fotos = new Map<string, Photo>(
    (await getPhotos(`${carpeta}/caso`, slug)).map((foto) => [path.parse(foto.src).name, foto]),
  );
  fotos.set("portada", (await getPhotos(carpeta, slug))[0]);

  const galeria = (columnas: 1 | 2 | 4, capturas: Captura[], recortar = false) => (
    <div
      className={`grid items-start gap-x-4 gap-y-8 md:gap-x-6 ${COLUMNAS[columnas]}`}
    >
      {capturas.map(([archivo, alt, pie]) => {
        const foto = fotos.get(archivo);
        if (!foto) throw new Error(`Falta la imagen ${archivo} en ${carpeta}/caso`);
        return (
          <figure key={archivo}>
            <Ampliable
              nombre={alt}
              ancho={foto.width}
              alto={foto.height}
              grande={
                <Image
                  src={foto.src}
                  alt={alt}
                  width={foto.width}
                  height={foto.height}
                  sizes="(max-width: 48rem) 200vw, 100vw"
                  className="h-auto w-full"
                />
              }
            >
              <Image
                src={foto.src}
                alt={alt}
                width={foto.width}
                height={foto.height}
                sizes={
                  columnas === 4
                    ? "(min-width: 1024px) 17rem, 50vw"
                    : "(min-width: 768px) 35rem, 100vw"
                }
                className={`w-full ${recortar ? "aspect-[1/4] object-cover object-top" : "h-auto"}`}
              />
            </Ampliable>
            <Pie>{pie}</Pie>
          </figure>
        );
      })}
    </div>
  );

  return galeria;
}
