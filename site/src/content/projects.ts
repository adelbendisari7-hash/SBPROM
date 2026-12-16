import type { L } from "@/i18n/config";
import { phones, type Phone } from "./company";
import type { PhotoKey } from "./photos";

/*
  Projets SB Prom. Sources : publications Facebook (descriptifs FR/AR).
  Ne pas utiliser les anciens plans ou rendus 3D publiés sur Facebook.
*/

export type ProjectStatus = "construction" | "launch" | "delivered";

export type Typology = {
  code: "F2" | "F3" | "F4" | "F5";
  rooms: number;
  area: L;
};

export type Project = {
  slug: string;
  name: L;
  place: L;
  city: L;
  status: ProjectStatus;
  summary: L;
  intro: L[];
  cover?: PhotoKey;
  coverAlt?: L;
  facts: { label: L; value: L }[];
  typologies?: Typology[];
  shops?: { areas: number[]; note: L };
  amenities: L[];
  nearby?: L[];
  payment?: boolean;
  phones: Phone[];
  mapQuery: string;
  mapBbox?: string;
  gallery: { key: PhotoKey; alt: L }[];
  hasProgress?: boolean;
};

const kharroubaNearby: L[] = [
  { fr: "Plage", ar: "الشاطئ", en: "Beach" },
  { fr: "Tramway", ar: "الترامواي", en: "Tramway" },
  { fr: "Université", ar: "الجامعة", en: "University" },
  { fr: "École", ar: "مدرسة", en: "School" },
  { fr: "Mosquée", ar: "مسجد", en: "Mosque" },
  { fr: "Parc d'attractions Mostaland", ar: "حظيرة التسلية موستالند", en: "Mostaland amusement park" },
  { fr: "Station-service", ar: "محطة بنزين", en: "Petrol station" },
];

