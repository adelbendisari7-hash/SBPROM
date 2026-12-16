import type { L } from "@/i18n/config";

/*
  Guides (référencement + confiance). Faits tirés de sources publiques citées en bas de chaque guide.
  TODO (A-FAIRE.md) : faire relire par SB Prom et, pour la partie juridique, par un notaire.
*/

export type GuideSection = { h: L; p?: L[]; list?: L[] };
export type Guide = {
  slug: string;
  title: L;
  description: L;
  readMin: number;
  sections: GuideSection[];
  sources: { label: string; url: string }[];
  links?: { href: string; label: L }[];
};

export const guides: Guide[] = [
  {
    slug: "acheter-sur-plan-algerie",
    title: {
      fr: "Acheter un appartement sur plan en Algérie : étapes et garanties",
      ar: "شراء شقة على التصاميم في الجزائر: المراحل والضمانات",
      en: "Buying an off-plan apartment in Algeria: steps and guarantees",
    },
    description: {
      fr: "Contrat de vente sur plan, garantie FGCMPI, documents à demander et versements : ce qu'il faut vérifier avant de réserver",
      ar: "عقد البيع على التصاميم، ضمان صندوق الضمان والكفالة المتبادلة، الوثائق والدفعات: ما يجب التحقق منه قبل الحجز",
      en: "Off-plan contract, FGCMPI guarantee, documents to ask for and payments: what to check before you reserve",
    },
    readMin: 4,
    sections: [
      {
        h: { fr: "Ce qu'est la vente sur plan", ar: "ما هو البيع على التصاميم", en: "What an off-plan sale is" },
        p: [
          {
            fr: "La vente sur plan (VSP) permet d'acheter un logement avant la fin de sa construction. Vous payez par tranches, au fil de l'avancement des travaux. En Algérie, l'activité de promotion immobilière est encadrée par la loi n° 11-04 du 17 février 2011.",
            ar: "يسمح البيع على التصاميم بشراء مسكن قبل انتهاء بنائه، وتُدفع الأقساط حسب تقدم الأشغال. في الجزائر، ينظم القانون رقم 11-04 المؤرخ في 17 فبراير 2011 نشاط الترقية العقارية.",
            en: "An off-plan sale (VSP) lets you buy a home before it is finished. You pay in instalments as construction progresses. In Algeria, property development is governed by Law No. 11-04 of 17 February 2011.",
          },
        ],
      },
      {
        h: { fr: "Les documents à demander", ar: "الوثائق التي يجب طلبها", en: "Documents to ask for" },
        list: [
          { fr: "Le permis de construire du projet", ar: "رخصة البناء الخاصة بالمشروع", en: "The project's building permit" },
          { fr: "L'agrément du promoteur immobilier", ar: "اعتماد المرقي العقاري", en: "The developer's licence" },
          {
            fr: "L'attestation de garantie du FGCMPI propre au projet",
            ar: "شهادة ضمان صندوق الضمان والكفالة المتبادلة الخاصة بالمشروع",
            en: "The FGCMPI guarantee certificate for the project",
          },
          {
            fr: "Le projet de contrat de vente sur plan et l'échéancier des versements",
            ar: "مشروع عقد البيع على التصاميم وجدول الدفعات",
            en: "The draft off-plan contract and the payment schedule",
          },
        ],
      },
      {
        h: { fr: "Un contrat chez le notaire, pas une simple promesse", ar: "عقد عند الموثق وليس مجرد وعد", en: "A notarised contract, not just a promise" },
        p: [
          {
            fr: "Les guides destinés aux acheteurs recommandent de signer un contrat de vente sur plan chez le notaire. Une simple promesse de vente protège beaucoup moins l'acquéreur si le chantier s'arrête.",
            ar: "تنصح الأدلة الموجهة للمشترين بإمضاء عقد البيع على التصاميم عند الموثق. فمجرد وعد بالبيع يحمي المشتري أقل بكثير إذا توقفت الورشة.",
            en: "Buyer guides recommend signing an off-plan sale contract at a notary. A simple promise to sell protects the buyer much less if construction stops.",
          },
        ],
      },
      {
        h: { fr: "Le rôle du FGCMPI", ar: "دور صندوق الضمان والكفالة المتبادلة", en: "What the FGCMPI does" },
        p: [
          {
            fr: "Le Fonds de garantie et de caution mutuelle de la promotion immobilière garantit le remboursement des avances versées par les acquéreurs en cas de défaillance du promoteur. La garantie porte sur les montants déclarés : le prix inscrit dans l'acte doit être le prix réel.",
            ar: "يضمن صندوق الضمان والكفالة المتبادلة في الترقية العقارية تعويض التسبيقات التي دفعها المشترون في حال عجز المرقي. ويُحسب الضمان على المبالغ المصرح بها، لذا يجب أن يكون السعر المدون في العقد هو السعر الحقيقي.",
            en: "The property development guarantee fund (FGCMPI) guarantees the refund of advances paid by buyers if the developer defaults. The guarantee covers declared amounts, so the price written in the deed should be the real price.",
          },
        ],
      },
      {
        h: { fr: "Les versements", ar: "الدفعات", en: "Payments" },
        p: [
          {
            fr: "Les versements suivent les étapes du chantier, selon l'échéancier du contrat. Payez par virement bancaire, gardez chaque justificatif et comparez l'appel de fonds avec l'avancement réel : nous publions des photos datées du chantier pour cela.",
            ar: "تتبع الدفعات مراحل الورشة حسب جدول العقد. ادفعوا عن طريق التحويل البنكي، واحتفظوا بكل وصل، وقارنوا كل طلب دفع بالتقدم الفعلي: ننشر صورًا مؤرخة للورشة لهذا الغرض.",
            en: "Payments follow construction stages, according to the contract schedule. Pay by bank transfer, keep every receipt and compare each payment call with real progress: we publish dated site photos for exactly that.",
          },
        ],
      },
    ],
    sources: [
      { label: "Loi n° 11-04 du 17 février 2011 (FAOLEX)", url: "https://faolex.fao.org/docs/pdf/alg135543.pdf" },
      { label: "Fonds de garantie et de caution mutuelle de la promotion immobilière", url: "https://fgcmpi.org.dz/" },
      { label: "Zoom Algérie : vente sur plan, garanties et risques", url: "https://zoomalgerie.com/vente-sur-plan-algerie-vsp-garanties-risques/" },
      { label: "TSA : les promoteurs immobiliers privés", url: "https://www.tsa-algerie.com/algerie-le-jeu-trouble-des-promoteurs-immobiliers-prives/" },
    ],
    links: [{ href: "/avancement", label: { fr: "Voir les photos du chantier", ar: "صور الورشة", en: "See the site photos" } }],
  },
  {
    slug: "credit-immobilier-taux-bonifie",
    title: {
      fr: "Crédit immobilier à taux bonifié : 1 % ou 3 %, comment ça marche",
      ar: "القرض العقاري بنسبة مدعمة: 1% أو 3%، كيف يعمل",
      en: "Subsidised home loans in Algeria: 1% or 3%, how it works",
    },
    description: {
      fr: "Le barème du crédit bonifié selon votre revenu, les banques qui le proposent et comment estimer votre budget",
      ar: "سلم القرض المدعم حسب دخلكم، البنوك التي تقترحه، وكيف تقدّرون ميزانيتكم",
      en: "The subsidised-loan scale by income, the banks that offer it and how to estimate your budget",
    },
    readMin: 3,
    sections: [
      {
        h: { fr: "Le principe", ar: "المبدأ", en: "How it works" },
        p: [
          {
            fr: "La banque prête à son taux habituel et le Trésor public prend en charge une partie des intérêts. Vous remboursez à un taux réduit, fixe sur toute la durée du prêt.",
            ar: "يُقرض البنك بنسبته المعتادة وتتحمل الخزينة العمومية جزءًا من الفوائد، فتسددون بنسبة مخفضة وثابتة طوال مدة القرض.",
            en: "The bank lends at its usual rate and the Treasury covers part of the interest. You repay at a reduced rate, fixed for the whole loan.",
          },
        ],
      },
      {
        h: { fr: "Le barème selon le revenu", ar: "السلم حسب الدخل", en: "The scale by income" },
        list: [
          {
            fr: "1 % pour un revenu jusqu'à 6 fois le SNMG, soit 144 000 DA par mois",
            ar: "1% لدخل يصل إلى 6 أضعاف الأجر الوطني الأدنى المضمون، أي 144 000 دج شهريًا",
            en: "1% for income up to 6 times the minimum wage, i.e. 144,000 DZD a month",
          },
          {
            fr: "3 % pour un revenu jusqu'à 12 fois le SNMG, soit 288 000 DA par mois",
            ar: "3% لدخل يصل إلى 12 ضعفًا، أي 288 000 دج شهريًا",
            en: "3% for income up to 12 times the minimum wage, i.e. 288,000 DZD a month",
          },
          {
            fr: "Au-delà, le taux bancaire classique, autour de 5 à 7 % selon la banque",
            ar: "بعد ذلك، النسبة البنكية العادية بين 5 و7% تقريبًا حسب البنك",
            en: "Above that, the standard bank rate, around 5 to 7% depending on the bank",
          },
        ],
        p: [
          {
            fr: "Ces seuils reposent sur un SNMG de 24 000 DA. Vérifiez les conditions exactes auprès de votre banque.",
            ar: "تعتمد هذه الحدود على أجر وطني أدنى مضمون قدره 24 000 دج. تحققوا من الشروط الدقيقة لدى بنككم.",
            en: "These thresholds use a minimum wage of 24,000 DZD. Check the exact conditions with your bank.",
          },
        ],
      },
      {
        h: { fr: "Quelles banques", ar: "أي بنوك", en: "Which banks" },
        p: [
          {
            fr: "Les banques publiques comme la CNEP proposent ces crédits, et des banques privées aussi : Société Générale Algérie annonce un financement en vente sur plan à 1 % ou 3 % selon l'éligibilité, sur une durée allant jusqu'à 30 ans.",
            ar: "تقترح البنوك العمومية مثل الصندوق الوطني للتوفير والاحتياط هذه القروض، وكذلك بنوك خاصة: يعلن بنك سوسيتي جنرال الجزائر عن تمويل البيع على التصاميم بنسبة 1% أو 3% حسب الأهلية، لمدة تصل إلى 30 سنة.",
            en: "Public banks such as CNEP offer these loans, and so do private banks: Société Générale Algérie advertises off-plan financing at 1% or 3% depending on eligibility, for up to 30 years.",
          },
        ],
      },
      {
        h: { fr: "Estimer votre budget", ar: "تقدير ميزانيتكم", en: "Estimate your budget" },
        p: [
          {
            fr: "Notre calculateur part de votre revenu et propose le taux du barème. Pour la Résidence El Amir, la réservation se fait avec 50 % du prix et le reste par crédit bancaire.",
            ar: "تنطلق حاسبتنا من دخلكم وتقترح النسبة حسب السلم. بالنسبة لإقامة الأمير، يتم الحجز بدفع 50% من السعر والباقي بقرض بنكي.",
            en: "Our calculator starts from your income and suggests the rate from the scale. For Résidence El Amir, you reserve with 50% of the price and finance the rest with a bank loan.",
          },
        ],
      },
    ],
    sources: [
      { label: "Logement Algérie : crédit à taux bonifié", url: "https://www.logement-algerie.com/credit-immobilier/taux-bonifie/" },
      { label: "Société Générale Algérie : prêts immobiliers", url: "https://particuliers.societegenerale.dz/fr/emprunter/prets-immobiliers/" },
      { label: "APS : crédit CNEP à taux bonifié", url: "https://www.aps.dz/fr/economie/banque-et-finances/mjeevk0s-la-cnep-banque-lance-un-credit-aux-souscripteurs-avec-un-taux-bonifie" },
    ],
    links: [{ href: "/financement", label: { fr: "Ouvrir le calculateur", ar: "افتحوا الحاسبة", en: "Open the calculator" } }],
  },
  {
    slug: "vivre-a-kharrouba",
    title: {
      fr: "Vivre à Kharrouba, sur la côte de Mostaganem",
      ar: "العيش في خروبة على ساحل مستغانم",
      en: "Living in Kharrouba, on the Mostaganem coast",
    },
    description: {
      fr: "Tramway, université, plage et loisirs : le quartier où nous construisons les 7 Towers",
      ar: "الترامواي، الجامعة، الشاطئ والترفيه: الحي الذي نبني فيه 7 Towers",
      en: "Tramway, university, beach and leisure: the area where we are building Les 7 Towers",
    },
    readMin: 3,
    sections: [
      {
        h: { fr: "Où se trouve Kharrouba", ar: "أين تقع خروبة", en: "Where Kharrouba is" },
        p: [
          {
            fr: "Kharrouba s'étend à l'est de Mostaganem, entre la route nationale 11 et la mer. C'est un quartier qui se construit vite, avec la mer d'un côté et la ville de l'autre.",
            ar: "تمتد خروبة شرق مستغانم، بين الطريق الوطني رقم 11 والبحر. إنه حي ينمو بسرعة، البحر من جهة والمدينة من جهة أخرى.",
            en: "Kharrouba lies east of Mostaganem, between national road 11 and the sea. It is a fast-growing area, with the sea on one side and the city on the other.",
          },
        ],
      },
      {
        h: { fr: "Le tramway", ar: "الترامواي", en: "The tramway" },
        p: [
          {
            fr: "Le tramway de Mostaganem est en service depuis le 18 février 2023. Sa ligne principale relie Salamandre à Kharrouba et dessert l'université Abdelhamid Ibn Badis. À la Résidence El Amir, le tram passe au pied de l'immeuble.",
            ar: "يعمل ترامواي مستغانم منذ 18 فبراير 2023. يربط خطه الرئيسي صلامندر بخروبة ويخدم جامعة عبد الحميد بن باديس. وفي إقامة الأمير، يمر الترامواي أمام العمارة.",
            en: "The Mostaganem tramway has been running since 18 February 2023. Its main line links Salamandre to Kharrouba and serves Abdelhamid Ibn Badis University. At Résidence El Amir, the tram stops at the foot of the building.",
          },
        ],
      },
      {
        h: { fr: "Loisirs et vie de famille", ar: "الترفيه والحياة العائلية", en: "Leisure and family life" },
        list: [
          { fr: "La plage, face à nos résidences", ar: "الشاطئ أمام إقاماتنا", en: "The beach, facing our residences" },
          {
            fr: "Le parc d'attractions Mostaland, le long de la RN11 vers Kharrouba",
            ar: "حظيرة التسلية موستالند على طول الطريق الوطني 11 نحو خروبة",
            en: "Mostaland amusement park, along the RN11 towards Kharrouba",
          },
          { fr: "Écoles et mosquée à proximité", ar: "مدارس ومسجد بالقرب", en: "Schools and a mosque nearby" },
        ],
      },
      {
        h: { fr: "Nos résidences à Kharrouba", ar: "إقاماتنا في خروبة", en: "Our residences in Kharrouba" },
        p: [
          {
            fr: "La Résidence El Amir est livrée et habitée. Les 7 Towers sont en construction face à la mer : notre bureau de vente est sur le chantier.",
            ar: "إقامة الأمير منجزة ومأهولة، و7 Towers قيد الإنجاز أمام البحر، ومكتب البيع موجود في الورشة.",
            en: "Résidence El Amir is completed and lived in. Les 7 Towers is under construction facing the sea, and our sales office is on site.",
          },
        ],
      },
    ],
    sources: [
      { label: "Alstom : mise en service du tramway de Mostaganem", url: "https://www.alstom.com/fr/press-releases-news/2023/2/le-tramway-de-la-ligne-de-mostaganem-en-algerie-est-entre-en-service-commercial" },
      { label: "Wikipédia : tramway de Mostaganem", url: "https://en.wikipedia.org/wiki/Mostaganem_tramway" },
      { label: "TSA : découverte de Mostaland", url: "https://www.tsa-algerie.com/decouverte-mostaland-sensations-garanties/" },
    ],
    links: [{ href: "/projets/7-towers", label: { fr: "Découvrir les 7 Towers", ar: "اكتشفوا 7 Towers", en: "Discover Les 7 Towers" } }],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
