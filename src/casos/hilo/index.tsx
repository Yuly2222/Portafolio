import { crearGaleria, Diagrama, Encabezado, Seccion, Texto } from "@/casos/partes";
import Shards from "@/components/Shards";
import type { Proyecto } from "@/data/site";

const ficha = [
  ["Contexto", "Proyecto final de Interacción Persona-Computador, Universidad de La Sabana"],
  ["Periodo", "Octubre y noviembre de 2026"],
  [
    "Equipo",
    "Carmen Celeste Durán Báez, Juan David Borda Munévar, David Andrés Casas Vargas y Yuly Dayana Rodríguez Salcedo",
  ],
  ["Método", "Diseño centrado en las personas (HCD)"],
  ["Herramientas", "Figma, Figma AI, Processing, reacTIVision, TUIO y Claude"],
];

/** Encuesta a 49 personas que compran ropa por internet, en %. */
const encuesta: [string, number][] = [
  ["Entró a la app sin intención de comprar y terminó comprando", 69],
  ["Ha jugado ruletas o retos dentro de la app", 67],
  ["Ha comprado por mensajes de escasez", 65],
  ["Quisiera recibir menos notificaciones", 61],
  ["Quiere ver el impacto ambiental de lo que compra", 49],
  ["Recibió una prenda distinta o solo en parte como esperaba", 41],
];

/** Fases del Human-Centered Design Toolkit de IDEO: [fase, nombre original, resumen, pasos]. */
const etapas: [string, string, string, string[]][] = [
  [
    "Escuchar",
    "Hear",
    "Entender por qué se compra ropa que no se necesita.",
    [
      "Encuesta en línea con 63 respuestas, 49 de personas que compran por internet.",
      "Dos observaciones en las que cada persona pensaba en voz alta mientras usaba la app.",
      "Nueve brechas entre lo que las personas esperan y lo que reciben.",
      "Cinco tipos de usuario, sus necesidades y seis hallazgos.",
    ],
  ],
  [
    "Crear",
    "Create",
    "Pasar de los hallazgos a una sola propuesta.",
    [
      "Una pregunta de diseño para enfocar las ideas.",
      "Crazy Eight: 32 ideas, ocho por persona en ocho minutos.",
      "Dos matrices de Pugh con doce criterios tomados de las necesidades de los usuarios.",
      "Prototipo de baja fidelidad: seis pantallas dibujadas a mano.",
    ],
  ],
  [
    "Entregar",
    "Deliver",
    "Mejorar la propuesta y hacerla funcionar.",
    [
      "Presentación del boceto al docente, cuya retroalimentación guio los cambios.",
      "Nueve pantallas en Figma con un sistema de diseño propio.",
      "Flujo, animaciones y sonidos programados en Processing.",
      "Interacción con etiquetas físicas frente a la cámara, con reacTIVision.",
    ],
  ],
];

const equipo = [
  [
    "Carmen Celeste Durán Báez",
    "Coordinó el proyecto y el diseño de la aplicación. Diseñó la encuesta y las observaciones, tuvo un aporte principal en los prototipos de baja y alta fidelidad, revisó las matrices de Pugh, aportó de forma crítica al idear y elegir, y redactó secciones de los entregables.",
  ],
  [
    "Juan David Borda Munévar",
    "Aportó de forma crítica al idear y elegir, colaboró en la redacción del concepto, revisó con David la viabilidad de las ideas y dio retroalimentación sobre los prototipos.",
  ],
  [
    "David Andrés Casas Vargas",
    "Aportó de forma crítica al idear y elegir, revisó con Juan David que las ideas pudieran convertirse en un prototipo funcional, dio retroalimentación sobre los prototipos y participó en la redacción de los entregables.",
  ],
  [
    "Yuly Dayana Rodríguez Salcedo",
    "Organizó y siguió los tiempos del proyecto. Tuvo un aporte principal en las matrices de Pugh y en la presentación final, apoyó la construcción de la propuesta y de los prototipos, y redactó secciones de los entregables.",
  ],
];

const respuestas = [
  [
    "La compra impulsiva nace del recorrido de la app",
    "Una tienda tranquila, sin ruletas, contadores ni monto mínimo, y una pausa antes de pagar",
  ],
  [
    "Los juegos captan la atención, pero desgastan la confianza",
    "Premios con reglas claras que nunca dependen de comprar, y reseñas completas, también las malas",
  ],
  [
    "El exceso de notificaciones genera indiferencia",
    "Ninguna notificación para que la persona vuelva",
  ],
  [
    "La distancia entre la foto y la prenda termina en ropa sin usar",
    "Medidas reales, material, durabilidad y disponibilidad en cada prenda",
  ],
  [
    "Las personas se culpan por un problema que es de diseño",
    "Una meta personal que muestra qué más se podría hacer con ese dinero",
  ],
  [
    "El impacto ambiental importa en lo abstracto, pero no al decidir",
    "El agua de una camiseta, contada en años de lo que una persona toma",
  ],
];

