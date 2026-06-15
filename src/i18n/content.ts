/**
 * La Duna — Bilingual content (ES canonical, EN secondary).
 *
 * Spanish is the home market's first language and the canonical copy; English
 * serves the secondary audience. Both objects share an identical shape so the
 * `Lang` type guarantees parity at compile time.
 *
 * To add a language: add a new key with the same structure and extend the
 * `Lang` union in `LanguageContext.tsx`.
 *
 * Copy is warm, confident and honest. Claims that touch legal or financial
 * matters are written cautiously and flagged in the README for owner/legal
 * review before publishing.
 */

export type Lang = "es" | "en";

export type PathId = "land" | "module" | "fraction";

export interface PathContent {
  id: PathId;
  /** Short label, e.g. "Tierra" */
  name: string;
  /** The kind of ownership in one line */
  kind: string;
  /** Emotional one-line hook */
  hook: string;
  /** Entry indicator label when prices are hidden */
  entryLabel: string;
  /** Longer lifestyle narrative shown in the expanded panel */
  narrative: string;
  /** "What you get" — scannable bullets */
  includes: string[];
  /** Comparison-table values */
  compare: {
    ownership: string;
    entry: string;
    use: string;
    upside: string;
  };
}

export interface BenchmarkRow {
  label: string;
  capital: string;
  gives: string;
  highlight?: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
}

interface Content {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    place: string;
    ways: string;
    value: string;
    proof: string;
    experience: string;
    team: string;
    cta: string;
    langName: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subhead: string;
    primaryCta: string;
    secondaryCta: string;
    scroll: string;
  };
  place: {
    eyebrow: string;
    title: string;
    body: string[];
    quote: string;
    stats: { value: string; label: string }[];
  };
  ways: {
    eyebrow: string;
    title: string;
    intro: string;
    expand: string;
    collapse: string;
    includesTitle: string;
    compareToggle: string;
    compareHide: string;
    compareTitle: string;
    compareCols: { feature: string; ownership: string; entry: string; use: string; upside: string };
    selectCta: string;
    selectedNote: string;
    paths: PathContent[];
  };
  value: {
    eyebrow: string;
    title: string;
    intro: string;
    cols: { option: string; capital: string; gives: string };
    rows: BenchmarkRow[];
    footnote: string;
  };
  proof: {
    eyebrow: string;
    title: string;
    intro: string;
    points: { title: string; body: string }[];
    momentumTitle: string;
    momentum: string[];
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    activities: string[];
    rhythm: { time: string; body: string }[];
  };
  design: {
    eyebrow: string;
    title: string;
    body: string[];
    features: string[];
  };
  team: {
    eyebrow: string;
    title: string;
    intro: string;
    members: TeamMember[];
  };
  invitation: {
    eyebrow: string;
    title: string;
    body: string;
    pathPrefix: string;
    form: {
      name: string;
      email: string;
      phone: string;
      path: string;
      pathPlaceholder: string;
      message: string;
      messageOptional: string;
      submit: string;
      whatsapp: string;
      privacy: string;
      successTitle: string;
      successBody: string;
    };
    altContactTitle: string;
  };
  footer: {
    tagline: string;
    rights: string;
    privacy: string;
    legalNote: string;
  };
}