export const projects: Project[] = [
  {
    slug: "7-towers",
    name: { fr: "Résidence Les 7 Towers", ar: "إقامة \u20667 Towers\u2069", en: "Les 7 Towers" },
    place: { fr: "Kharrouba", ar: "خروبة", en: "Kharrouba" },
    city: { fr: "Mostaganem", ar: "مستغانم", en: "Mostaganem" },
    status: "construction",
    summary: {
      fr: "Des tours résidentielles face à la Méditerranée, en construction à Kharrouba",
      ar: "أبراج سكنية مطلة على البحر الأبيض المتوسط، قيد الإنجاز بخروبة",
      en: "Residential towers facing the Mediterranean, under construction in Kharrouba",
    },
    intro: [
      {
        fr: "Les 7 Towers sont notre projet en cours à Kharrouba, sur la façade maritime de Mostaganem. Les appartements haut standing s'ouvrent sur la mer et sur la ville, autour d'espaces verts et d'une salle de sport.",
        ar: "مشروع \u20667 Towers\u2069 هو مشروعنا الجاري بخروبة، على الواجهة البحرية لمستغانم. شقق راقية مطلة على البحر والمدينة، تحيط بها مساحات خضراء وقاعة رياضة.",
        en: "Les 7 Towers is our current project in Kharrouba, on the Mostaganem seafront. The high-end apartments look out over the sea and the city, around green spaces and a gym.",
      },
      {
        fr: "Le gros œuvre avance tour par tour. Nous publions régulièrement des photos du chantier : vous voyez votre futur logement prendre forme.",
        ar: "تتقدم الأشغال الكبرى برجًا بعد برج. ننشر صور الورشة بانتظام لتروا مسكنكم المستقبلي يأخذ شكله.",
        en: "Structural work moves forward tower by tower. We regularly publish site photos so you can watch your future home take shape.",
      },
    ],
    cover: "progress-052",
    coverAlt: {
      fr: "Les tours des 7 Towers en construction, avec les grues et la mer en arrière-plan",
      ar: "أبراج \u20667 Towers\u2069 قيد الإنجاز مع الرافعات والبحر في الخلفية",
      en: "The 7 Towers under construction, with cranes and the sea behind",
    },
    facts: [
      { label: { fr: "Statut", ar: "الحالة", en: "Status" }, value: { fr: "En construction", ar: "قيد الإنجاز", en: "Under construction" } },
      { label: { fr: "Lieu", ar: "الموقع", en: "Location" }, value: { fr: "Kharrouba, Mostaganem", ar: "خروبة، مستغانم", en: "Kharrouba, Mostaganem" } },
      { label: { fr: "Vue", ar: "الإطلالة", en: "View" }, value: { fr: "Mer et ville", ar: "البحر والمدينة", en: "Sea and city" } },
      { label: { fr: "Bureau de vente", ar: "مكتب البيع", en: "Sales office" }, value: { fr: "Sur le chantier", ar: "في الورشة", en: "On site" } },
    ],
    // TODO : typologies, surfaces, nombre de tours/étages/logements, date de livraison.
    amenities: [
      { fr: "Vue panoramique sur la mer", ar: "إطلالة بانورامية على البحر", en: "Panoramic sea view" },
      { fr: "Appartements haut standing", ar: "شقق راقية", en: "High-end apartments" },
      { fr: "Espaces verts", ar: "مساحات خضراء", en: "Green spaces" },
      { fr: "Salle de sport", ar: "قاعة رياضة", en: "Gym" },
    ],
    nearby: kharroubaNearby,
    payment: true,
    phones: [phones.main, phones.second],
    mapQuery: "Kharrouba, Mostaganem, Algérie",
    mapBbox: "0.080,35.925,0.160,35.975",
    gallery: [
      { key: "progress-000", alt: { fr: "Les tours en maçonnerie, vue depuis le sol", ar: "الأبراج في مرحلة البناء بالآجر", en: "The towers during brickwork, seen from the ground" } },
      { key: "progress-004", alt: { fr: "Façade d'une tour en briques", ar: "واجهة برج بالآجر", en: "A tower's brick façade" } },
      { key: "progress-053", alt: { fr: "Les tours et les grues face à la mer", ar: "الأبراج والرافعات أمام البحر", en: "The towers and cranes facing the sea" } },
      { key: "progress-045", alt: { fr: "Tour ronde en élévation, vue aérienne", ar: "برج دائري قيد البناء، منظر جوي", en: "The round tower rising, aerial view" } },
      { key: "progress-066", alt: { fr: "Vue aérienne du chantier et de la côte", ar: "منظر جوي للورشة والساحل", en: "Aerial view of the site and the coast" } },
      { key: "progress-040", alt: { fr: "Les tours en élévation au bord de la mer", ar: "الأبراج قيد البناء على شاطئ البحر", en: "The towers rising by the sea" } },
    ],
    hasProgress: true,
  },
  {
    slug: "el-amir",
    name: { fr: "Résidence El Amir", ar: "إقامة الأمير", en: "Résidence El Amir" },
    place: { fr: "Kharrouba", ar: "خروبة", en: "Kharrouba" },
    city: { fr: "Mostaganem", ar: "مستغانم", en: "Mostaganem" },
    status: "delivered",
    summary: {
      fr: "56 logements promotionnels et des locaux commerciaux, entre la RN11 et la mer",
      ar: "56 مسكنًا ترقويًا ومحلات تجارية، بين الطريق الوطني رقم 11 والبحر",
      en: "56 apartments and commercial units, between the RN11 road and the sea",
    },
    intro: [
      {
        fr: "La Résidence El Amir compte 56 logements promotionnels, au sein du programme de 420 logements de Kharrouba. Chaque appartement a deux façades : l'une sur la RN11, l'autre sur la mer.",
        ar: "تضم إقامة الأمير 56 مسكنًا ترقويًا ضمن برنامج 420 مسكنًا بخروبة. لكل شقة واجهتان: واحدة على الطريق الوطني رقم 11 وأخرى على البحر.",
        en: "Résidence El Amir has 56 apartments, part of the 420-home programme in Kharrouba. Every apartment has two façades: one on the RN11 road, the other on the sea.",
      },
      {
        fr: "Le rez-de-chaussée et le premier étage accueillent des locaux à usage commercial et administratif. La résidence est gardée, avec vidéosurveillance et visiophone, et le tramway passe au pied de l'immeuble.",
        ar: "يحتضن الطابق الأرضي والطابق الأول محلات للاستعمال التجاري والإداري. الإقامة محروسة ومجهزة بكاميرات المراقبة والهاتف المرئي، والترامواي يمر أمام العمارة.",
        en: "The ground and first floors hold commercial and office units. The residence is guarded, with CCTV and video intercom, and the tram stops at the foot of the building.",
      },
    ],
    cover: "elamir-112",
    coverAlt: {
      fr: "La façade de la Résidence El Amir, avec ses balcons, sous un ciel bleu",
      ar: "واجهة إقامة الأمير بشرفاتها تحت سماء زرقاء",
      en: "The façade of Résidence El Amir and its balconies under a blue sky",
    },
    facts: [
      { label: { fr: "Statut", ar: "الحالة", en: "Status" }, value: { fr: "Réalisée", ar: "منجزة", en: "Completed" } },
      { label: { fr: "Logements", ar: "المساكن", en: "Homes" }, value: { fr: "56 logements promotionnels", ar: "56 مسكنًا ترقويًا", en: "56 apartments" } },
      { label: { fr: "Par étage", ar: "في كل طابق", en: "Per floor" }, value: { fr: "4 appartements, double façade", ar: "4 شقق بواجهتين", en: "4 apartments, dual aspect" } },
      { label: { fr: "Lieu", ar: "الموقع", en: "Location" }, value: { fr: "Kharrouba, Mostaganem", ar: "خروبة، مستغانم", en: "Kharrouba, Mostaganem" } },
    ],
    typologies: [
      { code: "F3", rooms: 3, area: { fr: "111 m²", ar: "111 م²", en: "111 m²" } },
      { code: "F4", rooms: 4, area: { fr: "134 m²", ar: "134 م²", en: "134 m²" } },
    ],
    shops: {
      areas: [119, 124, 137, 211, 261, 265],
      note: {
        fr: "Locaux à deux ou trois façades, au rez-de-chaussée et au premier étage, pour un usage commercial ou administratif.",
        ar: "محلات بواجهتين أو ثلاث واجهات في الطابق الأرضي والطابق الأول، للاستعمال التجاري أو الإداري.",
        en: "Units with two or three frontages, on the ground and first floors, for retail or office use.",
      },
    },
    amenities: [
      { fr: "Résidence gardée, vidéosurveillance et visiophone", ar: "إقامة محروسة، كاميرات مراقبة وهاتف مرئي", en: "Guarded residence, CCTV and video intercom" },
      { fr: "Deux niveaux de parking en sous-sol", ar: "طابقان تحت أرضيان لركن السيارات", en: "Two levels of underground parking" },
      { fr: "Deux ascenseurs haut de gamme", ar: "مصعدان من النوع الرفيع", en: "Two high-end lifts" },
      { fr: "Cuisine équipée", ar: "مطبخ مجهز", en: "Fitted kitchen" },
      { fr: "Chauffage central", ar: "تدفئة مركزية", en: "Central heating" },
      { fr: "Double vitrage à isolation phonique", ar: "نوافذ زجاجية مزدوجة عازلة للصوت", en: "Sound-insulating double glazing" },
      { fr: "Deux salles de bain par appartement, avec chauffe-eau et sèche-linge", ar: "حمامان في كل شقة مجهزان بسخان مائي ومجفف للملابس", en: "Two bathrooms per apartment, with water heater and dryer" },
      { fr: "Portes modernes, revêtements et peintures de qualité", ar: "أبواب عصرية، أرضيات وطلاء عالي الجودة", en: "Modern doors, quality flooring and paintwork" },
      { fr: "Cloisons intérieures en BA13", ar: "ديكور داخلي للغرف بتقنية BA13", en: "BA13 plasterboard partitions" },
      { fr: "Aire de jeux et espaces verts", ar: "مكان تسلية للأطفال ومساحات خضراء", en: "Playground and green spaces" },
    ],
    nearby: kharroubaNearby,
    payment: true,
    phones: [phones.main, phones.second],
    mapQuery: "Kharrouba, Mostaganem, Algérie",
    mapBbox: "0.080,35.925,0.160,35.975",
    gallery: [
      { key: "elamir-093", alt: { fr: "Le tramway au pied de la Résidence El Amir", ar: "الترامواي أمام إقامة الأمير", en: "The tram at the foot of Résidence El Amir" } },
      { key: "elamir-060", alt: { fr: "Local commercial livré, avec rangements intégrés", ar: "محل تجاري منجز برفوف مدمجة", en: "A finished commercial unit with built-in shelving" } },
      { key: "elamir-062", alt: { fr: "L'entrée de la résidence et ses vitrines commerciales", ar: "مدخل الإقامة وواجهات المحلات", en: "The residence entrance and its shopfronts" } },
      { key: "elamir-079", alt: { fr: "Une pièce d'appartement livrée", ar: "غرفة في شقة منجزة", en: "A room in a finished apartment" } },
      { key: "elamir-057", alt: { fr: "Un local commercial fini, ouvert sur la mer", ar: "محل تجاري منجز مطل على البحر", en: "A finished commercial unit facing the sea" } },
      { key: "elamir-061", alt: { fr: "Plateau commercial lumineux avec baies vitrées", ar: "فضاء تجاري مضيء بواجهات زجاجية", en: "A bright commercial floor with large windows" } },
    ],
  },
  {
    slug: "azur",
    name: { fr: "Résidence Azur", ar: "إقامة أزور", en: "Résidence Azur" },
    place: { fr: "Médiouni", ar: "المديوني", en: "Médiouni" },
    city: { fr: "Oran", ar: "وهران", en: "Oran" },
    status: "launch",
    summary: {
      fr: "Appartements haut standing du F2 au F4, dans un quartier calme de Médiouni",
      ar: "شقق راقية من F2 إلى F4، في حي هادئ بالمديوني",
      en: "High-end apartments from F2 to F4, in a quiet part of Médiouni",
    },
    intro: [
      {
        fr: "La Résidence Azur est notre nouveau projet à Oran, rue Sidi Hasni à Médiouni : un quartier calme, proche de toutes les commodités.",
        ar: "إقامة أزور هي مشروعنا الجديد بوهران، شارع سيدي حسني بالمديوني: حي هادئ وقريب من كل المرافق.",
        en: "Résidence Azur is our new project in Oran, on Rue Sidi Hasni in Médiouni: a quiet neighbourhood close to everything you need.",
      },
      {
        fr: "Elle propose des appartements du F2 au F4 et des espaces commerciaux, avec parking privé en sous-sol et espace vert aménagé.",
        ar: "تقترح شققًا من F2 إلى F4 ومساحات تجارية، مع موقف خاص تحت أرضي ومساحة خضراء مهيأة.",
        en: "It offers F2 to F4 apartments and commercial space, with private underground parking and a landscaped garden.",
      },
    ],
    facts: [
      { label: { fr: "Statut", ar: "الحالة", en: "Status" }, value: { fr: "Lancement", ar: "انطلاق المشروع", en: "Launching" } },
      { label: { fr: "Adresse", ar: "العنوان", en: "Address" }, value: { fr: "Rue Sidi Hasni, Médiouni", ar: "شارع سيدي حسني، المديوني", en: "Rue Sidi Hasni, Médiouni" } },
      { label: { fr: "Ville", ar: "المدينة", en: "City" }, value: { fr: "Oran", ar: "وهران", en: "Oran" } },
      { label: { fr: "Appartements", ar: "الشقق", en: "Apartments" }, value: { fr: "F2, F3 et F4", ar: "F2 وF3 وF4", en: "F2, F3 and F4" } },
    ],
    typologies: [
      { code: "F2", rooms: 2, area: { fr: "59,04 m²", ar: "59,04 م²", en: "59.04 m²" } },
      { code: "F3", rooms: 3, area: { fr: "92,88 à 108,58 m²", ar: "من 92,88 إلى 108,58 م²", en: "92.88 to 108.58 m²" } },
      { code: "F4", rooms: 4, area: { fr: "117,30 à 132 m²", ar: "من 117,30 إلى 132 م²", en: "117.30 to 132 m²" } },
    ],
    amenities: [
      { fr: "Chauffage central", ar: "تدفئة مركزية", en: "Central heating" },
      { fr: "Ascenseur", ar: "مصعد", en: "Lift" },
      { fr: "Vidéosurveillance", ar: "كاميرات مراقبة", en: "CCTV" },
      { fr: "Parking privé en sous-sol", ar: "موقف خاص تحت أرضي", en: "Private underground parking" },
      { fr: "Espace vert aménagé", ar: "مساحة خضراء مهيأة", en: "Landscaped garden" },
      { fr: "Aire de jeux pour enfants", ar: "فضاء ألعاب للأطفال", en: "Children's playground" },
      { fr: "Cuisine semi-équipée", ar: "مطبخ شبه مجهز", en: "Part-fitted kitchen" },
      { fr: "Espaces commerciaux", ar: "مساحات تجارية", en: "Commercial space" },
    ],
    payment: false,
    phones: [phones.oran, phones.main],
    mapQuery: "Rue Sidi Hasni, Médiouni, Oran, Algérie",
    mapBbox: "-0.660,35.690,-0.590,35.725",
    gallery: [],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Réalisation livrée, mise en avant comme preuve de livraison. */
export const delivered420 = {
  title: { fr: "Programme de 420 logements, Kharrouba", ar: "برنامج 420 مسكنًا، خروبة", en: "420-home programme, Kharrouba" } as L,
  body: {
    fr: "En juillet 2023, nous avons remis les clés de la première tranche du programme de 420 logements promotionnels de Kharrouba à nos acquéreurs.",
    ar: "في جويلية 2023، سلّمنا مفاتيح الشطر الأول من برنامج 420 مسكنًا ترقويًا بخروبة لزبائننا.",
    en: "In July 2023, we handed over the keys to the first phase of the 420-home programme in Kharrouba to our buyers.",
  } as L,
  photo: "elamir-078" as PhotoKey,
  photoAlt: {
    fr: "Le hall d'entrée de la résidence, décoré pour l'accueil des acquéreurs",
    ar: "مدخل الإقامة مزيّن لاستقبال المقتنين",
    en: "The residence lobby, decorated to welcome buyers",
  } as L,
};
