export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  isHighResOriginal: boolean;
  objectPositionClass?: string;
}

export interface PortfolioChapter {
  id: string;
  indexLabel: string;
  title: string;
  metadata: string[];
  paragraphs: string[];
  funFact?: string;
  photos: GalleryPhoto[];
}

export interface ServiceItem {
  id: string;
  indexLabel: string;
  title: string;
  summary: string;
  tools: string;
  linkedChapterId: string;
}

export interface ExperienceItem {
  role: string;
  place: string;
  period: string;
}

export interface EducationItem {
  program: string;
  institution: string;
  year: string;
}

export const HERO_DATA = {
  brandName: 'Emely Chávez',
  title: 'Portafolio',
  kicker: 'República Dominicana · Creadora de contenido digital',
  tagline: 'Creatividad con propósito, diseño con impacto.',
  photoSrc: '/assets/portfolio/hero-emely.jpg',
  photoAlt: 'Emely Chávez sonriendo rodeada de plantas verdes',
  marqueeDisciplines: [
    'Fotografía',
    'Diseño gráfico',
    'Ilustración',
    'Campañas publicitarias',
    'Creación de contenido digital',
    'Copywriting',
    'Planificación mensual',
  ],
};

export const PORTFOLIO_CHAPTERS: PortfolioChapter[] = [
  {
    id: 'sobre-mi',
    indexLabel: '01',
    title: 'Sobre mí',
    metadata: ['2026', 'Identidad', 'UNAPEC'],
    paragraphs: [
      'Nací el 5 de febrero del 2004, en la República Dominicana. Soy estudiante en término de la Licenciatura en Publicidad de la Universidad APEC y actualmente trabajo de forma independiente como creadora de contenido digital.',
      'Apasionada por el arte, la fotografía, música, moda y pintura. Cristiana, amante del estudio bíblico, cantar alabanzas y los niños. Tengo experiencia trabajando en colaboración con marcas de belleza, moda y organización financiera, además de colaborar con agencia de marketing digital para la creación de contenido digital en distintas plataformas sociales y con diferentes nichos comerciales. Mi fuerte: planificaciones, creación de contenido audiovisual, fotografía, copywriting, seguimiento de comunidades y de clientes.',
    ],
    funFact: 'Detalle curioso: fui maestra de niños entre 2 y 3 años.',
    photos: [
      {
        src: '/assets/portfolio/sobre-mi-1.jpg',
        alt: 'Emely Chávez con vestido blanco y medalla IBNC frente al mar',
        caption: 'Emely Chávez — Medalla Instituto Bíblico Nuevos Comienzos',
        isHighResOriginal: true,
      },
      {
        src: '/assets/portfolio/sobre-mi-2.jpg',
        alt: 'Fotografía de productos Bella Dama Argan Oil',
        caption: 'Fotografía de producto — Línea Bella Dama Argan Oil',
        isHighResOriginal: true,
      },
      {
        src: '/assets/portfolio/sobre-mi-3.jpg',
        alt: 'Dos jóvenes sosteniendo productos Bella Dama Biotin y Milk Protein',
        caption: 'Contenido de marca — Bella Dama Hair Care',
        isHighResOriginal: true,
      },
    ],
  },
  {
    id: 'campanas-publicitarias',
    indexLabel: '02',
    title: 'Campañas publicitarias',
    metadata: ['2025', 'Fotografía de producto / Belleza'],
    paragraphs: [
      'En esta sección podrás visualizar algunas fotografías realizadas a campañas publicitarias que fueron utilizadas en distintas plataformas digitales, con la intención de generar nuevos seguidores, visibilidad y crear una personalidad a la marca, resaltando su mensaje: Tú también puedes ser Bella Dama.',
      'Mi papel en el proyecto fue tomar las fotografías pertinentes, seguimiento a modelos, diseñadores gráficos e influencers, realizar programaciones de contenido, copywriting y planificaciones mensuales para la marca.',
    ],
    photos: [
      {
        src: '/assets/portfolio/campana-1.jpg',
        alt: 'Modelo sosteniendo línea capilar Bella Dama Botox',
        caption: 'Campaña Bella Dama — Línea Botox Capilar',
        isHighResOriginal: true,
        objectPositionClass: 'object-[50%_18%]',
      },
      {
        src: '/assets/portfolio/campana-2.jpg',
        alt: 'Modelo sonriendo con botella de Argan Oil Leave-in Bella Dama',
        caption: 'Campaña digital — Bella Dama Argan Oil Leave-in',
        isHighResOriginal: true,
        objectPositionClass: 'object-[50%_18%]',
      },
      {
        src: '/assets/portfolio/campana-3.jpg',
        alt: 'Modelo sosteniendo gotero capilar Milk Protein Bella Dama',
        caption: 'Contenido visual para redes — Gotero Milk Protein Bella Dama',
        isHighResOriginal: true,
        objectPositionClass: 'object-[50%_18%]',
      },
    ],
  },
  {
    id: 'fotografia',
    indexLabel: '03',
    title: 'Fotografía',
    metadata: ['Fotografía de producto', 'Productos embotellados / Calzado / Escolares'],
    paragraphs: [
      'En esta sección podrás visualizar algunas fotografías de producto realizadas a distintas marcas de sectores de productos embotellados, calzado y productos escolares en la República Dominicana.',
      'Mi papel en los proyectos fue la toma de fotografías en conjunto con la composición necesaria para las mismas.',
      'En el caso de productos escolares, también participé en la creación de contenido mensual, audiovisual y seguimiento de clientes.',
    ],
    photos: [
      {
        src: '/assets/portfolio/foto-1.jpg',
        alt: 'Modelo deportiva sosteniendo botella de agua Esteban Hielo y Agua',
        caption: 'Fotografía de producto — Esteban Hielo y Agua',
        isHighResOriginal: true,
        objectPositionClass: 'object-[50%_18%]',
      },
      {
        src: '/assets/portfolio/foto-2.jpg',
        alt: 'Fotografía de producto calzado femenino plano en color negro',
        caption: 'Sector calzado — Fotografía de producto',
        isHighResOriginal: true,
        objectPositionClass: 'object-[50%_62%]',
      },
      {
        src: '/assets/portfolio/foto-3.jpg',
        alt: 'Fotografía de producto loncheras y mochilas Suprema en tres diseños',
        caption: 'Productos escolares — Colección Suprema',
        isHighResOriginal: true,
      },
    ],
  },
  {
    id: 'fotografia-escolar',
    indexLabel: '04',
    title: 'Fotografía escolar',
    metadata: ['Escolar', 'Centro educativo'],
    paragraphs: [
      'En esta sección podrás encontrar fotografías realizadas a centro educativo con un enfoque colorido y divertido que resalta la personalidad de cada pequeño sin dejar de lado el aprendizaje significativo dentro de las aulas.',
      'Mi papel fue el seguimiento entre el centro educativo y los padres a través de fotografías diarias de los pequeños y eventos especiales.',
    ],
    photos: [
      {
        src: '/assets/portfolio/escolar-1.jpg',
        alt: 'Niños pintando con témperas alrededor de una mesa en el aula',
        caption: 'Aprendizaje creativo — Actividades artísticas en el aula',
        isHighResOriginal: true,
        objectPositionClass: 'object-[50%_40%]',
      },
      {
        src: '/assets/portfolio/escolar-2.jpg',
        alt: 'Niña sonriendo al aire libre en zona de juegos',
        caption: 'Momentos al aire libre — Espontaneidad y juego',
        isHighResOriginal: true,
        objectPositionClass: 'object-[50%_35%]',
      },
      {
        src: '/assets/portfolio/escolar-3.jpg',
        alt: 'Niño pequeño con carita pintada sonriendo sobre colchoneta roja',
        caption: 'Eventos especiales — Diversión y expresión',
        isHighResOriginal: true,
        objectPositionClass: 'object-[50%_30%]',
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'contenido-copy',
    indexLabel: '01',
    title: 'Creación de contenido y Copywriting',
    summary:
      'Planificaciones mensuales, redacción creativa, copywriting y creación de contenido audiovisual adaptado a distintas plataformas sociales.',
    tools: 'Canva · CapCut · Planificación de contenido',
    linkedChapterId: 'sobre-mi',
  },
  {
    id: 'fotografia-campanas',
    indexLabel: '02',
    title: 'Fotografía de producto y campañas',
    summary:
      'Toma de fotografías, composición visual y seguimiento a modelos, diseñadores gráficos e influencers para dar personalidad y visibilidad a cada marca.',
    tools: 'Composición · Dirección visual · Dominio básico de cámara',
    linkedChapterId: 'campanas-publicitarias',
  },
  {
    id: 'redes-comunidades',
    indexLabel: '03',
    title: 'Manejo de redes y comunidades',
    summary:
      'Gestión de plataformas sociales, programaciones de contenido, seguimiento de comunidades y atención directa a clientes.',
    tools: 'Buffer · Manejo de redes sociales · Seguimiento',
    linkedChapterId: 'fotografia',
  },
  {
    id: 'fotografia-escolar-service',
    indexLabel: '04',
    title: 'Fotografía escolar y eventos',
    summary:
      'Cobertura diaria y de eventos especiales para centros educativos, conectando a las familias con el aprendizaje de cada pequeño.',
    tools: 'Enfoque cercano · Eventos · Seguimiento a familias',
    linkedChapterId: 'fotografia-escolar',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Community Manager',
    place: 'Finanzas personales - Mariel Francis',
    period: 'JUL 2026 – NOV 2026',
  },
  {
    role: 'Docente',
    place: 'Melodías de amor',
    period: 'AGO 2025 – JUL 2026',
  },
  {
    role: 'Creadora de contenido',
    place: 'Darius Marketing Digital',
    period: 'ABR 2024 – OCT 2024',
  },
  {
    role: 'Community Manager y Asistente',
    place: 'The Green Rack',
    period: 'DIC 2023 – FEB 2024',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    program: 'Licenciatura en Publicidad',
    institution: 'UNAPEC',
    year: 'Actual',
  },
  {
    program: 'Instituto Bíblico Nuevos Comienzos',
    institution: '',
    year: '2025',
  },
  {
    program: 'Bachillerato',
    institution: 'Colegio Cardenal Sancha',
    year: '2021',
  },
  {
    program: 'Primaria',
    institution: 'Centro de Formación Soneer',
    year: '2016',
  },
];

export const SKILLS: string[] = [
  'Dominio de Canva',
  'Creación de contenido',
  'Redacción creativa',
  'Manejo de redes sociales',
  'Planificación de contenido',
  'Dominio de herramienta de edición CapCut',
  'Dominio de Buffer',
  'Dominio básico de cámara',
];

export const CONTACT_LINKS = {
  email: 'emly.chavez05@gmail.com',
  whatsappDisplay: '829-904-6474',
  whatsappUrl: 'https://wa.me/18299046474',
  instagrams: [
    {
      handle: '@emly0502',
      url: 'https://www.instagram.com/emly0502/',
    },
    {
      handle: '@emlanaturaleza',
      url: 'https://www.instagram.com/emlanaturaleza/',
    },
  ],
};
