import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CasoCotambora from "@/casos/cotambora-web";
import CasoHilo from "@/casos/hilo";
import DevHint from "@/components/DevHint";
import PhotoGrid from "@/components/PhotoGrid";
import Shards from "@/components/Shards";
import TransitionLink from "@/components/TransitionLink";
import { proyectos } from "@/data/site";
import { getPhotos } from "@/lib/photos";

/** Proyectos con caso de estudio propio; los demás usan la ficha corta. */
const casos: Record<string, typeof CasoCotambora> = {
  "cotambora-web": CasoCotambora,
  hilo: CasoHilo,
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return proyectos.map(({ slug }) => ({ slug }));
}

async function buscar({ params }: Props) {
  const { slug } = await params;
  return proyectos.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { titulo, resumen } = await buscar(props);
  return { title: titulo, description: resumen };
}

export default async function PaginaProyecto(props: Props) {
  const p = await buscar(props);
  const Caso = casos[p.slug];
  if (Caso) return <Caso proyecto={p} />;

  const imagenes = await getPhotos(`diseno/${p.slug}`, p.titulo);

  return (
    <div data-mundo="diseno">
      <article className="bg-amarillo pb-16 pt-28 text-tinta md:pb-24">
        <div className="px-4 md:px-8">
          <TransitionLink
            href="/diseno"
            className="mb-8 inline-flex min-h-11 items-center gap-2 text-lg font-extrabold underline decoration-2 underline-offset-4"
          >
            <ArrowLeft aria-hidden size={22} strokeWidth={2.5} />
            Todos los proyectos
          </TransitionLink>
          <p className="flex justify-between gap-6 font-bold md:text-lg">
            <span>{p.rol}</span>
            <span>{p.year}</span>
          </p>
          <h1 className="estrecha mt-6 text-[15vw] md:text-[9vw]">{p.titulo}</h1>
          <p className="mt-6 max-w-[36ch] text-xl font-semibold leading-snug md:text-3xl">
            {p.resumen}
          </p>
          <dl className="my-10 grid gap-8 text-lg leading-relaxed md:grid-cols-2 md:gap-16">
            {p.problema && (
              <div>
                <dt className="font-extrabold">El problema</dt>
                <dd className="max-w-[52ch]">{p.problema}</dd>
              </div>
            )}
            {p.decisiones && (
              <div>
                <dt className="font-extrabold">Lo que decidí</dt>
                <dd>
                  <ul className="ml-5 max-w-[52ch] list-[square] space-y-2 marker:text-magenta">
                    {p.decisiones.map((decision) => (
                      <li key={decision}>{decision}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
            {p.resultado && (
              <div>
                <dt className="font-extrabold">Qué cambió</dt>
                <dd className="max-w-[52ch]">{p.resultado}</dd>
              </div>
            )}
          </dl>
          {p.enlaces && (
            <p className="mb-10 flex flex-wrap gap-x-8 gap-y-3 text-lg font-extrabold">
              {p.enlaces.map(({ texto, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-2 underline-offset-4"
                >
                  {texto}
                  <span className="sr-only"> de {p.titulo} (se abre en otra pestaña)</span>
                </a>
              ))}
            </p>
          )}
        </div>
        {imagenes.length > 0 ? (
          <PhotoGrid photos={imagenes} />
        ) : (
          <DevHint>Agrega imágenes en public/images/diseno/{p.slug}/</DevHint>
        )}
      </article>
      <Shards de="var(--amarillo)" a="var(--tinta)" />
    </div>
  );
}