export default async function CasoHilo({ proyecto }: { proyecto: Proyecto }) {
  const galeria = await crearGaleria(proyecto.slug);

  return (
    <article data-mundo="diseno">
      <Encabezado
        proyecto={proyecto}
        antetitulo="Diseño de interacción sostenible"
        entrada="Una tienda de ropa que hace lo contrario de Temu o Shein: antes de pagar, te invita a mirar tu clóset."
        ficha={ficha}
        altPortada="Cinco pantallas de HILO: tienda, detalle de una camiseta, maniquí con un outfit, mi impacto y mi clóset"
      />

      <Seccion titulo="El método: diseño centrado en las personas">
        <Texto>
          <p>
            Seguimos el método HCD (<i lang="en">Human-Centered Design</i>) con las tres fases del
            kit de IDEO. Las necesidades de quienes compran fueron la medida de cada decisión.
          </p>
        </Texto>
        <ol className="grid gap-x-6 gap-y-10 lg:grid-cols-3">
          {etapas.map(([fase, original, resumen, pasos], i) => (
            <li key={fase} className="border-t-4 border-amarillo pt-3">
              <h3 className="text-2xl font-extrabold leading-tight">
                {i + 1}. {fase} <span lang="en" className="text-amarillo">({original})</span>
              </h3>
              <p className="mt-2 font-bold leading-snug">{resumen}</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-snug marker:text-magenta">
                {pasos.map((paso) => (
                  <li key={paso}>{paso}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Seccion>

      <Seccion titulo="Escuchar: el problema">
        <Texto>
          <p>
            Las aplicaciones de moda rápida usan ruletas, mensajes de «quedan pocas», ofertas con
            reloj y notificaciones para crear una urgencia que no existe. El resultado es ropa que
            se usa poco, se desecha pronto y cuesta mucho al ambiente.
          </p>
          <p>
            Le preguntamos a 63 personas. Estas son las respuestas de las 49 que compran ropa por
            internet:
          </p>
        </Texto>
        <Texto>
          <dl className="space-y-4 text-base">
            {encuesta.map(([respuesta, porcentaje], i) => (
              <div key={respuesta} className="grid grid-cols-[1fr_auto] items-end gap-x-4 gap-y-1">
                <dt className="leading-snug">{respuesta}</dt>
                <dd className="text-2xl font-extrabold leading-none">{porcentaje} %</dd>
                <dd
                  aria-hidden
                  className={`col-span-2 h-4 ${i === 0 ? "bg-magenta" : "bg-cian"}`}
                  style={{ width: `${porcentaje}%` }}
                />
              </div>
            ))}
          </dl>
        </Texto>
        <Texto titulo="La pregunta de diseño">
          <p className="text-2xl font-extrabold leading-snug text-amarillo md:text-4xl">
            ¿Cómo podríamos hacer que el impacto ambiental de una prenda se sienta concreto y
            personal en el momento de decidir si comprarla?
          </p>
        </Texto>
      </Seccion>

      <Seccion titulo="Crear: de 32 ideas a una sola app">
        {galeria(1, [
          [
            "crazy-eight",
            "Notas adhesivas con las ideas del equipo y la pregunta de diseño en un computador",
            "Crazy Eight. Descartamos los rankings y todo lo que premiaba comprar, como puntos o descuentos por compra.",
          ],
        ])}
        <Texto>
          <p>
            La primera matriz comparó seis caminos contra Temu, entre ellos puntos de donación,
            talleres de reparación, ferias de trueque y una extensión de navegador. Ganó la app de
            compra consciente, porque actúa justo donde ocurre el problema.
          </p>
          <p>
            La segunda tomó esa app como referencia y le sumó lo mejor de las otras ideas: clóset
            virtual, donaciones, arreglos y premios honestos. Su costo era la carga de tantas
            funciones, así que la compra quedó como recorrido principal y lo demás, en pestañas
            opcionales.
          </p>
        </Texto>
      </Seccion>

      <Seccion titulo="Cada hallazgo tiene una respuesta">
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {respuestas.map(([hallazgo, respuesta]) => (
            <li key={hallazgo} className="border-t-4 border-amarillo pt-3 text-base leading-snug">
              <h3 className="text-xl font-extrabold leading-tight">{hallazgo}</h3>
              <p className="mt-2">
                <strong className="text-amarillo">En HILO:</strong> {respuesta}.
              </p>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion titulo="Entregar: del boceto a la pantalla">
        <Texto>
          <p>
            Con la retroalimentación del docente nos enfocamos en el recorrido de compra. El boceto
            preguntaba «¿La necesitas?» con tres opciones para marcar. En el prototipo
            final esa pregunta se volvió una acción: mirar tu clóset y probar la prenda con lo que
            ya tienes.
          </p>
        </Texto>
        {galeria(1, [
          [
            "wireframe",
            "Seis pantallas dibujadas a mano con notas en rojo: tienda, detalle, pausa, mi clóset, segunda vida y mi impacto",
            "Prototipo de baja fidelidad, dibujado a mano en tableta por Carmen Celeste Durán Báez.",
          ],
        ])}
      </Seccion>

      <Seccion titulo="El recorrido de compra">
        <Diagrama archivo="hilo/flujo" nombre="recorrido de compra consciente">
          Pagar y Guardar se ven iguales a propósito: la app no empuja ninguna de las dos.
        </Diagrama>
        {galeria(4, [
          ["tienda", "Tienda con cuatro prendas y su nivel de impacto", "Tienda. Poco color y nada que apure."],
          ["detalle", "Detalle de una camiseta con medidas, reseñas y agua usada", "Detalle. El agua de la prenda se vuelve algo que conoces."],
          ["bolsa", "Bolsa con una camiseta y el total", "Bolsa. Sin monto mínimo para comprar."],
          ["pausa", "Pausa con las camisetas parecidas que la persona ya tiene", "Pausa. La camiseta nueva llega junto a las dos que ya tienes."],
        ])}
      </Seccion>

      <Seccion titulo="La pausa: viste al maniquí con tu ropa">
        <Texto>
          <p>
            Es el momento central de HILO. Le muestras a la cámara la etiqueta de algo que ya
            tienes, y un maniquí se viste por capas con la prenda nueva. Así ves con qué la usarías
            antes de pagarla.
          </p>
        </Texto>
        {galeria(4, [
          ["maniqui-jean", "Maniquí con la camiseta nueva y un jean", "Con tu jean: para clase."],
          ["maniqui-blazer", "Maniquí con camiseta, jean y blazer", "Sumas tu blazer: para una entrevista."],
          ["maniqui-falda", "Maniquí con camiseta, falda de lino y cárdigan", "Falda y cárdigan: para la tarde."],
          ["maniqui-comparar", "El mismo outfit con la camiseta de 2024 y la pregunta ¿Notas la diferencia?", "El mismo outfit con tu camiseta de 2024. ¿Notas la diferencia?"],
        ])}
        <Texto titulo="Cómo funciona el prototipo">
          <p>
            Pegamos fichas de reacTIVision en etiquetas de cartón, como las de la ropa. Hacen el
            papel del código que, en nuestra idea para 2030, traería cada prenda.
          </p>
        </Texto>
        <Diagrama archivo="hilo/sistema" nombre="cómo funciona el prototipo">
          Las pantallas se diseñaron en Figma. Processing las une y les pone movimiento y sonido.
        </Diagrama>
      </Seccion>

      <Seccion titulo="Después de decidir">
        <Texto>
          <p>
            Comprar no es el final ni lo único que cuenta. Si guardas la prenda, tu planta gana una
            hoja. Si la compras, empieza el reto de usarla 30 veces.
          </p>
        </Texto>
        {galeria(4, [
          ["guardo", "Pantalla Guardada para pensarlo, con una planta que gana una hoja", "Guardar. Sin fecha límite ni recordatorios."],
          ["closet", "Mi clóset con el outfit de hoy y las prendas sin usar", "Mi clóset. Cuenta las puestas y rescata lo que no usas."],
          ["segunda-vida", "Segunda vida con un mapa de puntos de donación y talleres", "Segunda vida. Donar o arreglar cerca de ti."],
          ["impacto", "Mi impacto con la planta, la meta personal y los puntos", "Mi impacto. Comprar da cero puntos."],
        ])}
      </Seccion>

      <Seccion titulo="El equipo">
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
          {equipo.map(([nombre, aporte]) => (
            <li key={nombre} className="border-t-4 border-amarillo pt-3 text-base leading-snug">
              <h3 className="text-xl font-extrabold leading-tight">{nombre}</h3>
              <p className="mt-2">{aporte}</p>
            </li>
          ))}
        </ul>
        <Texto titulo="Uso de inteligencia artificial">
          <p>
            Claude apoyó la revisión de los textos, el código de Processing y la organización de
            las capas en Figma. Las fotos de las prendas se generaron con Figma AI. La
            investigación y las decisiones de diseño fueron del equipo.
          </p>
        </Texto>
      </Seccion>

      <Seccion titulo="Lo que falta por comprobar" amarilla>
        <Texto>
          <ul>
            <li>
              Si el recorrido se entiende sin explicaciones y si tantas funciones no cansan a quien
              la usa.
            </li>
            <li>
              Que la planta y los premios no terminen siendo otro truco para enganchar. Por eso no
              hay notificaciones ni puntos por comprar.
            </li>
            <li>
              Los precios, el dato del agua y las cifras de la cuenta son ilustrativos, y las
              observaciones fueron solo dos.
            </li>
          </ul>
        </Texto>
        <Texto titulo="La medida del éxito">
          <p>
            HILO sigue la idea de <i lang="en">undesign</i>: quitar lo que crea necesidades falsas.
            Si funciona, cada vez hará menos falta.
          </p>
        </Texto>
      </Seccion>
      <Shards de="var(--amarillo)" a="var(--tinta)" />
    </article>
  );
}
