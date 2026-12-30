import Foto from "@/components/Foto";
import Dibujo from "@/components/Dibujo";
import EnPantalla from "@/components/EnPantalla";
import HeroShards from "@/components/HeroShards";
import Shards from "@/components/Shards";
import Tarjeta from "@/components/Tarjeta";
import TimelineSection from "@/components/TimelineSection";
import { categories, cifras, disciplinas, obras, proyectos, siteConfig } from "@/data/site";
import { getPhotos } from "@/lib/photos";

export default async function Home() {
  const [retrato] = await getPhotos("hero", siteConfig.name);

  const fotos = (
    await Promise.all(categories.map(({ slug, label }) => getPhotos(slug, label)))
  ).flat().length;
  const contar = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;
  const totales = {
    diseno: contar(proyectos.length, "proyecto", "proyectos"),
    fotografia: contar(fotos, "foto", "fotos"),
    ilustracion: contar(obras.length, "reconocimiento", "reconocimientos"),
  };

  return (
    <>
      <EnPantalla />
      <section className="portada relative flex min-h-[88svh] flex-col justify-end overflow-hidden px-[3vw] pb-16 pt-24 md:min-h-svh md:pb-20">
        <div aria-hidden className="portada-video">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="motion-reduce:hidden"
          >
            <source src="/video/ilustracion-movil.mp4" media="(max-width: 48rem)" />
            <source src="/video/ilustracion.mp4" />
          </video>
        </div>
        <HeroShards />
        <h1 aria-label={siteConfig.name} className="nombre estrecha relative w-fit">
          <span className="block md:inline">Yuly</span>{" "}
          <span className="block md:inline">Dayana</span>
        </h1>
        <div className="relative mt-1 flex h-12 items-stretch self-end md:mt-2 md:h-20">
          <span aria-hidden className="rayas w-[34vw] md:w-[30vw]" />
          <p className="etiqueta flex items-center px-4 text-lg md:px-8 md:text-4xl">
            Diseñadora HCI
          </p>
        </div>
        <p className="relative mt-4 self-end text-xl font-bold md:text-3xl">
          Experiencias digitales
        </p>
      </section>

      <Shards de="var(--tinta)" a="var(--amarillo)" acento="var(--cian)" />
      <section className="grid items-center gap-10 bg-amarillo px-4 py-12 text-tinta md:grid-cols-2 md:gap-16 md:px-8 md:py-20">
        {retrato && (
          <div className="relative aspect-[4/5] max-h-[80svh] w-full overflow-hidden">
            <Foto
              src={retrato.src}
              alt={`Retrato de ${siteConfig.name}`}
              fill
              sizes="100vw"
              className="object-cover object-[78%_50%]"
            />
          </div>
        )}
        <div>
          <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
            Hola, soy {siteConfig.name}
          </h2>
          <p className="mt-6 max-w-[52ch] text-lg font-medium leading-relaxed md:text-xl">
            {siteConfig.bio}
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 md:mt-10 xl:grid-cols-4">
            {cifras.map(({ numero, texto }) => (
              <div key={texto} className="flex flex-col-reverse justify-end border-t-4 border-tinta pt-3">
                <dt className="mt-1 font-bold leading-tight md:text-lg">{texto}</dt>
                <dd className="estrecha text-7xl md:text-8xl">{numero}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Shards de="var(--amarillo)" a="var(--tinta)" />

      <section className="reticula pb-10 pt-12 md:pb-16 md:pt-20">
        <h2 className="ancha px-4 pb-6 whitespace-nowrap text-[7.3vw] md:px-8 md:pb-10 lg:text-7xl">Lo que hago</h2>
        <div className="grid gap-5 px-4 md:px-8 md:max-lg:snap-x md:max-lg:scroll-px-8 md:max-lg:auto-cols-[21rem] md:max-lg:grid-flow-col md:max-lg:overflow-x-auto md:max-lg:pb-4 lg:grid-cols-3">
          {disciplinas.map(({ slug, label, descripcion }) => (
            <Tarjeta
              key={slug}
              href={`/${slug}`}
              mundo={slug}
              titulo={label}
              descripcion={descripcion}
              pie={totales[slug]}
              rompe
            >
              <Dibujo slug={slug} />
            </Tarjeta>
          ))}
        </div>
      </section>

      <TimelineSection />
    </>
  );
}
