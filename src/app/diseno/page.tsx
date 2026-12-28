import type { Metadata } from "next";
import DevHint from "@/components/DevHint";
import PageTitle from "@/components/PageTitle";
import PhotoGrid from "@/components/PhotoGrid";
import Shards from "@/components/Shards";
import { disciplinas, proyectos } from "@/data/site";
import { getPhotos } from "@/lib/photos";

const disciplina = disciplinas[0];

export const metadata: Metadata = {
  title: disciplina.label,
  description: disciplina.intro,
};

export default async function Diseno() {
  const conImagenes = await Promise.all(
    proyectos.map(async (proyecto) => ({
      ...proyecto,
      imagenes: await getPhotos(`diseno/${proyecto.slug}`, proyecto.titulo),
    })),
  );

  return (
    <div data-mundo={disciplina.slug}>
      <PageTitle disciplina={disciplina} />
      <div className="flow-root bg-amarillo text-tinta">
        {conImagenes.map((p) => (
          <article key={p.slug} className="border-t-4 border-tinta pb-16 pt-6 md:pb-24">
            <div className="px-4 md:px-8">
              <p className="flex justify-between gap-6 font-bold md:text-lg">
                <span>{p.rol}</span>
                <span>{p.year}</span>
              </p>
              <h2 className="estrecha mt-6 text-[15vw] md:text-[9vw]">{p.titulo}</h2>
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
            </div>
            {p.imagenes.length > 0 ? (
              <PhotoGrid photos={p.imagenes} />
            ) : (
              <DevHint>Agrega imágenes en public/images/diseno/{p.slug}/</DevHint>
            )}
          </article>
        ))}
        <DevHint>
          Agrega más proyectos en src/data/site.ts, en la lista “proyectos”.
        </DevHint>
      </div>
      <Shards de="var(--amarillo)" a="var(--tinta)" />
    </div>
  );
}
