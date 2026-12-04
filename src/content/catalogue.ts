/**
 * IYC Demo Center — single source of truth for the showcase catalogue.
 *
 * Every page (home, showcase index, detail pages, services, sitemap of routes)
 * is generated from this array. To add an approved screenshot or launch URL,
 * edit ONLY the `preview` / `launch` block of the relevant item — see
 * docs/CATALOGUE.md for the exact procedure and the validation rules.
 *
 * Release defaults (do not change without owner approval):
 *   preview.src = null, preview.approved = false
 *   launch.url  = null, launch.publicLaunchApproved = false
 *
 * D01–D09 show owner-instructed thumbnails (screenshots of the concept demo
 * sites; provenance and hashes in docs/MEDIA_PROVENANCE.json). D08 was
 * recaptured on 2026-12-04 after the ORRERY → QUIRELL rename. P01–P03 keep
 * the placeholder.
 * Every launch gate stays closed.
 *
 * All entries are self-initiated concepts or demo editions by IYC, not client
 * engagements. Feature descriptions summarise the owner's catalogue brief and
 * must be checked against each demo before public release.
 */
import type { CatalogueItem, LaunchConfig, Localized, MediaDisclosure, PreviewMedia } from './types.ts';

/** Default: no image yet — the original "preview unavailable" graphic is shown. */
const PREVIEW_PENDING: PreviewMedia = {
  src: null,
  width: 1600,
  height: 1000,
  alt: { en: '', ar: '' },
  approved: false,
};

/** Approval record for the D01–D09 thumbnails. Does not release the hub or any demo. */
const MEDIA_APPROVAL =
  'Owner instruction 2026-12-01 (Demo Center content integration): show in the owner-review preview. Public release remains gated; see docs/MEDIA_PROVENANCE.json.';

/**
 * A 16:10 thumbnail at /media/showcase/<slug>/thumbnail-{480w,720w,960w,1200w,1440w}.webp.
 * `provisional`: a pending correction to that demo may supersede the image.
 */
function thumbnail(slug: string, disclosure: MediaDisclosure, alt: Localized, provisional = false): PreviewMedia {
  return {
    src: `/media/showcase/${slug}/thumbnail-1440w.webp`,
    width: 1440,
    height: 900,
    variants: [480, 720, 960, 1200].map((width) => ({ src: `/media/showcase/${slug}/thumbnail-${width}w.webp`, width })),
    alt,
    disclosure,
    provisional,
    approved: true,
    approvalReference: MEDIA_APPROVAL,
  };
}

/** Default: no launch link — an honest, non-clickable status is shown. */
const LAUNCH_NOT_RELEASED: LaunchConfig = {
  url: null,
  publicLaunchApproved: false,
};

