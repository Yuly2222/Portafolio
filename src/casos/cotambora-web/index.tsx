import { crearGaleria, Diagrama, Encabezado, Seccion, Texto } from "@/casos/partes";
import Shards from "@/components/Shards";
import type { Proyecto } from "@/data/site";

const ficha = [
  ["Proyecto", "Mejora del diseño de un sitio web"],
  ["Cliente", "Corporación Cultural Cotambora, Cota, Cundinamarca"],
  ["Periodo", "5 de septiembre a 27 de diciembre de 2026"],
  [
    "Mi trabajo",
    "Dirección del proyecto, concepto, diseño de la portada, contenido, desarrollo y publicación",
  ],
  [
    "Herramientas",
    "Next.js 16, React 19, TypeScript, Tailwind CSS, Zod, Resend, Vercel, GitHub Actions, Claude Code",
  ],
];

const etapas = [
  ["5 sep", "Plantilla y estructura", "Base en Next.js con seguridad desde el primer commit"],
  ["5 sep", "Siete agrupaciones", "Las fotos pasan a ser protagonistas"],
  ["6 sep", "Marca y fotos reales", "Paleta oficial, logo, carrusel, animaciones y WhatsApp"],
  ["9 sep", "Primera publicación", "Vercel, correo de contacto e integración continua"],
  ["4 oct", "Fotos dentro del proyecto", "Se retira el almacén externo que pausó el sitio"],
  ["9 dic", "Tres ambientes", "dev, test y producción; accesibilidad según PageSpeed"],
  ["22 dic", "Enfoque en eventos", "Servicios desplegables y una página por agrupación"],
  ["26 dic", "Confianza y normas", "Preguntas, testimonios, trayectoria, privacidad y términos"],
  ["27 dic", "Cotambora web 2.0", "Portada interactiva y analítica con permiso"],
];

/** Alto de la página principal en computador, en px. */
const altos: [string, number][] = [
  ["5 sep, plantilla", 5816],
  ["5 sep, siete agrupaciones", 11057],
  ["6 sep, con fotos y carrusel", 10344],
  ["22 dic, servicios desplegables", 5448],
  ["26 dic, con preguntas y testimonios", 7402],
  ["27 dic, versión 2.0", 7415],
];
const altoMaximo = Math.max(...altos.map(([, px]) => px));

const arquitectura = [
  [
    "Contenido en un archivo",
    "Se edita en un solo lugar y queda en el historial",
    "Cambiar un precio requiere publicar de nuevo",
  ],
  [
    "Política de seguridad con código por visita",
    "Solo se ejecutan los scripts del propio sitio",
    "La página se arma en cada visita",
  ],
  [
    "Desplegables nativos del navegador",
    "Accesibles y sin código extra",
    "Animación limitada a lo que soporta el navegador",
  ],
  [
    "Límite de envíos en memoria",
    "Sencillo y sin contratar otro servicio",
    "No se comparte entre servidores",
  ],
  [
    "Analítica solo con permiso",
    "Respeta la elección; publicidad siempre desactivada",
    "No mide a quien rechaza",
  ],
];

const mediciones = [
  ["100", "en accesibilidad, desde 89 el 9 de diciembre"],
  ["99", "en rendimiento en computador"],
  ["90 a 97", "en rendimiento en celular, según la medición"],
  ["100", "en buenas prácticas"],
];