const es: Content = {
  meta: {
    title: "Parque Costero La Duna — Vida costera regenerativa frente al mar | Mazatlán",
    description:
      "Un parque costero de baja densidad frente al Pacífico, 16 km al norte de Mazatlán. Tierra, módulos y fracciones en un desarrollo regenerativo y sustentable. Encuentra tu manera de ser parte.",
  },
  nav: {
    place: "El lugar",
    ways: "Cómo ser parte",
    value: "Tu inversión",
    proof: "Por qué es real",
    experience: "La experiencia",
    team: "El equipo",
    cta: "Agenda una visita",
    langName: "EN",
  },
  hero: {
    eyebrow: "Mazatlán · Costa del Pacífico · 2026",
    title: "Vacaciones permanentes, frente al mar.",
    subhead:
      "Una visión de vida costera regenerativa: baja densidad, diseño consciente y una conexión profunda con el océano. No construimos una audiencia. Estamos encontrando a nuestra gente.",
    primaryCta: "Descubre cómo ser parte",
    secondaryCta: "Agenda una visita",
    scroll: "Desliza",
  },
  place: {
    eyebrow: "El lugar",
    title: "Un lugar mágico sobre las dunas del Pacífico.",
    body: [
      "Parque Costero La Duna es un desarrollo costero de baja densidad sobre dunas frente al mar, junto a un ecosistema de estero, 16 km al norte de Mazatlán.",
      "Aquí la arquitectura se integra con el ecosistema, no se impone sobre él. Senderos peatonales en vez de calles, energía solar, agua de pozo y saneamiento ecológico. Un lujo redefinido: conexión, introspección y sustentabilidad.",
    ],
    quote: "Quienes han pisado la tierra lo describen como un lugar feliz.",
    stats: [
      { value: "~8,944 m²", label: "Predio frente al mar" },
      { value: "~20", label: "Módulos en régimen de condominio" },
      { value: "0", label: "Calles para autos en el interior" },
    ],
  },
  ways: {
    eyebrow: "Cómo ser parte",
    title: "Elige tu manera de entrar.",
    intro:
      "Tres caminos hacia la misma costa. Cada uno es una forma distinta de pertenecer a La Duna. Explóralos, compáralos y elige el que resuene contigo.",
    expand: "Conocer más",
    collapse: "Cerrar",
    includesTitle: "Qué incluye",
    compareToggle: "Comparar los tres caminos",
    compareHide: "Ocultar comparación",
    compareTitle: "Comparación lado a lado",
    compareCols: {
      feature: "",
      ownership: "Tipo de propiedad",
      entry: "Punto de entrada",
      use: "Derechos de uso",
      upside: "Lógica de plusvalía",
    },
    selectCta: "Elegir este camino",
    selectedNote: "Tu camino elegido",
    paths: [
      {
        id: "land",
        name: "Tierra",
        kind: "Posee tierra costera frente al mar",
        hook: "Posee un pedazo de la costa misma.",
        entryLabel: "Solicitar información",
        narrative:
          "Un lote costero frente al mar de aproximadamente 200 m². Tierra real, escasa y tangible, sobre la que construyes según las guías arquitectónicas del parque, con acompañamiento de diseño. La forma más directa de echar raíces en la costa.",
        includes: [
          "Lote costero de ~200 m² en baja densidad",
          "Guías arquitectónicas y acompañamiento de diseño",
          "Acceso a áreas comunes y senderos ecológicos",
          "Infraestructura sustentable: solar, pozo, saneamiento ecológico",
          "Propiedad respaldada por bien inmueble real",
        ],
        compare: {
          ownership: "Propiedad plena de la tierra",
          entry: "Lote de ~200 m²",
          use: "Uso pleno y permanente",
          upside: "Plusvalía del suelo costero escaso",
        },
      },
      {
        id: "module",
        name: "Módulo",
        kind: "Posee una cabaña llave en mano",
        hook: "Un hogar tejido en la duna.",
        entryLabel: "Solicitar información",
        narrative:
          "Una cabaña o módulo construido de 60 a 90 m², llave en mano, bajo régimen de condominio. Diseño integrado al paisaje con materiales naturales y enfriamiento pasivo. Llegas y habitas, sin obras ni esperas.",
        includes: [
          "Módulo construido de 60–90 m², llave en mano",
          "Régimen de condominio con áreas comunes definidas",
          "Materiales naturales y diseño bioclimático",
          "Energía solar con respaldo, biodigestores, agua de pozo",
          "Mantenimiento de áreas comunes coordinado",
        ],
        compare: {
          ownership: "Propiedad de módulo en condominio",
          entry: "Módulo de 60–90 m²",
          use: "Uso pleno, llave en mano",
          upside: "Plusvalía de inmueble construido frente al mar",
        },
      },
      {
        id: "fraction",
        name: "Fracción",
        kind: "Participa en el proyecto",
        hook: "Pertenece aquí, a tu manera.",
        entryLabel: "Punto de entrada accesible",
        narrative:
          "Participación fraccionada en un módulo o en el proyecto, con un punto de entrada más accesible y uso compartido. La manera de pertenecer a La Duna y disfrutar la costa sin el compromiso completo desde el inicio.",
        includes: [
          "Participación fraccionada en módulo o proyecto",
          "Punto de entrada más accesible",
          "Semanas de uso definidas a lo largo del año",
          "Acceso a la comunidad, eventos y áreas comunes",
          "Términos de la fracción definidos con claridad",
        ],
        compare: {
          ownership: "Participación fraccionada",
          entry: "Punto de entrada más bajo",
          use: "Uso compartido por semanas",
          upside: "Participación en la plusvalía del proyecto",
        },
      },
    ],
  },
  value: {
    eyebrow: "Tu inversión",
    title: "Dónde está realmente tu inversión.",
    intro:
      "Con un capital comparable en la región puedes comprar cosas muy distintas. Lo presentamos con honestidad, lado a lado, para que decidas con la cabeza tanto como con el corazón.",
    cols: { option: "Opción", capital: "Capital aprox.", gives: "Qué obtienes" },
    rows: [
      {
        label: "Membresía de club privado",
        capital: "~$1.2M MXN",
        gives: "Derechos de uso. No es propiedad inmobiliaria.",
      },
      {
        label: "Participación recreativa conceptual",
        capital: "~$1.2M MXN",
        gives: "Participación financiera. Sin tierra.",
      },
      {
        label: "Lote interior 110 m²",
        capital: "~$800K MXN",
        gives: "Suelo a >500 m del mar, detrás de la carretera (~$7,000+/m²).",
      },
      {
        label: "La Duna — Tierra costera",
        capital: "Solicitar información",
        gives: "Tierra costera frente al mar, ~200 m² en baja densidad. Un activo real, escaso y con plusvalía.",
        highlight: true,
      },
    ],
    footnote:
      "Cifras de referencia del mercado local tomadas del estudio del proyecto, para fines comparativos. El precio de La Duna se comparte de forma directa a quienes lo solicitan.",
  },
  proof: {
    eyebrow: "Por qué es real",
    title: "Certeza sobre arena firme.",
    intro:
      "La duda más común no es estética, es de certeza: propiedad, legalidad, tiempos. Aquí están los hechos, con calma y transparencia.",
    points: [
      {
        title: "Un activo real y escaso",
        body: "Tierra costera frente al mar, cada vez más rara. Respaldada por bien inmueble real, no por una membresía ni una participación administrada por terceros.",
      },
      {
        title: "Certeza legal",
        body: "Dictamen favorable de uso de suelo y opinión legal favorable sobre el plan maestro, relevantes en una zona ambientalmente protegida. (Redacción sujeta a revisión legal antes de publicar.)",
      },
      {
        title: "Plan maestro desde el origen",
        body: "Lotificación definida, áreas comunes y guías arquitectónicas. ~20 módulos en régimen de condominio, senderos peatonales y estacionamiento común solo en el acceso.",
      },
      {
        title: "Agua en sitio",
        body: "Pozo existente y planeación de captación de agua de lluvia.",
      },
      {
        title: "Infraestructura sustentable fuera de la red",
        body: "Solar con baterías y respaldo de generador, biodigestores y saneamiento ecológico, reforestación e iluminación de cielo oscuro (2700K, ≤800 lm) para proteger el anidamiento de tortugas.",
      },
      {
        title: "Corredor de crecimiento probado",
        body: "Ya existen desarrollos activos 300–400 m tierra adentro detrás de la carretera. La expansión urbana avanza hacia la zona.",
      },
    ],
    momentumTitle: "El impulso de Mazatlán",
    momentum: [
      "1.9M de pasajeros en el aeropuerto en 2024.",
      "75–80% de ocupación hotelera proyectada para el verano 2025.",
      "Inversión continua de cadenas internacionales (Accor, Dreams, Wyndham).",
      "La percepción de seguridad alcanzó su punto más alto en 2025 y va a la baja. Lo decimos con transparencia.",
    ],
  },
  experience: {
    eyebrow: "La experiencia",
    title: "Una vida consciente, artística y al aire libre.",
    intro:
      "Días marcados por la marea, no por la agenda. Cultura oceánica y vida al aire libre, en comunidad y en introspección.",
    activities: [
      "Pesca de orilla con guías locales",
      "Senderismo y caminatas por las dunas",
      "Campamento bajo las estrellas",
      "Observación de aves",
      "Bienestar y yoga",
      "Conservación de tortugas (campamento El Verde Camacho, 9 km al norte)",
      "Educación ambiental",
      "Encuentros y fogatas en comunidad",
    ],
    rhythm: [
      {
        time: "Mañana",
        body: "Despierta con la primera luz. Camina descalzo hasta la orilla. Surfea el oleaje o lanza una línea desde la playa.",
      },
      {
        time: "Tarde",
        body: "Sombra y hamaca. Lectura en silencio, solo interrumpido por las olas. Un paseo por las dunas para revisar los nidos de tortuga.",
      },
      {
        time: "Noche",
        body: "Ver al sol disolverse en el Pacífico. Cena con vecinos o soledad a la luz de una lámpara. Estrellas que habías olvidado.",
      },
    ],
  },
  design: {
    eyebrow: "Diseño y sustentabilidad",
    title: "Arquitectura tejida con el paisaje.",
    body: [
      "Módulos de 60 a 90 m² con materiales naturales —palapa, madera, piedra y mínimo concreto— y enfriamiento pasivo. Una estética de referencia cercana a Punta Pájaros y Mazul Puerto.",
      "Cada decisión protege el ecosistema: senderos en vez de calles, iluminación de cielo oscuro para las tortugas y energía limpia. El lujo aquí es dejar huella ligera.",
    ],
    features: [
      "Materiales naturales: palapa, madera, piedra",
      "Enfriamiento pasivo y diseño bioclimático",
      "Módulos de 60–90 m²",
      "Solar + baterías con respaldo",
      "Biodigestores y saneamiento ecológico",
      "Iluminación de cielo oscuro (2700K, ≤800 lm)",
    ],
  },
  team: {
    eyebrow: "El equipo",
    title: "Personas reales detrás del proyecto.",
    intro: "Un equipo que da la cara. Eso humaniza y reduce el riesgo.",
    members: [
      { name: "Jesús Salazar", role: "Líder de Proyecto" },
      { name: "Erick Pérez", role: "Arquitectura y Plan Maestro" },
      { name: "Humberto Benet", role: "Modelo Financiero" },
      { name: "Ernesto Yanes", role: "Marketing y Modelos de Negocio Sustentables" },
    ],
  },
  invitation: {
    eyebrow: "La invitación",
    title: "Una invitación a construir esto juntos.",
    body: "No construimos una audiencia. Estamos encontrando a nuestra gente. Ven a construir esto con nosotros — la mejor manera de entender La Duna es pisarla.",
    pathPrefix: "Hablemos de tu camino:",
    form: {
      name: "Nombre",
      email: "Correo",
      phone: "Teléfono / WhatsApp",
      path: "Tu camino de interés",
      pathPlaceholder: "Selecciona un camino",
      message: "Mensaje",
      messageOptional: "(opcional)",
      submit: "Recibir información",
      whatsapp: "Escríbenos por WhatsApp",
      privacy: "Tu información nunca será compartida. Respondemos personalmente cada mensaje.",
      successTitle: "¡Gracias! Estamos en contacto.",
      successBody: "Te buscaremos para ayudarte a vivir La Duna en persona.",
    },
    altContactTitle: "O contáctanos directamente",
  },
  footer: {
    tagline: "Vida costera regenerativa frente al Pacífico.",
    rights: "Todos los derechos reservados.",
    privacy: "Aviso de privacidad",
    legalNote:
      "Información de carácter informativo y no contractual. Términos, dimensiones y condiciones sujetos a confirmación.",
  },
};

