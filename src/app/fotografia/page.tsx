import type { Metadata } from "next";
import Carrusel from "@/components/Carrusel";
import PageTitle from "@/components/PageTitle";
import SeriesNav from "@/components/SeriesNav";
import Shards from "@/components/Shards";
import Vecinos from "@/components/Vecinos";
import { categories, disciplinas } from "@/data/site";
import { getPhotos } from "@/lib/photos";

const disciplina = disciplinas[1];

export const metadata: Metadata = {
  title: disciplina.label,
  description: disciplina.intro,
};

export default async function Fotografia() {
  const series = (
    await Promise.all(
      categories.map(async (category) => ({
        ...category,
        photos: await getPhotos(category.slug, category.label),
      })),
    )
  ).filter(({ photos }) => photos.length > 0);

  return (
    <div data-mundo={disciplina.slug}>
      <PageTitle disciplina={disciplina} />
      <SeriesNav
        series={series.map(({ slug, label, photos }) => ({ slug, label, total: photos.length }))}
      />
      <Shards de="var(--magenta)" a="var(--tinta)" acento="var(--amarillo)" />

      {series.map(({ slug, label, photos }, i) => (
        <section key={slug} id={slug} className="scroll-mt-28 py-10 md:py-16">
          <h2 className="ancha px-4 pb-6 text-[10vw] text-magenta md:px-8 md:pb-10 md:text-7xl">
            {label}
          </h2>
          <Carrusel photos={photos} titulo={label} sentido={i % 2 ? "izquierda" : "derecha"} />
        </section>
      ))}
      <Vecinos slug={disciplina.slug} grande />
    </div>
  );
}