export default async function CasoCotambora({ proyecto }: { proyecto: Proyecto }) {
  const galeria = await crearGaleria(proyecto.slug);

  return (
    <article data-mundo="diseno">
      <Encabezado
        proyecto={proyecto}
        antetitulo="Rediseño de un sitio web"
        entrada="Un proyecto para mejorar el diseño del sitio de Cotambora: de una plantilla con bloques de color a un sitio donde una empresa ve los shows, conoce los precios y cotiza su evento."
        ficha={ficha}
        altPortada="Portada del sitio de Cotambora: collage con artistas reales frente a montañas, un sol y el nombre en letras grandes"
      />

      <Seccion titulo="Antes y después">
        {galeria(2, [
          [
            "inicio-1-plantilla",
            "Primera versión del inicio, con bloques de color y sin fotos",
            "Antes: la primera versión, una plantilla sin marca ni fotos.",
          ],
          [
            "portada",
            "Portada actual, con un collage de artistas reales y un botón para cotizar",
            "Después: identidad propia, artistas reales y un botón para cotizar.",
          ],
        ])}
      </Seccion>

      <Seccion titulo="El objetivo: mejorar el diseño del sitio">
        <Texto>
          <p>
            Cotambora es una corporación cultural sin ánimo de lucro con siete agrupaciones:
            orquesta tropical, batucada, rock, carranga, teatro, danza y banda fiestera. Necesitaba
            un sitio propio, fácil de actualizar y seguro.
          </p>
          <p>
            El proyecto empezó como una página institucional. En diciembre cambió de propósito:{" "}
            <strong className="text-amarillo">
              que alguien que busca un show en vivo en Bogotá o la Sabana encuentre a Cotambora y
              pida una cotización
            </strong>
            . Ese giro explica casi todas las decisiones de la segunda mitad del trabajo.
          </p>
        </Texto>
        <Texto titulo="Preguntas que guiaron el diseño">
          <ul>
            <li>¿Qué necesita saber una empresa antes de contratar un show?</li>
            <li>¿Cómo se llega al contacto sin recorrer agrupaciones que no interesan?</li>
            <li>¿Cómo puede la corporación cambiar precios, fotos y videos sin tocar el diseño?</li>
            <li>¿Cómo mostrar que los shows son reales desde el primer segundo?</li>
          </ul>
        </Texto>
      </Seccion>

      <Seccion titulo="La solución: cotizar con menos pasos">
        <Texto>
          <p>
            Antes, quien buscaba una sola agrupación tenía que pasar por las siete, y el enlace
            “Conoce más” lo sacaba a YouTube. Ahora abre solo la que le interesa, y precio, videos y
            contacto están en la misma página.
          </p>
        </Texto>
        <Diagrama archivo="cotambora-web/recorrido" nombre="recorrido del visitante">
          El recorrido se acorta porque el visitante elige, y nunca sale del sitio para ver un
          video.
        </Diagrama>
        {galeria(2, [
          [
            "servicios-desplegables",
            "Lista de servicios cerrada con cuatro cajas: shows, sonido, luces y disfraces",
            "La lista cerrada. Las cuatro cajas llevan directo a contacto.",
          ],
          [
            "servicio-abierto",
            "Servicio de orquesta desplegado",
            "Una agrupación abierta. El desplegable funciona con teclado y sin JavaScript.",
          ],
          [
            "servicio-pagina",
            "Página de la orquesta tropical con precio",
            "Página propia con rango de precio y botón para cotizar.",
          ],
          [
            "servicio-videos",
            "Videos de la orquesta dentro de la página",
            "Los videos se ven dentro del sitio.",
          ],
        ])}
        <Texto titulo="Alto de la página principal en computador">
          <dl className="space-y-3 text-base">
            {altos.map(([version, px]) => (
              <div key={version} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
                <dt>{version}</dt>
                <dd className="font-extrabold">{px.toLocaleString("de-DE")} px</dd>
                <dd
                  aria-hidden
                  className={`col-span-2 h-4 ${px === 5448 ? "bg-magenta" : "bg-cian"}`}
                  style={{ width: `${(px / altoMaximo) * 100}%` }}
                />
              </div>
            ))}
          </dl>
          <p>
            Con los desplegables, la página pasó de 10.344 a 5.448 px:{" "}
            <strong className="text-amarillo">47 % menos recorrido</strong>. Después creció otra
            vez, pero con información que ayuda a decidir.
          </p>
        </Texto>
      </Seccion>

      <Seccion titulo="Mapa del sitio">
        <Diagrama archivo="cotambora-web/mapa" nombre="mapa del sitio">
          Agregar una agrupación es añadir un bloque de datos: su tarjeta, su página y su entrada en
          el sitemap aparecen solas.
        </Diagrama>
        <Texto>
          <p>
            Textos, precios, videos, preguntas y testimonios viven en un solo archivo. Las
            respuestas sobre precios se calculan desde los mismos datos, así que nunca se
            contradicen con la página de cada servicio.
          </p>
        </Texto>
      </Seccion>

      <Seccion titulo="Cómo creció, paso a paso" amarilla>
        <Texto>
          <p>
            El historial del proyecto tiene 25 commits de trabajo y 7 pull requests. Se agrupan en
            nueve etapas.
          </p>
        </Texto>
        <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {etapas.map(([fecha, titulo, detalle]) => (
            <li key={titulo} className="border-t-4 border-tinta pt-3">
              <p className="font-bold">{fecha}</p>
              <h3 className="text-2xl font-extrabold leading-tight">{titulo}</h3>
              <p className="mt-1 text-base leading-snug">{detalle}</p>
            </li>
          ))}
        </ol>
      </Seccion>

      <Seccion titulo="Evolución visual">
        <Texto>
          <p>
            Para este caso se recuperó cada versión desde el historial de Git, se volvió a compilar
            y se capturó completa a 1440 px de ancho. Son las páginas reales de cada etapa, no
            recreaciones. Las más largas se recortan abajo para compararlas.
          </p>
        </Texto>
        <Texto titulo="De la plantilla a la identidad" />
        {galeria(
          4,
          [
            ["v1-plantilla", "Página completa de la primera plantilla", "5 sep. Plantilla con bloques de color y tres programas de ejemplo"],
            ["v2-siete-grupos", "Página completa con siete agrupaciones", "5 sep. Siete agrupaciones, números grandes y fondos alternos"],
            ["v3-marca", "Página completa con la paleta de la marca", "6 sep. Paleta oficial aplicada; las fotos aún no se habían subido"],
            ["v4-fotos", "Página completa con fotos de las agrupaciones", "6 sep. Fotos reales y logo; falta la papayera"],
          ],
          true,
        )}
        <Texto>
          <p>
            La estructura inicial tomó como referencia visual la plantilla Linas de Hostinger. La
            paleta nació de la marca. Como los colores vivían en un solo archivo, cambiar toda la
            identidad fue editar esos valores.
          </p>
          <ul className="!ml-0 grid !list-none grid-cols-2 gap-4 !space-y-0 text-base sm:grid-cols-4">
            {[
              ["Verde Cotambora", "#176B45"],
              ["Amarillo tambor", "#F5B82E"],
              ["Negro escenario", "#171717"],
              ["Marfil sabana", "#FFF8E8"],
            ].map(([nombre, color]) => (
              <li key={color} className="!pl-0 leading-snug">
                <span
                  aria-hidden
                  className="mb-2 block h-16 border border-hueso/40"
                  style={{ background: color }}
                />
                {nombre}
                <br />
                {color}
              </li>
            ))}
          </ul>
        </Texto>
        <Texto titulo="De la vitrina a la contratación" />
        {galeria(
          4,
          [
            ["v5-carrusel", "Página completa con carrusel de afiches", "4 oct. Carrusel de afiches y todas las agrupaciones abiertas"],
            ["v6-eventos", "Página completa con servicios cerrados", "22 dic. Servicios desplegables; la página baja a la mitad"],
            ["v7-confianza", "Página completa con testimonios y preguntas", "26 dic. Trayectoria, testimonios y preguntas frecuentes"],
            ["v8-web-2", "Página completa de la versión 2.0", "27 dic. Portada interactiva en lugar del carrusel"],
          ],
          true,
        )}
        <Texto titulo="La primera pantalla tuvo cinco versiones">
          <p>
            Estas son las cuatro anteriores. La quinta es la portada interactiva, con todas las
            agrupaciones en una sola escena.
          </p>
        </Texto>
        {galeria(2, [
          ["inicio-1-plantilla", "Primera versión del inicio con bloques de color", "5 de septiembre. Plantilla sin marca."],
          ["inicio-2-marca", "Inicio con la paleta de Cotambora y sin fotos", "6 de septiembre. Colores propios; los dos espacios de foto siguen vacíos."],
          ["inicio-3-carrusel", "Inicio con carrusel de fotos", "6 de septiembre. Carrusel con fotos de las agrupaciones."],
          ["inicio-4-afiches", "Inicio con afiches de eventos", "Septiembre a diciembre. Afiches de eventos: informan, pero vencen y muestran un solo show a la vez."],
        ])}
      </Seccion>

      <Seccion titulo="La portada, por dentro">
        <Texto>
          <p>
            El carrusel no transmitía una primera impresión profesional. La respuesta fue un collage
            animado diseñado para el proyecto, con recortes de artistas en presentaciones reales,
            que luego se integró al sitio como componente.
          </p>
        </Texto>
        {galeria(2, [
          ["fotograma-1", "Fotograma con paisaje y sol", "0,6 s. Papel, sol, casas y cerros."],
          ["fotograma-2", "Fotograma con letras cayendo y primeras figuras", "1,5 s. Caen las letras y entran las primeras figuras."],
          ["fotograma-3", "Fotograma con casi todos los artistas", "2,2 s. Orquesta, teatro y rock toman su lugar."],
          ["fotograma-4", "Fotograma con el hada entrando", "3 s. Entran la danza, la banda y el hada."],
        ])}
        <Texto titulo="Decisiones que la hacen funcionar">
          <ul>
            <li>
              <strong>Profundidad.</strong> 14 figuras en capas; las de adelante se mueven más con
              el mouse.
            </li>
            <li>
              <strong>Interacción.</strong> Al tocar una figura, salta y muestra a qué agrupación
              pertenece. Al tocar el logo, la escena se repite.
            </li>
            <li>
              <strong>Celular.</strong> Tiene su propia composición, con 12 figuras y el botón de
              cotizar a todo el ancho.
            </li>
            <li>
              <strong>Peso.</strong> El diseño original pesaba 1,9 MB; en celular las fotos de la
              portada bajan unos 180 KB en total.
            </li>
            <li>
              <strong>Accesibilidad.</strong> Las figuras se recorren con teclado y el movimiento se
              apaga si la persona lo pidió en su sistema.
            </li>
            <li>
              <strong>Buscadores.</strong> El título principal es texto real debajo del collage, no
              parte del dibujo.
            </li>
          </ul>
        </Texto>
      </Seccion>

      <Seccion titulo="En el celular">
        {galeria(4, [
          ["movil-v1", "Primera versión en celular", "5 de septiembre"],
          ["movil-inicio", "Portada final en celular", "Portada actual"],
          ["movil-servicios", "Servicios en celular", "Servicios"],
          ["movil-servicio", "Página de batucada en celular", "Página de un servicio, con flecha fija para regresar"],
        ])}
      </Seccion>

      <Seccion titulo="Resolver las dudas antes de cotizar">
        <Texto>
          <p>
            Diez preguntas responden lo que frena una contratación: precio, qué incluye, duración,
            anticipación, pago, transporte y factura. También llevan datos estructurados para que
            buscadores y asistentes de IA puedan leerlas.
          </p>
        </Texto>
        {galeria(2, [
          ["preguntas-frecuentes", "Sección de preguntas frecuentes", "Preguntas frecuentes, con la de precios abierta."],
          ["nosotros", "Sección Nosotros con cifras y reconocimientos", "Cifras y un desplegable con reconocimientos y trayectoria."],
          ["contacto-bloqueado", "Formulario con botón gris", "Sin autorización de datos, el botón está en gris."],
          ["contacto-activo", "Formulario con botón amarillo", "Al marcar la casilla, se activa."],
        ])}
        <Texto titulo="El camino de un mensaje" />
        <Diagrama archivo="cotambora-web/mensaje" nombre="camino de un mensaje">
          Cada mensaje pasa cuatro controles antes de enviarse, y cada fallo se le explica a la
          persona, salvo a los bots.
        </Diagrama>
      </Seccion>

      <Seccion titulo="Arquitectura">
        <Diagrama archivo="cotambora-web/arquitectura" nombre="arquitectura">
          Un solo proyecto en Vercel. No hay base de datos: el contenido es código y el único dato
          que entra es el formulario.
        </Diagrama>
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {arquitectura.map(([decision, motivo, limite]) => (
            <li key={decision} className="border-t-4 border-amarillo pt-3 text-base leading-snug">
              <h3 className="text-xl font-extrabold leading-tight">{decision}</h3>
              <p className="mt-2">{motivo}.</p>
              <p className="mt-2">
                <strong className="text-amarillo">Límite conocido:</strong> {limite}.
              </p>
            </li>
          ))}
        </ul>
        {galeria(1, [
          ["cookies", "Aviso de cookies con dos botones iguales", "Aceptar y Rechazar tienen el mismo peso visual. Google Analytics no se descarga hasta aceptar."],
        ])}
      </Seccion>

      <Seccion titulo="Tres problemas reales y cómo se resolvieron">
        <Texto titulo="La página publicada salía vacía">
          <p>
            En la primera publicación se veían los fondos, pero no el contenido. La política de
            seguridad generaba un código distinto en cada visita y el HTML se había fijado al
            compilar. El navegador bloqueaba los scripts, y los textos que dependían de una
            animación nunca aparecían.
          </p>
        </Texto>
        {galeria(2, [
          ["incidente-pagina-vacia", "Página con encabezado verde y el resto vacío", "La versión del 6 de septiembre, recompilada para este caso: el error se reproduce."],
          ["inicio-4-afiches", "Página con el contenido visible", "Con la corrección, el contenido vuelve."],
        ])}
        <Diagrama archivo="cotambora-web/pagina-vacia" nombre="problema de la página vacía">
          La corrección fue una línea: obligar a que la página se arme en la misma visita que genera
          el código.
        </Diagrama>
        <Texto titulo="Las fotos pausaron el sitio">
          <p>
            Para cambiar fotos sin publicar de nuevo, se guardaron en un almacén externo que se
            consultaba en cada visita. Eso agotó la cuota gratuita y pausó el proyecto. Se cambió
            comodidad por estabilidad: hoy las fotos son archivos del proyecto.
          </p>
        </Texto>
        <Diagrama archivo="cotambora-web/fotos" nombre="problema de las fotos">
          Una solución más simple eliminó una dependencia y un archivo completo de código.
        </Diagrama>
        <Texto titulo="El formulario decía “enviado” y no llegaba nada">
          <p>
            El diagnóstico apuntó a que faltaban las claves de correo en producción: el servidor lo
            anotaba en su registro, pero le confirmaba el envío a la persona. Ahora, si falta la
            configuración, responde con un error y sugiere escribir por WhatsApp o correo.{" "}
            <strong className="text-amarillo">Nunca se confirma un mensaje que no salió</strong>.
          </p>
        </Texto>
      </Seccion>

      <Seccion titulo="Publicar sin miedo">
        <Texto>
          <p>
            Al principio cada cambio iba directo a producción. Antes de iniciar una campaña de
            mercadeo se separaron tres ambientes.
          </p>
        </Texto>
        <Diagrama archivo="cotambora-web/publicacion" nombre="publicación en tres ambientes">
          Los cambios se revisan en test antes de llegar al público. La prueba de humo abre las
          páginas de servicio, revisa la seguridad y confirma que el formulario rechaza datos
          inválidos.
        </Diagrama>
        <Texto>
          <p>
            También se probó un despliegue gradual (canary). Se retiró el mismo día: en el plan
            gratuito aportaba poco frente a la revisión en test y la reversión inmediata de Vercel.
            Dev y test están bloqueados para los buscadores, y no envían correos reales.
          </p>
        </Texto>
      </Seccion>

      <Seccion titulo="Resultado" amarilla>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {mediciones.map(([valor, detalle]) => (
            <div key={detalle} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-base leading-snug">{detalle}</dt>
              <dd className="estrecha whitespace-nowrap text-6xl md:text-7xl">{valor}</dd>
            </div>
          ))}
        </dl>
        <Texto>
          <p>
            Mediciones hechas con Lighthouse 13.9.1 sobre el sitio publicado el 28 de diciembre de
            2026: cuatro en celular y dos válidas en computador. El 9 de diciembre, antes de la
            portada interactiva y la analítica, PageSpeed daba 100 en rendimiento. SEO pasó de 100 a
            92 por un solo punto: el enlace “Más información” del aviso de cookies es poco
            descriptivo.
          </p>
        </Texto>
        <Texto titulo="Lo que falta por saber">
          <ul>
            <li>
              Google Analytics se activó el 27 de diciembre, así que todavía no hay datos de visitas
              ni de cotizaciones.
            </li>
            <li>
              No se ha medido con clientes si la portada nueva genera más contactos que el carrusel.
            </li>
            <li>
              El límite de envíos deberá pasar a un almacén compartido si el tráfico crece.
            </li>
          </ul>
        </Texto>
        <Texto titulo="Lo que aprendí">
          <ul>
            <li>
              El objetivo cambia el diseño más que la estética: al pasar de “quiénes somos” a
              “cotiza tu evento”, cambiaron el orden, los textos y las páginas.
            </li>
            <li>
              Un sitio que funciona en mi computador todavía no está publicado: los tres problemas
              aparecieron en producción.
            </li>
            <li>
              Quitar también es avanzar. El carrusel, el almacén externo y el canary salieron, y el
              sitio quedó mejor.
            </li>
          </ul>
        </Texto>
        <Texto titulo="Sobre el uso de IA">
          <p>
            En el código y en el prototipo de la portada trabajé con Claude como asistente. Las
            decisiones de propósito, contenido, identidad y prioridades, la selección de fotos y el
            concepto de la portada fueron mías, igual que la revisión de cada etapa.
          </p>
        </Texto>
      </Seccion>
      <Shards de="var(--amarillo)" a="var(--tinta)" />
    </article>
  );
}