const en: Content = {
  meta: {
    title: "Parque Costero La Duna — Regenerative oceanfront living | Mazatlán",
    description:
      "A low-density coastal park on the Pacific, 16 km north of Mazatlán. Land, modules and fractions in a regenerative, sustainable development. Find your way in.",
  },
  nav: {
    place: "The place",
    ways: "Ways in",
    value: "Your investment",
    proof: "Why it's real",
    experience: "The experience",
    team: "The team",
    cta: "Schedule a visit",
    langName: "ES",
  },
  hero: {
    eyebrow: "Mazatlán · Pacific Coast · 2026",
    title: "Permanent vacations, oceanfront.",
    subhead:
      "A vision for regenerative coastal living: low density, conscious design, and a deep connection with the ocean. We're not building an audience. We're finding our people.",
    primaryCta: "Explore the ways in",
    secondaryCta: "Schedule a visit",
    scroll: "Scroll",
  },
  place: {
    eyebrow: "The place",
    title: "A magical place on the dunes of the Pacific.",
    body: [
      "Parque Costero La Duna is a low-density coastal development on oceanfront dunes, beside an estuary ecosystem, 16 km north of Mazatlán.",
      "Here, architecture is integrated with the ecosystem rather than imposed on it. Pedestrian trails instead of roads, solar energy, a water well and ecological sanitation. Luxury, redefined: connection, introspection and sustainability.",
    ],
    quote: "Those who have stood on the land describe it as a happy place.",
    stats: [
      { value: "~8,944 m²", label: "Oceanfront parcel" },
      { value: "~20", label: "Modules under condominium regime" },
      { value: "0", label: "Vehicle roads inside" },
    ],
  },
  ways: {
    eyebrow: "Ways in",
    title: "Choose your way in.",
    intro:
      "Three paths to the same shore. Each is a different way to belong to La Duna. Explore them, compare them, and choose the one that resonates with you.",
    expand: "Learn more",
    collapse: "Close",
    includesTitle: "What you get",
    compareToggle: "Compare all three paths",
    compareHide: "Hide comparison",
    compareTitle: "Side by side",
    compareCols: {
      feature: "",
      ownership: "Ownership type",
      entry: "Entry point",
      use: "Use rights",
      upside: "Appreciation logic",
    },
    selectCta: "Choose this path",
    selectedNote: "Your chosen path",
    paths: [
      {
        id: "land",
        name: "Land",
        kind: "Own beachfront coastal land",
        hook: "Own a piece of the coast itself.",
        entryLabel: "Request info",
        narrative:
          "A beachfront coastal lot of roughly 200 m². Real, scarce, tangible land on which you build to the park's architectural guidelines, with design support. The most direct way to put down roots on the coast.",
        includes: [
          "~200 m² beachfront lot at low density",
          "Architectural guidelines and design support",
          "Access to common areas and ecological trails",
          "Sustainable infrastructure: solar, well, ecological sanitation",
          "Ownership backed by real property",
        ],
        compare: {
          ownership: "Full ownership of the land",
          entry: "~200 m² lot",
          use: "Full, permanent use",
          upside: "Appreciation of scarce coastal land",
        },
      },
      {
        id: "module",
        name: "Module",
        kind: "Own a turnkey cabaña",
        hook: "A home woven into the dune.",
        entryLabel: "Request info",
        narrative:
          "A built cabaña or module of 60–90 m², turnkey, under a condominium regime. Design integrated with the landscape, natural materials and passive cooling. Arrive and live — no construction, no waiting.",
        includes: [
          "Built 60–90 m² module, turnkey",
          "Condominium regime with defined common areas",
          "Natural materials and bioclimatic design",
          "Solar with backup, biodigesters, well water",
          "Coordinated maintenance of common areas",
        ],
        compare: {
          ownership: "Module ownership in condominium",
          entry: "60–90 m² module",
          use: "Full use, turnkey",
          upside: "Appreciation of built oceanfront property",
        },
      },
      {
        id: "fraction",
        name: "Fraction",
        kind: "Share in the project",
        hook: "Belong here, on your terms.",
        entryLabel: "Accessible entry point",
        narrative:
          "Fractional participation in a module or in the project, with a lower entry point and shared use. The way to belong to La Duna and enjoy the coast without the full commitment from day one.",
        includes: [
          "Fractional participation in a module or project",
          "Lower entry point",
          "Defined weeks of use throughout the year",
          "Access to the community, events and common areas",
          "Clearly defined fractional terms",
        ],
        compare: {
          ownership: "Fractional participation",
          entry: "Lower entry point",
          use: "Shared use by weeks",
          upside: "Share in the project's appreciation",
        },
      },
    ],
  },
  value: {
    eyebrow: "Your investment",
    title: "Where your investment really stands.",
    intro:
      "Comparable capital in the region buys very different things. We lay it out honestly, side by side, so you can decide with your head as much as your heart.",
    cols: { option: "Option", capital: "Approx. capital", gives: "What you get" },
    rows: [
      {
        label: "Private club membership",
        capital: "~$1.2M MXN",
        gives: "Usage rights. Not real estate.",
      },
      {
        label: "Conceptual recreational share",
        capital: "~$1.2M MXN",
        gives: "Financial participation. No land.",
      },
      {
        label: "Inland lot, 110 m²",
        capital: "~$800K MXN",
        gives: "Land >500 m from the sea, behind the highway (~$7,000+/m²).",
      },
      {
        label: "La Duna — Coastal land",
        capital: "Request info",
        gives: "Beachfront coastal land, ~200 m² at low density. A real, scarce, appreciating asset.",
        highlight: true,
      },
    ],
    footnote:
      "Local market reference figures are drawn from the project's study, for comparison only. La Duna's own price is shared directly on request.",
  },
  proof: {
    eyebrow: "Why it's real",
    title: "Certainty on firm sand.",
    intro:
      "The most common hesitation isn't aesthetic, it's about certainty: ownership, legality, timing. Here are the facts, calmly and transparently.",
    points: [
      {
        title: "A real, scarce asset",
        body: "Beachfront coastal land, increasingly rare. Backed by real property — not a membership or a third-party-managed share.",
      },
      {
        title: "Legal certainty",
        body: "Favorable land-use ruling and favorable legal opinion on the master plan — meaningful in an environmentally protected zone. (Wording subject to legal review before publishing.)",
      },
      {
        title: "Master-planned from origin",
        body: "Defined lotification, common areas and architectural guidelines. ~20 modules under condominium regime, pedestrian trails and common parking at the entrance only.",
      },
      {
        title: "Water on site",
        body: "Existing well plus rainwater capture planning.",
      },
      {
        title: "Off-grid sustainable infrastructure",
        body: "Solar with batteries and generator backup, biodigesters and ecological sanitation, reforestation, and dark-sky lighting (2700K, ≤800 lm) to protect turtle nesting.",
      },
      {
        title: "Proven growth corridor",
        body: "Active developments already 300–400 m inland behind the highway. Urban expansion is moving toward the zone.",
      },
    ],
    momentumTitle: "Mazatlán momentum",
    momentum: [
      "1.9M airport passengers in 2024.",
      "75–80% projected hotel occupancy for summer 2025.",
      "Continued investment from international chains (Accor, Dreams, Wyndham).",
      "Security perception peaked in 2025 and has been declining. We say so transparently.",
    ],
  },
  experience: {
    eyebrow: "The experience",
    title: "A conscious, artistic, outdoor life.",
    intro:
      "Days shaped by tides, not schedules. Ocean culture and outdoor living, in community and in introspection.",
    activities: [
      "Shore fishing with local guides",
      "Hiking through the dunes",
      "Camping under the stars",
      "Bird watching",
      "Wellness and yoga",
      "Sea-turtle conservation (El Verde Camacho camp, 9 km north)",
      "Environmental education",
      "Community gatherings and campfires",
    ],
    rhythm: [
      {
        time: "Morning",
        body: "Wake with the first light. Walk barefoot to the water's edge. Surf the swell or cast a line from shore.",
      },
      {
        time: "Afternoon",
        body: "Shade and hammock. Reading in silence broken only by the waves. A walk through the dunes to check the turtle nests.",
      },
      {
        time: "Evening",
        body: "Watch the sun dissolve into the Pacific. Dinner with neighbors or solitude by lamplight. Stars you forgot existed.",
      },
    ],
  },
  design: {
    eyebrow: "Design & sustainability",
    title: "Architecture woven with the landscape.",
    body: [
      "Modules of 60–90 m² in natural materials — palapa, wood, stone and minimal concrete — with passive cooling. A reference aesthetic close to Punta Pájaros and Mazul Puerto.",
      "Every decision protects the ecosystem: trails instead of roads, dark-sky lighting for the turtles, and clean energy. Here, luxury means leaving a light footprint.",
    ],
    features: [
      "Natural materials: palapa, wood, stone",
      "Passive cooling and bioclimatic design",
      "60–90 m² modules",
      "Solar + batteries with backup",
      "Biodigesters and ecological sanitation",
      "Dark-sky lighting (2700K, ≤800 lm)",
    ],
  },
  team: {
    eyebrow: "The team",
    title: "Real people behind the project.",
    intro: "A team that shows its face. That humanizes — and de-risks.",
    members: [
      { name: "Jesús Salazar", role: "Project Leader" },
      { name: "Erick Pérez", role: "Architecture & Master Plan" },
      { name: "Humberto Benet", role: "Financial Modeling" },
      { name: "Ernesto Yanes", role: "Marketing & Sustainable Business Models" },
    ],
  },
  invitation: {
    eyebrow: "The invitation",
    title: "An invitation to build this together.",
    body: "We're not building an audience. We're finding our people. Come build this with us — the best way to understand La Duna is to stand on it.",
    pathPrefix: "Let's talk about your path:",
    form: {
      name: "Name",
      email: "Email",
      phone: "Phone / WhatsApp",
      path: "Your path of interest",
      pathPlaceholder: "Select a path",
      message: "Message",
      messageOptional: "(optional)",
      submit: "Request info",
      whatsapp: "Message us on WhatsApp",
      privacy: "Your information will never be shared. We reply personally to every message.",
      successTitle: "Thank you! We'll be in touch.",
      successBody: "We'll reach out to help you experience La Duna in person.",
    },
    altContactTitle: "Or contact us directly",
  },
  footer: {
    tagline: "Regenerative coastal living on the Pacific.",
    rights: "All rights reserved.",
    privacy: "Privacy notice",
    legalNote:
      "Informational and non-contractual. Terms, dimensions and conditions subject to confirmation.",
  },
};

export const content: Record<Lang, Content> = { es, en };
