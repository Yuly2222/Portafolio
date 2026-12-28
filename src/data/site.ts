/**
 * Contenido del sitio. Edita los textos aquí; las fotos se agregan
 * directamente en las carpetas de /public/images (ver README.md).
 */

export const siteConfig = {
  name: "Yuly Dayana Rodríguez Salcedo",
  role: "Diseñadora HCI, fotógrafa e ilustradora",
  bio: "Diseño interacciones entre personas y computadores. También soy gestora cultural, y la fotografía y las artes plásticas me enseñaron a mirar antes de proponer: esa disciplina la llevo a cada pantalla, cada foto y cada trazo.",
  availability:
    "Disponible para proyectos de diseño de interacción, sesiones de foto, encargos editoriales e ilustración.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "yuly.rodriguez@corporacioncotambora.onmicrosoft.com",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com/cotambora",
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
    label: "Ilustración",
    descripcion: "Muralismo y artes plásticas",
    intro: "Lo que hago a mano, del papel al muro.",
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

/** Obras de ilustración que se listan con texto. Las imágenes van en public/images/ilustracion/. */
export const obras = [
  {
    titulo: "Mural en Cota",
    year: 2023,
    detalle: "Participación en muralismo. En exhibición detrás de la iglesia.",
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
