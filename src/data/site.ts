/**
 * Contenido del sitio. Edita los textos aquí; las fotos se agregan
 * directamente en las carpetas de /public/images (ver README.md).
 */

export const siteConfig = {
  name: "Yuly Dayana Rodríguez Salcedo",
  role: "Diseñadora HCI,  Experiencias digitales",
  bio: "Soy apasionada por el diseño en la industria del entretenimiento, una pasión que me ha llevado a explorar la gestión cultural, la fotografía y las artes plásticas. Estas tres disciplinas complementan mi perfil como diseñadora de interacciones entre personas y computadores, permitiéndome crear experiencias digitales que fusionan arte, tecnología y creatividad para conectar con las personas.",
  availability:
    "Disponible para proyectos y colaboraciones en diseño de interacción, experiencias digitales, fotografía, diseño editorial e ilustración, con especial interés en la industria del entretenimiento.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "yuly.rodriguez@corporacioncotambora.onmicrosoft.com",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/22yuly_22",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

/** Las tres áreas del portafolio, cada una con su página y su color. */
export const disciplinas = [
  {
    slug: "diseno",
    label: "Diseño",
    descripcion: "Interacción persona–computador",
    intro:
      "Mi trabajo de diseño gira alrededor de la interacción persona–computador: qué necesita alguien, qué espera que pase y qué hace cuando algo falla.",
  },
  {
    slug: "fotografia",
    label: "Fotografía",
    descripcion: "Retratos, festivales y calle",
    intro:
      "Escenarios, gente y calle. Trabajo con la luz que hay, aunque sea un solo reflector rojo.",
  },
  {
    slug: "ilustracion",
    label: "Reconocimientos",
    descripcion: "Ilustración, artes plásticas y muralismo",
    intro: "Premios, menciones y participaciones por lo que hago a mano, del papel al muro.",
  },
] as const;

export type Disciplina = (typeof disciplinas)[number];

export type Proyecto = {
  /** También es el nombre de la carpeta de imágenes: public/images/diseno/<slug>/ */
  slug: string;
  titulo: string;
  year: number;
  rol: string;
  resumen: string;
  problema?: string;
  decisiones?: string[];
  resultado?: string;
  enlaces?: { texto: string; href: string }[];
};

/**
 * Proyectos de diseño, en el orden en que aparecen. Para agregar uno,
 * copia un objeto y crea su carpeta de imágenes. Los campos con "?" son
 * opcionales: si faltan, no se muestran.
 */
export const proyectos: Proyecto[] = [
  {
    // El caso completo está en src/casos/cotambora-web/index.tsx
    slug: "cotambora-web",
    titulo: "Cotambora web",
    year: 2026,
    rol: "Mejora del diseño de un sitio web",
    resumen:
      "Rediseño del sitio web de Cotambora para que una empresa vea los shows, conozca los precios y cotice su evento.",
    enlaces: [
      { texto: "Visitar el sitio", href: "https://www.corporacioncotambora.org" },
    ],
  },
  {
    // El caso completo está en src/casos/hilo/index.tsx
    slug: "hilo",
    titulo: "HILO",
    year: 2026,
    rol: "App de compra consciente de ropa",
    resumen:
      "Prototipo de una tienda de ropa que, antes de pagar, te invita a mirar tu clóset. Diseño de interacción sostenible.",
  },
];

export type Obra = {
  titulo: string;
  year: number;
  detalle: string;
  /** Archivo en public/images/ilustracion/. Sin él, la tarjeta lleva un dibujo. */
  imagen?: string;
  /** Descripción de la imagen para quien no la ve. */
  alt?: string;
  /** Parte de la imagen que se ve en la tarjeta (object-position, en %). */
  foco?: string;
  /** Muestra la imagen completa en la tarjeta, sin recortarla (diplomas). */
  entera?: boolean;
};

/** Reconocimientos de ilustración y artes plásticas, por año. La página muestra primero los más recientes. */
export const obras: Obra[] = [
  {
    titulo: "Cota se cuenta en copla",
    year: 2020,
    detalle: "Portada del libro. Primer puesto de la convocatoria.",
    imagen: "cota-se-cuenta-en-copla.webp",
    alt: "Portada del libro: una mujer con sombrero rojo escribe frente a un campo verde donde unos niños elevan una cometa",
    foco: "50% 12%",
  },
  {
    titulo: "Cota: diversidad, cultura y hortalizas",
    year: 2020,
    detalle: "Ilustración digital. Mención en el mismo libro.",
    imagen: "cota-diversidad-cultura-y-hortalizas.webp",
    alt: "Libro abierto con la ilustración de una persona sentada junto a una figura dorada, con tenis azules y pulseras",
    foco: "75% 50%",
  },
  {
    titulo: "Cuerpos y palabras",
    year: 2021,
    detalle: "Antología poética. Mención de honor de la Biblioteca de Cota.",
    imagen: "mencion-cuerpos-y-palabras.webp",
    entera: true,
    alt: "Mención de honor de la Biblioteca Pública Municipal de Cota a Yuly Dayana Rodríguez Salcedo",
  },
  {
    titulo: "Esencia poética del cotense",
    year: 2021,
    detalle: "Ilustración digital. Primera mención en el libro Antología poética.",
    imagen: "esencia-poetica-del-cotense.webp",
    alt: "Página 55 del libro: una mujer de espaldas con vestido rojo frente a un fondo hecho con las letras de Cota. Título: Esencia poética del cotense. Autor: Yuly Dayana Rodríguez Salcedo",
    foco: "50% 30%",
  },
  {
    titulo: "La poesía hace que le salgan alas al corazón",
    year: 2021,
    detalle: "Ilustración digital. Segunda mención en el mismo libro.",
    imagen: "alas-al-corazon.webp",
    alt: "Página 88 del libro: dibujo en tinta de una mujer con alas y los ojos cerrados que sostiene un corazón rojo; sobre ella flota otro corazón. Título: La poesía hace que le salgan alas al corazón. Autor: Yuly Dayana Rodríguez Salcedo",
    foco: "50% 38%",
  },
  {
    titulo: "Día artístico",
    year: 2021,
    detalle: "Semana de la Juventud de Cota. Diploma de participación.",
    imagen: "diploma-dia-artistico.webp",
    entera: true,
    alt: "Diploma de participación de la Secretaría de Cultura y Juventudes de Cota a Yuly Dayana Rodríguez",
  },
  {
    titulo: "Noche del arte y la cultura",
    year: 2021,
    detalle: "Reconocimiento especial en artes plásticas.",
    imagen: "noche-del-arte-y-la-cultura.webp",
    alt: "Placa transparente de la Noche del Arte y la Cultura, reconocimiento especial en artes plásticas, Cota 2021",
    entera: true,
  },
  {
    titulo: "Metamorfosis",
    year: 2022,
    detalle: "Fotografía e ilustración. Tercer puesto para la portada del libro Antología Narrativa.",
    imagen: "metamorfosis-pagina-115.webp",
    alt: "Página 115 del libro: una figura de espaldas abre los brazos en un campo de flores amarillas y moradas, frente a una casa en ruinas. Título: Metamorfosis. Autor: Yuly Dayana Rodríguez Salcedo. Técnica: Fotografía e ilustración",
    foco: "50% 62%",
  },
  {
    titulo: "Paisano",
    year: 2022,
    detalle: "Pintura, 50 × 70 cm. Mención de honor en el XI Festival de Artes Plásticas y Visuales: Matices de Cota.",
    imagen: "paisano.webp",
    alt: "Página 102 del libro del XI Festival de Artes Plásticas y Visuales: Matices de Cota, con el retrato de un pastor alemán en tonos naranjas y azules, el nombre de la artista, su biografía y la descripción de la obra",
    foco: "50% 10%",
  },
  {
    titulo: "Mural en Cota",
    year: 2023,
    detalle: "Participación en muralismo. En exhibición detrás de la iglesia.",
    imagen: "mural-en-cota.webp",
    alt: "Mural de un rostro dividido en dos mitades, una oscura y una clara, rodeado de máscaras, instrumentos musicales y una paleta de pintura; delante posa una persona de pelo largo",
    foco: "50% 0%",
  },
];

export type Category = {
  slug: string;
  label: string;
};

/**
 * Categorías de la página de fotografía. Para agregar una nueva:
 * 1. Añade un objeto aquí con un slug único (sin espacios ni acentos).
 * 2. Crea la carpeta public/images/<slug>/ y coloca ahí las fotos.
 * La sección y el menú de navegación se generan solos.
 */
export const categories: Category[] = [
  { slug: "retratos", label: "Retratos" },
  { slug: "festivales", label: "Festivales" },
  { slug: "urbano", label: "Urbano" },
];

export type TimelineEntry = {
  year: number;
  title: string;
  description: string;
};

/**
 * Recorrido / trayectoria artística, mostrado después de las fotos.
 * Para agregar un logro nuevo, añade un objeto al arreglo (en
 * cualquier posición): la lista se ordena sola por año.
 */
export const timeline: TimelineEntry[] = [
  {
    year: 2020,
    title: "Cota se cuenta en copla",
    description: "Premio 1er lugar y diseño de portada del libro",
  },
  {
    year: 2021,
    title: "Antología poética",
    description: "Mención de honor",
  },
  {
    year: 2021,
    title: "Día artístico Secretaría de Cultura",
    description: "Diploma de participación",
  },
  {
    year: 2021,
    title: "Noche del arte y cultura",
    description: "Mejor estudiante de artes plásticas",
  },
  {
    year: 2021,
    title: "Cuerpos y palabras",
    description: "Mención de honor y dos apariciones en el libro",
  },
  {
    year: 2022,
    title: "Antología Narrativa",
    description: "Premio tercer puesto",
  },
  {
    year: 2022,
    title: "XI Festival Matices de Cota",
    description: "Mención de honor y aparición en libro",
  },
  {
    year: 2022,
    title: "XI Festival Matices de Cota",
    description: "Mención de honor y aparición en libro",
  },
  {
    year: 2023,
    title: "Participación muralismo Cota",
    description: "Mural actualmente en exhibición detrás de la iglesia",
  },
  {
    year: 2023,
    title: "Ensamble de jazz",
    description: "Participación por ser estudiante distinguida en piano",
  },
  {
    year: 2024,
    title: "Tuna Hispana",
    description: "Participación en varios encuentros de tunas",
  },
  {
    year: 2025,
    title: "Festival de la Hortaliza",
    description: "Participación en comparsas",
  },
  {
    year: 2025,
    title: "1er Festival de Comparsas Girardot",
    description: "Participación en comparsas",
  },
  {
    year: 2025,
    title: "XXVIII Bandas Musicales Anapoima",
    description: "Participación en comparsas",
  },
  {
    year: 2025,
    title: "XXVII Festival de Teatro Tenjo",
    description: "Participación en comparsas",
  },
  {
    year: 2026,
    title: "II Festival de la Hortaliza — Orquesta Tropical",
    description: "Participación como fotógrafa",
  },
  {
    year: 2026,
    title: "II Festival de la Hortaliza — Boration Rock",
    description: "Participación como fotógrafa",
  },
  {
    year: 2026,
    title: "II Festival de la Hortaliza — Cotaverso Teatro",
    description: "Participación como logística y fotógrafa",
  },
  {
    year: 2026,
    title: "Festival Luna Roja Colegio Jose Joaquin Casas — Cotaverso Teatro",
    description: "Participación como logística y fotógrafa",
  },
];

/** Cifras de la presentación en la portada. Las tres calculadas se actualizan solas. */
export const cifras = [
  { numero: obras.length, texto: "Reconocimientos a nivel nacional" },
  {
    numero: timeline.filter(({ description }) => description.startsWith("Participación")).length,
    texto: "Participaciones culturales",
  },
  // Cota se cuenta en copla, Antología poética, Antología Narrativa y XI Festival Matices de Cota.
  { numero: 4, texto: "Participacion en libros" },
  { numero: new Set(timeline.map(({ year }) => year)).size, texto: "años de recorrido" },
];