export const CATALOGUE: readonly CatalogueItem[] = [
  {
    code: 'D01',
    slug: 'ilvane',
    name: { en: 'ILVANE', ar: 'ILVANE' },
    category: 'premium-websites',
    status: 'demo-edition',
    featured: true,
    sector: { en: 'Luxury fragrance commerce', ar: 'تجارة العطور الفاخرة' },
    summary: {
      en: 'An e-commerce concept for a luxury fragrance house: curated collections, a rule-based fragrance finder and a 3D vessel studio.',
      ar: 'مفهوم متجر إلكتروني لدار عطور فاخرة: مجموعات مختارة، ودليل لاختيار العطر قائم على قواعد، واستوديو ثلاثي الأبعاد للقارورة.',
    },
    context: {
      en: 'Fragrance is hard to sell online because customers cannot smell it. ILVANE explores how a premium house could replace the in-store consultation with storytelling, guided choice and close product inspection, while keeping the path to purchase short.',
      ar: 'يصعب بيع العطور عبر الإنترنت لأن العميل لا يستطيع شمّها. يستكشف ILVANE كيف يمكن لدار عطور راقية أن تعوّض الاستشارة داخل المتجر بالسرد القصصي والاختيار الموجَّه والمعاينة الدقيقة للمنتج، مع إبقاء مسار الشراء قصيرًا.',
    },
    features: {
      en: [
        'Collection pages with editorial product storytelling',
        'Scent finder driven by fixed, transparent rules — not AI',
        'Shopping bag demonstration without a real checkout',
        'Vessel studio: an interactive 3D view of the bottle',
      ],
      ar: [
        'صفحات مجموعات تعرض المنتجات بأسلوب تحريري قصصي',
        'دليل لاختيار العطر يعمل بقواعد ثابتة وواضحة، لا بالذكاء الاصطناعي',
        'حقيبة تسوّق توضيحية من دون إتمام شراء فعلي',
        'استوديو القارورة: عرض تفاعلي ثلاثي الأبعاد للقارورة',
      ],
    },
    journey: {
      en: [
        'Enter through a collection story',
        'Answer a few finder questions to narrow the choice',
        'Inspect the bottle in the 3D vessel studio',
        'Add a fragrance to the demonstration bag and review it',
      ],
      ar: [
        'الدخول عبر قصة إحدى المجموعات',
        'الإجابة عن بضعة أسئلة في الدليل لتضييق الخيارات',
        'معاينة القارورة في استوديو القارورة ثلاثي الأبعاد',
        'إضافة عطر إلى الحقيبة التوضيحية ومراجعتها',
      ],
    },
    caveats: {
      en: [
        'ILVANE is a concept brand created for demonstration.',
        'No payments, orders or deliveries are processed.',
        'The scent finder uses predefined rules; it does not use AI.',
        'The home-page hero is an AI-generated editorial image, labelled on the site: an interpretation, not the exact ILVANE vessel.',
      ],
      ar: [
        'ILVANE علامة تجارية مفاهيمية أُنشئت لأغراض العرض.',
        'لا تتم معالجة أي مدفوعات أو طلبات أو عمليات توصيل.',
        'يعتمد دليل اختيار العطر على قواعد محددة مسبقًا، ولا يستخدم الذكاء الاصطناعي.',
        'الصورة الرئيسية في الصفحة الأولى صورة تحريرية مولَّدة بالذكاء الاصطناعي وموسومة على الموقع، وهي تفسير فني وليست قارورة ILVANE كما هي بالضبط.',
      ],
    },
    keywords: {
      en: ['perfume', 'fragrance', 'e-commerce', 'online store', 'product viewer', 'beauty'],
      ar: ['عطر', 'عطور', 'متجر إلكتروني', 'تسوق', 'عارض منتج', 'جمال'],
    },
    preview: thumbnail(
      'ilvane',
      'ai-editorial',
      {
        en: "ILVANE concept fragrance website, home page: an AI-generated editorial image of three glass perfume bottles on travertine blocks in warm light, beside the headline \"Three hours, kept in glass.\"",
        ar: "الصفحة الرئيسية لموقع العطور المفاهيمي ILVANE: صورة تحريرية مولَّدة بالذكاء الاصطناعي لثلاث قوارير عطر زجاجية على كتل من الترافرتين في ضوء دافئ، بجانب العنوان الإنجليزي \"Three hours, kept in glass.\"",
      },
    ),
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'D02',
    slug: 'ostrel',
    name: { en: 'OSTREL', ar: 'OSTREL' },
    category: 'premium-websites',
    status: 'demo-edition',
    featured: false,
    sector: { en: 'Automotive brand', ar: 'علامة سيارات' },
    summary: {
      en: 'A brand site concept for a car maker, built around the ARC-01 study model, a 3D configurator and a guided showroom journey.',
      ar: 'مفهوم موقع لعلامة سيارات يتمحور حول نموذج الدراسة ARC-01، مع أداة تهيئة ثلاثية الأبعاد ورحلة موجَّهة داخل صالة العرض.',
    },
    context: {
      en: 'Car buyers research for weeks before they visit a dealer. OSTREL shows how a brand site can carry that research — understanding the range, shaping a specification and previewing the showroom visit — in one coherent experience.',
      ar: 'يقضي مشترو السيارات أسابيع في البحث قبل زيارة الوكيل. يوضح OSTREL كيف يمكن لموقع العلامة أن يحتضن هذه المرحلة — فهم التشكيلة، وتحديد المواصفات، والتمهيد لزيارة صالة العرض — ضمن تجربة واحدة متكاملة.',
    },
    features: {
      en: [
        'ARC-01 model page and design studies',
        '3D configurator for paint, wheels, trim and lighting',
        'Guided showroom journey',
      ],
      ar: ['صفحة الطراز ARC-01 ودراسات تصميمية', 'أداة تهيئة ثلاثية الأبعاد للطلاء والعجلات والتشطيبات والإضاءة', 'رحلة موجَّهة داخل صالة العرض'],
    },
    journey: {
      en: [
        'Browse the model range',
        'Choose a model and open the configurator',
        'Shape the specification visually',
        'Continue into the showroom journey',
      ],
      ar: ['تصفّح تشكيلة الطرازات', 'اختيار طراز وفتح أداة التهيئة', 'تشكيل المواصفات بصريًا', 'متابعة الرحلة داخل صالة العرض'],
    },
    caveats: {
      en: [
        'OSTREL is a concept brand and is not affiliated with any vehicle manufacturer.',
        'The configurator is visual only: no prices, orders, financing or dealer bookings.',
        'Vehicle images are computer renders of a digital study model. AI-generated campaign images on the site are captioned and show a different car, not ARC-01.',
      ],
      ar: [
        'OSTREL علامة مفاهيمية لا ترتبط بأي شركة لتصنيع السيارات.',
        'أداة التهيئة بصرية فقط: لا أسعار ولا طلبات ولا تمويل ولا حجوزات لدى الوكلاء.',
        'صور السيارة تصاميم حاسوبية لنموذج دراسة رقمي. أما صور الحملة المولَّدة بالذكاء الاصطناعي على الموقع فموسومة وتُظهر سيارة مختلفة، وليست ARC-01.',
      ],
    },
    keywords: {
      en: ['car', 'cars', 'vehicle', 'automotive', 'configurator', 'dealer', 'showroom'],
      ar: ['سيارة', 'سيارات', 'مركبة', 'صالة عرض', 'وكيل'],
    },
    preview: thumbnail(
      'ostrel',
      'concept-screenshot',
      {
        en: "OSTREL concept car website, home page: a computer render of the ARC-01 two-seat coupé study model under a single line of light, with the title \"ARC—01\".",
        ar: "الصفحة الرئيسية لموقع السيارات المفاهيمي OSTREL: صورة حاسوبية لنموذج دراسة الكوبيه ARC-01 بمقعدين تحت خط ضوء واحد، مع العنوان \"ARC—01\".",
      },
    ),
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'D03',
    slug: 'nawra',
    name: { en: 'NAWRA', ar: 'NAWRA' },
    category: 'premium-websites',
    status: 'demo-edition',
    featured: false,
    sector: { en: 'Architecture studio', ar: 'استوديو هندسة معمارية' },
    summary: {
      en: 'A portfolio concept for an architecture studio, with a 3D villa explorer, readable floor plans and a structured brief planner.',
      ar: 'مفهوم موقع أعمال لاستوديو معماري يضم مستكشفًا ثلاثي الأبعاد لفيلا، ومخططات طوابق سهلة القراءة، وأداة منظَّمة لإعداد موجز المشروع.',
    },
    context: {
      en: "Architecture clients need to trust a studio's thinking before the first meeting. NAWRA presents projects as spatial stories and helps prospective clients organise their own requirements before they get in touch.",
      ar: 'يحتاج عملاء العمارة إلى الثقة بفكر الاستوديو قبل الاجتماع الأول. يقدّم NAWRA المشاريع كقصص مكانية، ويساعد العملاء المحتملين على تنظيم متطلباتهم قبل التواصل.',
    },
    features: {
      en: [
        'Project portfolio with spatial storytelling',
        'Villa Rawda 3D explorer with cutaway and day/night views',
        'Floor plans presented for easy reading',
        "Brief planner that structures a project's requirements",
      ],
      ar: [
        'معرض مشاريع بأسلوب السرد المكاني',
        'مستكشف ثلاثي الأبعاد لفيلا Villa Rawda مع مقطع عرضي وعرض نهاري وليلي',
        'مخططات طوابق معروضة بوضوح',
        'أداة لإعداد موجز المشروع تنظّم متطلباته',
      ],
    },
    journey: {
      en: ['Explore the portfolio', 'Walk through the villa tour', 'Study the floor plans', 'Outline a project in the brief planner'],
      ar: ['استكشاف معرض المشاريع', 'التجوّل في الفيلا الافتراضية', 'دراسة مخططات الطوابق', 'رسم ملامح مشروع في أداة الموجز'],
    },
    caveats: {
      en: [
        'NAWRA is a concept studio; the projects and villa shown are illustrative designs, not built works.',
        'The brief planner is a demonstration, not a way to commission work.',
        'Images marked on the site as AI-generated are concept impressions, not views of a real or exact design.',
      ],
      ar: [
        'NAWRA استوديو مفاهيمي، والمشاريع والفيلا المعروضة تصاميم توضيحية وليست أعمالًا منفَّذة.',
        'أداة الموجز للعرض فقط، وليست وسيلة لطلب خدمة فعلية.',
        'الصور الموسومة على الموقع بأنها مولَّدة بالذكاء الاصطناعي تصوّرات مفاهيمية، وليست مشاهد لتصميم حقيقي أو مطابق.',
      ],
    },
    keywords: {
      en: ['architecture', 'villa', 'real estate', 'floor plan', 'portfolio', 'interior', 'virtual tour'],
      ar: ['عمارة', 'فيلا', 'عقارات', 'مخطط', 'معرض أعمال', 'تصميم داخلي', 'جولة افتراضية'],
    },
    preview: thumbnail(
      'nawra',
      'ai-editorial',
      {
        en: "Atelier Nawra concept architecture website, home page: a stone house with a timber upper volume beside a pool, labelled as an AI-generated concept image, with the headline \"Houses of shade, stone and water.\"",
        ar: "الصفحة الرئيسية لموقع العمارة المفاهيمي Atelier Nawra: منزل حجري بكتلة علوية خشبية بجانب مسبح، موسوم كصورة مفاهيمية مولّدة بالذكاء الاصطناعي، مع العنوان الإنجليزي \"Houses of shade, stone and water.\"",
      },
    ),
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'D04',
    slug: 'nerivane',
    name: { en: 'NERIVANE', ar: 'NERIVANE' },
    category: 'premium-websites',
    status: 'demo-edition',
    featured: false,
    sector: { en: 'Luxury watches', ar: 'ساعات فاخرة' },
    summary: {
      en: 'A watchmaking brand concept presenting the Arc 39 editions and materials, with a 3D configurator and an exploded view of the watch.',
      ar: 'مفهوم لعلامة ساعات فاخرة يعرض إصدارات Arc 39 وموادها، مع أداة تهيئة ثلاثية الأبعاد وعرض مُفكَّك لمكوّنات الساعة.',
    },
    context: {
      en: 'Fine watches are bought on craftsmanship and detail. NERIVANE demonstrates how a brand can make materials and construction visible online, so the value is understood before a boutique visit.',
      ar: 'تُشترى الساعات الراقية تقديرًا للحِرفة والتفاصيل. يبيّن NERIVANE كيف يمكن للعلامة أن تُظهر المواد وطريقة الصنع عبر الإنترنت، ليُدرك العميل القيمة قبل زيارة المتجر.',
    },
    features: {
      en: ['Edition pages', 'Materials presentation', '3D watch configurator', "Exploded view of the watch's components"],
      ar: ['صفحات الإصدارات', 'عرض المواد', 'أداة تهيئة ثلاثية الأبعاد للساعة', 'عرض مُفكَّك لمكوّنات الساعة'],
    },
    journey: {
      en: ['Discover the editions', 'Compare materials', 'Configure a watch', 'Open the exploded view to study its construction'],
      ar: ['اكتشاف الإصدارات', 'المقارنة بين المواد', 'تهيئة ساعة', 'فتح العرض المُفكَّك لدراسة بنيتها'],
    },
    caveats: {
      en: [
        'NERIVANE is a concept brand.',
        'No sales, prices or reservations.',
        'The exploded view is illustrative and not an engineering drawing.',
        'The home-page hero is an AI-generated concept image, labelled on the site; its details differ from the 3D model.',
      ],
      ar: [
        'NERIVANE علامة مفاهيمية.',
        'لا بيع ولا أسعار ولا حجوزات.',
        'العرض المُفكَّك توضيحي وليس رسمًا هندسيًا.',
        'الصورة الرئيسية في الصفحة الأولى صورة مفاهيمية مولَّدة بالذكاء الاصطناعي وموسومة على الموقع، وتختلف تفاصيلها عن النموذج ثلاثي الأبعاد.',
      ],
    },
    keywords: {
      en: ['watch', 'watches', 'horology', 'configurator', 'jewellery', 'luxury'],
      ar: ['ساعة', 'ساعات', 'فخامة', 'مجوهرات', 'أداة تهيئة'],
    },
    preview: thumbnail(
      'nerivane',
      'ai-editorial',
      {
        en: "NERIVANE concept watch website, home page: a rose-gold watch on a tan leather strap against dark stone, labelled as an AI-generated concept image, with the headline \"Time, drawn as an arc.\"",
        ar: "الصفحة الرئيسية لموقع الساعات المفاهيمي NERIVANE: ساعة بلون الذهب الوردي بسوار جلدي بنّي على حجر داكن، موسومة كصورة مفاهيمية مولّدة بالذكاء الاصطناعي، مع العنوان الإنجليزي \"Time, drawn as an arc.\"",
      },
    ),
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'D05',
    slug: 'sahn',
    name: { en: 'SAHN', ar: 'SAHN' },
    category: 'premium-websites',
    status: 'demo-edition',
    featured: false,
    sector: { en: 'Furniture', ar: 'أثاث' },
    summary: {
      en: 'A furniture brand concept with a browsable catalogue, a material library, a shortlist and a 3D room planner.',
      ar: 'مفهوم لعلامة أثاث يضم كتالوجًا قابلًا للتصفح، ومكتبة للخامات، وقائمة مختارات، وأداة ثلاثية الأبعاد لتخطيط الغرف.',
    },
    context: {
      en: 'Furniture decisions depend on fit, finish and the room a piece will live in. SAHN explores how a brand can help customers move from inspiration to a considered shortlist without leaving the site.',
      ar: 'يعتمد اختيار الأثاث على المقاس والتشطيب والمساحة التي ستوضع فيها القطعة. يستكشف SAHN كيف تساعد العلامة عملاءها على الانتقال من الإلهام إلى قائمة مختارات مدروسة من دون مغادرة الموقع.',
    },
    features: {
      en: ['Product catalogue', 'Material and finish library', 'Shortlist for saving favourite pieces', 'Room planner for arranging pieces'],
      ar: ['كتالوج المنتجات', 'مكتبة الخامات والتشطيبات', 'قائمة مختارات لحفظ القطع المفضلة', 'أداة لتخطيط الغرفة وترتيب القطع'],
    },
    journey: {
      en: ['Browse the catalogue', 'Explore materials and finishes', 'Save pieces to the shortlist', 'Arrange them in the room planner'],
      ar: ['تصفّح الكتالوج', 'استكشاف الخامات والتشطيبات', 'حفظ القطع في قائمة المختارات', 'ترتيبها في أداة تخطيط الغرفة'],
    },
    caveats: {
      en: [
        'SAHN is a concept brand.',
        'Nothing can be ordered or delivered.',
        'The room planner is indicative and not a measuring tool.',
        'Room images marked "AI concept" on the site are AI-generated and do not show the exact pieces or finishes.',
      ],
      ar: [
        'SAHN علامة مفاهيمية.',
        'لا يمكن طلب أي منتج أو توصيله.',
        'أداة تخطيط الغرفة استرشادية وليست أداة قياس.',
        'صور الغرف التي تحمل على الموقع وسم "AI concept" مولَّدة بالذكاء الاصطناعي، ولا تُظهر القطع أو التشطيبات الفعلية.',
      ],
    },
    keywords: {
      en: ['furniture', 'interior', 'home', 'sofa', 'room planner', 'materials', 'catalogue'],
      ar: ['أثاث', 'ديكور', 'منزل', 'أريكة', 'خامات', 'كتالوج'],
    },
    preview: thumbnail(
      'sahn',
      'ai-editorial',
      {
        en: "Sahn Atelier concept furniture website, home page: a low sofa, timber table and floor lamp in a plaster room with an arched window, labelled as an AI concept, with the headline \"Furniture for composed rooms.\"",
        ar: "الصفحة الرئيسية لموقع الأثاث المفاهيمي Sahn Atelier: كنبة منخفضة وطاولة خشبية ومصباح أرضي في غرفة مجصّصة بنافذة مقوّسة، موسومة كتصوّر بالذكاء الاصطناعي، مع العنوان الإنجليزي \"Furniture for composed rooms.\"",
      },
    ),
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'D06',
    slug: 'aelvora',
    name: { en: 'AELVORA', ar: 'AELVORA' },
    category: 'premium-websites',
    status: 'demo-edition',
    featured: false,
    sector: { en: 'Hospitality', ar: 'الضيافة' },
    summary: {
      en: 'A resort concept covering rooms, dining and experiences, with an interactive resort view and a simulated booking flow.',
      ar: 'مفهوم لمنتجع يعرض الغرف والمطاعم والتجارب، مع عرض تفاعلي للمنتجع ومحاكاة لمسار الحجز.',
    },
    context: {
      en: 'Guests choose a resort on atmosphere as much as on rooms. AELVORA demonstrates how a property can present its whole offer — stay, dining and experiences — and guide guests towards a booking.',
      ar: 'يختار الضيوف المنتجع لأجوائه بقدر ما يختارونه لغرفه. يوضح AELVORA كيف يمكن للمنشأة أن تعرض تجربتها كاملة — الإقامة والمطاعم والأنشطة — وأن توجّه الضيف نحو الحجز.',
    },
    features: {
      en: ['Rooms and suites presentation', 'Dining and experiences pages', 'Interactive resort view', 'Simulated booking flow'],
      ar: ['عرض الغرف والأجنحة', 'صفحات المطاعم والتجارب', 'عرض تفاعلي للمنتجع', 'محاكاة لمسار الحجز'],
    },
    journey: {
      en: ['Explore the resort interactively', 'Compare rooms', 'Discover dining and experiences', 'Step through the simulated booking'],
      ar: ['استكشاف المنتجع تفاعليًا', 'المقارنة بين الغرف', 'اكتشاف المطاعم والتجارب', 'تجربة محاكاة الحجز خطوةً بخطوة'],
    },
    caveats: {
      en: [
        'AELVORA is a concept property.',
        'Booking is simulated: no availability, payment or reservation is real.',
        'Images marked on the site as AI-generated are concept imagery, not photographs of a real property.',
      ],
      ar: [
        'AELVORA منشأة مفاهيمية.',
        'الحجز محاكاة فقط: لا توافر ولا دفع ولا حجز فعلي.',
        'الصور الموسومة على الموقع بأنها مولَّدة بالذكاء الاصطناعي صور مفاهيمية، وليست صورًا فوتوغرافية لمنشأة حقيقية.',
      ],
    },
    keywords: {
      en: ['hotel', 'resort', 'travel', 'booking', 'rooms', 'restaurant', 'hospitality'],
      ar: ['فندق', 'منتجع', 'سفر', 'حجز', 'غرف', 'مطعم', 'ضيافة'],
    },
    preview: thumbnail(
      'aelvora',
      'ai-editorial',
      {
        en: "Aelvora concept hotel website, home page: a cliffside terrace and infinity pool above the sea, labelled as an AI-generated concept image, with the headline \"Where the terrace ends, the sea begins.\" and a simulated booking bar.",
        ar: "الصفحة الرئيسية لموقع الفندق المفاهيمي Aelvora: شرفة على جرف ومسبح لا متناهٍ فوق البحر، موسومة كصورة مفاهيمية مولّدة بالذكاء الاصطناعي، مع العنوان الإنجليزي \"Where the terrace ends, the sea begins.\" وشريط حجز محاكى.",
      },
    ),
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'D07',
    slug: 'tessaline',
    name: { en: 'TESSALINE', ar: 'TESSALINE' },
    category: 'interactive-experiences',
    status: 'demo-edition',
    featured: true,
    sector: { en: 'Industrial technology', ar: 'التقنيات الصناعية' },
    summary: {
      en: 'An IYC digital twin concept presented under TESSALINE, a fictional technology vendor. The plant is fictional, with simulated telemetry, alarms and an equipment register — for exploration only, with no control of equipment.',
      ar: 'مفهوم توأم رقمي من إعداد IYC يُقدَّم باسم TESSALINE، وهو مورّد تقني خيالي. المصنع خيالي، مع بيانات قياس وإنذارات محاكاة وسجل للمعدات — للاستكشاف فقط ومن دون أي تحكم بالمعدات.',
    },
    context: {
      en: 'Industrial teams need to see the state of complex equipment at a glance. TESSALINE shows how a digital twin can turn sensor-style data into a clear spatial picture that operators and decision-makers can share.',
      ar: 'تحتاج الفرق الصناعية إلى رؤية حالة المعدات المعقدة بنظرة واحدة. يوضح TESSALINE كيف يمكن للتوأم الرقمي أن يحوّل بيانات شبيهة ببيانات الاستشعار إلى صورة مكانية واضحة يتشاركها المشغّلون وصنّاع القرار.',
    },
    features: {
      en: [
        'Simulated digital twin of an industrial setting',
        'Telemetry views fed by simulated data',
        'Spatial navigation between equipment and its status',
        'Simulated alarm scenarios and event log',
      ],
      ar: [
        'توأم رقمي لبيئة صناعية قائم على المحاكاة',
        'عروض لبيانات القياس تعتمد على بيانات محاكاة',
        'تنقّل مكاني بين المعدات وحالاتها',
        'سيناريوهات منبّهات محاكاة وسجل للأحداث',
      ],
    },
    journey: {
      en: ['Enter the digital twin', 'Navigate to an area or asset', 'Read its simulated telemetry'],
      ar: ['الدخول إلى التوأم الرقمي', 'الانتقال إلى منطقة أو معدّة', 'قراءة بيانات القياس المحاكاة الخاصة بها'],
    },
    caveats: {
      en: [
        'The plant and all its telemetry are fictional and simulated.',
        'There is no connection to, or control of, real equipment.',
        'TESSALINE (Tessaline Twin) and Norvale Components (Plant N4) are fictional names created for this concept. It is not an operational monitoring product and has no real customer or deployment.',
      ],
      ar: [
        'المصنع وجميع بيانات القياس الخاصة به خيالية ومحاكاة.',
        'لا يوجد أي اتصال بمعدات حقيقية ولا تحكم بها.',
        'الأسماء TESSALINE وTessaline Twin وNorvale Components ‏(Plant N4) خيالية أُنشئت لهذا المفهوم. وهو ليس منتجًا تشغيليًا للمراقبة، ولا يوجد عميل حقيقي أو تشغيل فعلي وراءه.',
      ],
    },
    keywords: {
      en: ['digital twin', 'IoT', 'telemetry', 'factory', 'industry', 'simulation', 'dashboard'],
      ar: ['توأم رقمي', 'إنترنت الأشياء', 'مصنع', 'صناعة', 'محاكاة', 'لوحة بيانات'],
    },
    preview: thumbnail(
      'tessaline',
      'simulated-telemetry',
      {
        en: "Tessaline Twin concept website by a fictional vendor, home page, under the demo's banner \"IYC concept demo. Fictional facility, synthetic telemetry\": a 3D overview of the fictional Plant N4 beside the headline \"See the floor the way the work happens\"",
        ar: "الصفحة الرئيسية لموقع Tessaline Twin المفاهيمي لمورّد خيالي، وأعلاها شريط العرض \"IYC concept demo. Fictional facility, synthetic telemetry\"، وإلى جانب العنوان الإنجليزي \"See the floor the way the work happens\" منظر ثلاثي الأبعاد للمصنع الخيالي Plant N4.",
      },
    ),
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'D08',
    slug: 'quirell',
    name: { en: 'QUIRELL', ar: 'QUIRELL' },
    category: 'interactive-experiences',
    status: 'demo-edition',
    featured: true,
    sector: { en: 'Enterprise knowledge', ar: 'إدارة المعرفة المؤسسية' },
    summary: {
      en: 'An enterprise knowledge-assistant concept that retrieves answers from a local set of synthetic documents and previews related workflows.',
      ar: 'مفهوم لمساعد معرفي مؤسسي يسترجع الإجابات من مجموعة محلية من المستندات التجريبية، ويعرض معاينات لسير العمل المرتبط بها.',
    },
    context: {
      en: 'Knowledge in large organisations is scattered across documents nobody has time to read. QUIRELL explores how an assistant could surface the right passage and the next step, using a safe, synthetic document set instead of real company data.',
      ar: 'تتوزع المعرفة في المؤسسات الكبيرة على مستندات لا يجد أحد وقتًا لقراءتها. يستكشف QUIRELL كيف يمكن لمساعد أن يُبرز المقطع المناسب والخطوة التالية، باستخدام مجموعة مستندات تجريبية آمنة بدلًا من بيانات حقيقية.',
    },
    features: {
      en: [
        'In-browser keyword retrieval over a fictional document library, with cited answers',
        'Assistant-style question-and-answer interface',
        'Workflow simulation that previews tickets without creating them',
      ],
      ar: [
        'استرجاع بالكلمات المفتاحية داخل المتصفح من مكتبة مستندات خيالية، مع إجابات موثَّقة بالمصادر',
        'واجهة أسئلة وأجوبة بأسلوب المساعد',
        'محاكاة لسير العمل تعرض التذاكر من دون إنشائها',
      ],
    },
    journey: {
      en: ['Ask a question about the sample documents', 'Review the retrieved answer', 'Open a related workflow preview'],
      ar: ['طرح سؤال حول المستندات التجريبية', 'مراجعة الإجابة المسترجعة', 'فتح معاينة لسير عمل مرتبط'],
    },
    caveats: {
      en: [
        'QUIRELL is a concept; its document library and the organisation behind it are fictional.',
        'This is a local retrieval simulation: no live AI model, RAG service or external API is used.',
        'There are no integrations with external systems; workflow previews are illustrative.',
        'Do not enter real or confidential information.',
      ],
      ar: [
        'QUIRELL مفهوم توضيحي، ومكتبة المستندات والمؤسسة التي تقف وراءها خياليتان.',
        'هذه محاكاة استرجاع محلي: لا يُستخدم أي نموذج ذكاء اصطناعي فعلي ولا خدمة RAG ولا واجهة برمجية خارجية.',
        'لا توجد تكاملات مع أنظمة خارجية، ومعاينات سير العمل توضيحية.',
        'لا تُدخل أي معلومات حقيقية أو سرية.',
      ],
    },
    keywords: {
      en: ['AI', 'assistant', 'knowledge base', 'search', 'RAG', 'chatbot', 'documents', 'workflow'],
      ar: ['ذكاء اصطناعي', 'مساعد', 'قاعدة معرفة', 'بحث', 'مستندات', 'سير عمل', 'روبوت محادثة'],
    },
    // Recaptured 2026-12-04 after the ORRERY → QUIRELL rename (the Orrery thumbnail is under not_imported).
    preview: {
      ...thumbnail('quirell', 'local-retrieval', {
        en: 'Quirell concept knowledge desk website, home page: the headline "From approved knowledge to accountable action" beside a simulated conversation quoting a library passage.',
        ar: 'الصفحة الرئيسية لموقع مكتب المعرفة المفاهيمي Quirell: العنوان الإنجليزي "From approved knowledge to accountable action" بجانب محادثة محاكاة تقتبس مقطعًا من المكتبة.',
      }),
      approvalReference:
        'Owner instruction 2026-12-04 (rename ORRERY to QUIRELL and recapture): show in the owner-review preview. Public release remains gated; see docs/MEDIA_PROVENANCE.json.',
    },
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'D09',
    slug: 'halation',
    name: { en: 'HALATION', ar: 'HALATION' },
    category: 'interactive-experiences',
    status: 'demo-edition',
    featured: false,
    sector: { en: 'Digital exhibition', ar: 'معرض رقمي' },
    summary: {
      en: 'A digital exhibition concept of original procedural string sculptures, shown across three rooms and a gallery of works.',
      ar: 'مفهوم لمعرض رقمي من منحوتات خيطية إجرائية أصلية، موزّعة على ثلاث قاعات ومعرض للأعمال.',
    },
    context: {
      en: 'Exhibitions are often limited to the people who can visit in person. HALATION explores how a digital exhibition can feel curated and spatial rather than like a page of thumbnails.',
      ar: 'كثيرًا ما يقتصر المعرض على من يستطيع زيارته شخصيًا. يستكشف HALATION كيف يمكن لمعرض رقمي أن يبدو منسَّقًا وذا حضور مكاني، لا مجرد صفحة من الصور المصغَّرة.',
    },
    features: {
      en: ['Three exhibition rooms, each with a morphing string sculpture', 'Gallery of works and archive plates'],
      ar: ['ثلاث قاعات عرض، في كل منها منحوتة خيطية متحوّلة', 'معرض للأعمال ولوحات الأرشيف'],
    },
    journey: {
      en: ['Enter the exhibition', 'Interact with the generative sculpture', 'Move through the gallery'],
      ar: ['الدخول إلى المعرض', 'التفاعل مع المنحوتة التوليدية', 'التنقل في أرجاء المعرض'],
    },
    caveats: {
      en: [
        'HALATION is a concept exhibition; its host and venue are fictional.',
        'The works are original digital art generated by code for this concept; no third-party artwork or AI image service is used.',
        'No artworks are offered for sale.',
      ],
      ar: [
        'HALATION معرض مفاهيمي، والجهة المنظِّمة والمكان خياليان.',
        'الأعمال فن رقمي أصلي يولّده الكود لهذا المفهوم، ولا تُستخدم أي أعمال لأطراف أخرى ولا خدمات لتوليد الصور بالذكاء الاصطناعي.',
        'لا تُعرض أي أعمال فنية للبيع.',
      ],
    },
    keywords: {
      en: ['art', 'gallery', 'museum', 'exhibition', 'generative', 'culture'],
      ar: ['فن', 'معرض', 'متحف', 'توليدي', 'ثقافة'],
    },
    preview: thumbnail(
      'halation',
      'original-art',
      {
        en: "Halation concept digital exhibition website, home page: a computed string sculpture in pale lines on deep blue beside the title \"Halation\".",
        ar: "الصفحة الرئيسية لموقع المعرض الرقمي المفاهيمي Halation: منحوتة خيوط محسوبة بخطوط فاتحة على أزرق داكن بجانب العنوان \"Halation\".",
      },
    ),
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'P01',
    slug: 'store-pos',
    name: { en: 'Store & POS', ar: 'المتجر ونقاط البيع' },
    category: 'business-systems',
    status: 'in-preparation',
    featured: false,
    sector: { en: 'Retail', ar: 'التجزئة' },
    summary: {
      en: 'An isolated retail demo covering in-store selling and a point-of-sale flow. Its deployment profile is validated locally; it is not public.',
      ar: 'عرض توضيحي لقطاع التجزئة، معزول عن أي أنظمة حقيقية، يغطي البيع داخل المتجر ومسار نقاط البيع. جرى التحقق من ملف نشره محليًا، وهو غير متاح للعموم.',
    },
    context: {
      en: 'Retailers need selling and checkout to work as one. This planned demo will show a self-contained store and point-of-sale experience using sample data only.',
      ar: 'يحتاج تجّار التجزئة إلى أن يعمل البيع والدفع كمنظومة واحدة. سيعرض هذا النموذج المُخطَّط تجربة متجر ونقاط بيع مستقلة باستخدام بيانات نموذجية فقط.',
    },
    features: {
      en: ['Point-of-sale flow with sample products', 'Store-side views using sample data'],
      ar: ['مسار نقاط بيع بمنتجات نموذجية', 'واجهات خاصة بالمتجر تعتمد على بيانات نموذجية'],
    },
    journey: { en: [], ar: [] },
    caveats: {
      en: [
        'In preparation; scope may change before release.',
        'Planned as an isolated demo: no real payments, hardware or inventory systems.',
        'The deployment profile has been validated locally only; there is no public demo or link.',
      ],
      ar: [
        'قيد الإعداد، وقد يتغير النطاق قبل الإطلاق.',
        'مُخطَّط له كعرض معزول: لا مدفوعات حقيقية ولا أجهزة ولا أنظمة مخزون.',
        'جرى التحقق من ملف النشر محليًا فقط، ولا يوجد عرض أو رابط متاح للعموم.',
      ],
    },
    keywords: {
      en: ['POS', 'point of sale', 'retail', 'shop', 'checkout', 'cashier'],
      ar: ['نقاط البيع', 'تجزئة', 'متجر', 'كاشير', 'دفع'],
    },
    preview: PREVIEW_PENDING,
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'P02',
    slug: 'business-management',
    name: { en: 'Business Management', ar: 'إدارة الأعمال' },
    category: 'business-systems',
    status: 'in-preparation',
    featured: false,
    sector: { en: 'Business operations', ar: 'العمليات التشغيلية' },
    summary: {
      en: 'A planned, generic demo of day-to-day business operations brought together in one workspace.',
      ar: 'عرض توضيحي مُخطَّط وعام لإدارة العمليات اليومية للأعمال ضمن مساحة عمل واحدة.',
    },
    context: {
      en: 'Growing businesses often run on disconnected spreadsheets and tools. This planned demo will illustrate how core operations can be organised in a single system, using fictional sample data.',
      ar: 'كثيرًا ما تعتمد الشركات النامية على جداول بيانات وأدوات متفرقة. سيوضح هذا النموذج المُخطَّط كيف يمكن تنظيم العمليات الأساسية في نظام واحد، باستخدام بيانات نموذجية افتراضية.',
    },
    features: {
      en: ['Operations overview', 'Records and workflows based on sample data'],
      ar: ['نظرة عامة على العمليات', 'سجلات وسير عمل قائمة على بيانات نموذجية'],
    },
    journey: { en: [], ar: [] },
    caveats: {
      en: [
        'In preparation; discovery is pending, so scope and features are not yet defined.',
        'A generic demonstration using fictional data, not a specific product.',
      ],
      ar: ['قيد الإعداد؛ مرحلة الاستكشاف لم تُنجز بعد، لذا لم يُحدَّد النطاق والمزايا.', 'عرض عام يعتمد على بيانات افتراضية، وليس منتجًا بعينه.'],
    },
    keywords: {
      en: ['ERP', 'operations', 'management', 'back office', 'admin', 'dashboard'],
      ar: ['تخطيط الموارد', 'عمليات', 'إدارة', 'مكتب خلفي', 'لوحة تحكم'],
    },
    preview: PREVIEW_PENDING,
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'P03',
    slug: 'restaurant-management',
    name: { en: 'Restaurant Management', ar: 'إدارة المطاعم' },
    category: 'business-systems',
    status: 'in-preparation',
    featured: false,
    sector: { en: 'Food & beverage', ar: 'الأغذية والمشروبات' },
    summary: {
      en: 'A planned demo of restaurant operations using fictional sample data.',
      ar: 'عرض توضيحي مُخطَّط لإدارة عمليات المطاعم باستخدام بيانات نموذجية افتراضية.',
    },
    context: {
      en: "Restaurants work at speed, with front of house and kitchen depending on each other. This planned demo will show how a restaurant's daily operations can be coordinated in one system.",
      ar: 'تعمل المطاعم بإيقاع سريع، وتعتمد الصالة والمطبخ كلٌّ منهما على الآخر. سيبيّن هذا النموذج المُخطَّط كيف يمكن تنسيق العمليات اليومية للمطعم في نظام واحد.',
    },
    features: {
      en: ['Front-of-house and kitchen coordination views', 'Sample menu and order data'],
      ar: ['واجهات لتنسيق العمل بين الصالة والمطبخ', 'قائمة طعام وطلبات نموذجية'],
    },
    journey: { en: [], ar: [] },
    caveats: {
      en: [
        'In preparation; discovery is pending, so scope and features are not yet defined.',
        'Uses fictional sample data only; no real restaurant, customer or order information.',
      ],
      ar: [
        'قيد الإعداد؛ مرحلة الاستكشاف لم تُنجز بعد، لذا لم يُحدَّد النطاق والمزايا.',
        'يعتمد على بيانات افتراضية فقط، ولا يتضمن أي معلومات حقيقية عن مطاعم أو عملاء أو طلبات.',
      ],
    },
    keywords: {
      en: ['restaurant', 'cafe', 'kitchen', 'orders', 'menu', 'F&B', 'hospitality'],
      ar: ['مطعم', 'مقهى', 'مطبخ', 'طلبات', 'قائمة طعام', 'ضيافة'],
    },
    preview: PREVIEW_PENDING,
    launch: LAUNCH_NOT_RELEASED,
  },
];
