export interface VideoItem {
  id: string;
  dailymotionId: string;
  title: Record<'en' | 'es' | 'fr' | 'pt', string>;
  discipline: string;
  duration: string;
  description: Record<'en' | 'es' | 'fr' | 'pt', string>;
  thumbnail?: string;
  featured?: boolean;
}

export const videos: VideoItem[] = [
  {
    id: 'vid-1',
    dailymotionId: 'x9uqu12',
    title: {
      en: 'Aerial Pole Showreel',
      es: 'Showreel de Aerial Pole',
      fr: 'Démo Mât Aérien',
      pt: 'Showreel de Aerial Pole',
    },
    discipline: 'Aerial Pole',
    duration: '3:45',
    description: {
      en: 'High-altitude dynamic aerial pole choreography, dramatic musicality, and power spinning combinations.',
      es: 'Coreografía dinámica de aerial pole en altura, musicalidad dramática y giros de potencia.',
      fr: 'Chorégraphie dynamique au mât aérien en altitude, musicalité dramatique et figures de puissance.',
      pt: 'Coreografia dinâmica de aerial pole em altura, musicalidade e giros de potência.',
    },
    thumbnail: '/img/Aerial Pole.png',
    featured: true,
  },
  {
    id: 'vid-2',
    dailymotionId: 'x9vkw18',
    title: {
      en: 'Aerial Straps Performance',
      es: 'Actuación en Correas Aéreas (Straps)',
      fr: 'Numéro Sangles Aériennes',
      pt: 'Apresentação em Faixas Aéreas',
    },
    discipline: 'Aerial Straps',
    duration: '4:10',
    description: {
      en: 'Strength planches, suspension rolls, and theatrical aerial artistry on straps.',
      es: 'Planchas de fuerza, rolls en suspensión y arte aéreo teatral en correas.',
      fr: 'Planches de force, vrilles en suspension et acrobatie théâtrale aux sangles.',
      pt: 'Pranchas de força, giros em suspensão e arte aérea cênica em faixas.',
    },
    thumbnail: '/img/Straps.png',
    featured: true,
  },
  {
    id: 'vid-3',
    dailymotionId: 'x9xchva',
    title: {
      en: 'Bathtub Aerial Straps - Greece',
      es: 'Straps en Bañera - ALAR Dinner Show Grecia',
      fr: 'Sangles Baignoire - ALAR Grèce',
      pt: 'Faixas na Banheira - ALAR Grécia',
    },
    discipline: 'Aerial Straps / Water',
    duration: '3:20',
    description: {
      en: 'Specialty dinner show aerial act merging water interaction with high-level straps acrobatics.',
      es: 'Acto especial para dinner show combinando interacción con agua y acrobacia de alto nivel.',
      fr: 'Numéro de cabaret mêlant jeu d’eau et haute voltige aux sangles.',
      pt: 'Ato especial para dinner show combinando água e acrobacia aérea de alto nível.',
    },
    thumbnail: '/img/Gallery/gallery4.png',
    featured: true,
  },
  {
    id: 'vid-4',
    dailymotionId: 'x9uoybm',
    title: {
      en: 'Corde Lisse (Aerial Rope) Solo',
      es: 'Solo en Cuerda Lisa (Corde Lisse)',
      fr: 'Solo Corde Lisse',
      pt: 'Solo em Corda Lisa',
    },
    discipline: 'Aerial Rope',
    duration: '4:05',
    description: {
      en: 'Classical French circus style Corde Lisse solo with fast tempo climbing and dynamic drops.',
      es: 'Solo de cuerda lisa de escuela clásica con ascensos rápidos y caídas dinámicas.',
      fr: 'Solo de corde lisse de style cirque contemporain avec montées rapides et chutes dynamiques.',
      pt: 'Solo de corda lisa clássico com subidas rápidas e quedas dinâmicas.',
    },
    thumbnail: '/img/rope.png',
  },
  {
    id: 'vid-5',
    dailymotionId: 'x9c3vra',
    title: {
      en: 'Flying Trapeze Compilation',
      es: 'Compilación de Trapecio Volante',
      fr: 'Compilation Trapèze Volant',
      pt: 'Compilação de Trapézio Voador',
    },
    discipline: 'Flying Trapeze',
    duration: '5:15',
    description: {
      en: 'Highlights from international tours in China, USA, France, and Club Med partnerships.',
      es: 'Momentos destacados de giras internacionales en China, EE.UU., Francia y Club Med.',
      fr: 'Extraits de tournées internationales en Chine, États-Unis, France et Club Med.',
      pt: 'Destaques de turnês internacionais na China, EUA, França e Club Med.',
    },
    thumbnail: '/img/trapeze.png',
  },
  {
    id: 'vid-6',
    dailymotionId: 'x9c2kei',
    title: {
      en: 'Ground Acts & Acro Duo',
      es: 'Actos de Suelo & Dúo Acrobático',
      fr: 'Numéros au Sol & Duo Acrobatique',
      pt: 'Atos de Chão & Duo Acrobático',
    },
    discipline: 'Acro Duo / Ground Pole',
    duration: '3:50',
    description: {
      en: 'Partner acrobatics, balance choreography, and ground Chinese pole showcases.',
      es: 'Acrobacia en pareja, coreografía de equilibrios y números de mástil chino en suelo.',
      fr: 'Portés acrobatiques, chorégraphie d’équilibre et mât chinois au sol.',
      pt: 'Acrobacia em dupla, coreografia de equilíbrio e mástil chinês no chão.',
    },
    thumbnail: '/img/Acro.png',
  },
  {
    id: 'vid-7',
    dailymotionId: 'x9c1t86',
    title: {
      en: 'LED & Fire Staff Manipulation',
      es: 'Manipulación de Fuego & Bastón LED',
      fr: 'Manipulation Feu & Bâton LED',
      pt: 'Manipulação de Fogo & Bastão LED',
    },
    discipline: 'Fire & LED',
    duration: '3:30',
    description: {
      en: 'Illuminated stage effects, spinning fire staff routines, and modern event entertainment.',
      es: 'Efectos escénicos luminosos, rutinas con fuego y entretenimiento para galas de lujo.',
      fr: 'Effets lumineux sur scène, manipulation de feu et spectacle pour soirées événementielles.',
      pt: 'Efeitos visuais luminosos, manipulação de fogo e espetáculos para galas exclusivas.',
    },
    thumbnail: '/img/Gallery/gallery6.png',
  },
];
