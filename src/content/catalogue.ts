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
 * All entries are self-initiated concepts or demo editions by IYC, not client
 * engagements. Feature descriptions summarise the owner's catalogue brief and
 * must be checked against each demo before public release.
 */
import type { CatalogueItem, LaunchConfig, PreviewMedia } from './types.ts';

/** Default: no image yet — the original "preview unavailable" graphic is shown. */
const PREVIEW_PENDING: PreviewMedia = {
  src: null,
  width: 1600,
  height: 1000,
  alt: { en: '', ar: '' },
  approved: false,
};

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
      en: 'An e-commerce concept for a luxury fragrance house: curated collections, a guided scent finder and an interactive vessel viewer.',
      ar: 'مفهوم متجر إلكتروني لدار عطور فاخرة: مجموعات مختارة، ودليل لاختيار العطر، وعارض تفاعلي للقارورة.',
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
        'Interactive vessel viewer for close inspection of the bottle',
      ],
      ar: [
        'صفحات مجموعات تعرض المنتجات بأسلوب تحريري قصصي',
        'دليل لاختيار العطر يعمل بقواعد ثابتة وواضحة، لا بالذكاء الاصطناعي',
        'حقيبة تسوّق توضيحية من دون إتمام شراء فعلي',
        'عارض تفاعلي لمعاينة القارورة عن قرب',
      ],
    },
    journey: {
      en: [
        'Enter through a collection story',
        'Answer a few finder questions to narrow the choice',
        'Inspect the vessel in the interactive viewer',
        'Add a fragrance to the demonstration bag and review it',
      ],
      ar: [
        'الدخول عبر قصة إحدى المجموعات',
        'الإجابة عن بضعة أسئلة في الدليل لتضييق الخيارات',
        'معاينة القارورة في العارض التفاعلي',
        'إضافة عطر إلى الحقيبة التوضيحية ومراجعتها',
      ],
    },
    caveats: {
      en: [
        'ILVANE is a concept brand created for demonstration.',
        'No payments, orders or deliveries are processed.',
        'The scent finder uses predefined rules; it does not use AI.',
      ],
      ar: [
        'ILVANE علامة تجارية مفاهيمية أُنشئت لأغراض العرض.',
        'لا تتم معالجة أي مدفوعات أو طلبات أو عمليات توصيل.',
        'يعتمد دليل اختيار العطر على قواعد محددة مسبقًا، ولا يستخدم الذكاء الاصطناعي.',
      ],
    },
    keywords: {
      en: ['perfume', 'fragrance', 'e-commerce', 'online store', 'product viewer', 'beauty'],
      ar: ['عطر', 'عطور', 'متجر إلكتروني', 'تسوق', 'عارض منتج', 'جمال'],
    },
    preview: PREVIEW_PENDING,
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
      en: 'A brand site concept for a car maker, bringing the model range, a vehicle configurator and a guided showroom journey together.',
      ar: 'مفهوم موقع لعلامة سيارات يجمع تشكيلة الطرازات وأداة لتهيئة السيارة ورحلة موجَّهة داخل صالة العرض.',
    },
    context: {
      en: 'Car buyers research for weeks before they visit a dealer. OSTREL shows how a brand site can carry that research — understanding the range, shaping a specification and previewing the showroom visit — in one coherent experience.',
      ar: 'يقضي مشترو السيارات أسابيع في البحث قبل زيارة الوكيل. يوضح OSTREL كيف يمكن لموقع العلامة أن يحتضن هذه المرحلة — فهم التشكيلة، وتحديد المواصفات، والتمهيد لزيارة صالة العرض — ضمن تجربة واحدة متكاملة.',
    },
    features: {
      en: [
        'Model range presentation',
        'Vehicle configurator for visual specification choices',
        'Guided showroom journey',
      ],
      ar: ['عرض تشكيلة الطرازات', 'أداة تهيئة السيارة لاختيار المواصفات بصريًا', 'رحلة موجَّهة داخل صالة العرض'],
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
      ],
      ar: [
        'OSTREL علامة مفاهيمية لا ترتبط بأي شركة لتصنيع السيارات.',
        'أداة التهيئة بصرية فقط: لا أسعار ولا طلبات ولا تمويل ولا حجوزات لدى الوكلاء.',
      ],
    },
    keywords: {
      en: ['car', 'cars', 'vehicle', 'automotive', 'configurator', 'dealer', 'showroom'],
      ar: ['سيارة', 'سيارات', 'مركبة', 'صالة عرض', 'وكيل'],
    },
    preview: PREVIEW_PENDING,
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
      en: 'A portfolio concept for an architecture studio, with a virtual villa tour, readable floor plans and a structured brief planner.',
      ar: 'مفهوم موقع أعمال لاستوديو معماري يضم جولة افتراضية في فيلا، ومخططات طوابق سهلة القراءة، وأداة منظَّمة لإعداد موجز المشروع.',
    },
    context: {
      en: "Architecture clients need to trust a studio's thinking before the first meeting. NAWRA presents projects as spatial stories and helps prospective clients organise their own requirements before they get in touch.",
      ar: 'يحتاج عملاء العمارة إلى الثقة بفكر الاستوديو قبل الاجتماع الأول. يقدّم NAWRA المشاريع كقصص مكانية، ويساعد العملاء المحتملين على تنظيم متطلباتهم قبل التواصل.',
    },
    features: {
      en: [
        'Project portfolio with spatial storytelling',
        'Virtual villa tour',
        'Floor plans presented for easy reading',
        "Brief planner that structures a project's requirements",
      ],
      ar: [
        'معرض مشاريع بأسلوب السرد المكاني',
        'جولة افتراضية في فيلا',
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
      ],
      ar: [
        'NAWRA استوديو مفاهيمي، والمشاريع والفيلا المعروضة تصاميم توضيحية وليست أعمالًا منفَّذة.',
        'أداة الموجز للعرض فقط، وليست وسيلة لطلب خدمة فعلية.',
      ],
    },
    keywords: {
      en: ['architecture', 'villa', 'real estate', 'floor plan', 'portfolio', 'interior', 'virtual tour'],
      ar: ['عمارة', 'فيلا', 'عقارات', 'مخطط', 'معرض أعمال', 'تصميم داخلي', 'جولة افتراضية'],
    },
    preview: PREVIEW_PENDING,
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
      en: 'A watchmaking brand concept presenting its editions and materials, with a watch configurator and an exploded view of the watch.',
      ar: 'مفهوم لعلامة ساعات فاخرة يعرض الإصدارات والمواد، مع أداة لتهيئة الساعة وعرض مُفكَّك لمكوّناتها.',
    },
    context: {
      en: 'Fine watches are bought on craftsmanship and detail. NERIVANE demonstrates how a brand can make materials and construction visible online, so the value is understood before a boutique visit.',
      ar: 'تُشترى الساعات الراقية تقديرًا للحِرفة والتفاصيل. يبيّن NERIVANE كيف يمكن للعلامة أن تُظهر المواد وطريقة الصنع عبر الإنترنت، ليُدرك العميل القيمة قبل زيارة المتجر.',
    },
    features: {
      en: ['Edition pages', 'Materials presentation', 'Watch configurator', "Exploded view of the watch's components"],
      ar: ['صفحات الإصدارات', 'عرض المواد', 'أداة تهيئة الساعة', 'عرض مُفكَّك لمكوّنات الساعة'],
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
      ],
      ar: ['NERIVANE علامة مفاهيمية.', 'لا بيع ولا أسعار ولا حجوزات.', 'العرض المُفكَّك توضيحي وليس رسمًا هندسيًا.'],
    },
    keywords: {
      en: ['watch', 'watches', 'horology', 'configurator', 'jewellery', 'luxury'],
      ar: ['ساعة', 'ساعات', 'فخامة', 'مجوهرات', 'أداة تهيئة'],
    },
    preview: PREVIEW_PENDING,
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
      en: 'A furniture brand concept with a browsable catalogue, a material library, a shortlist and a room planner.',
      ar: 'مفهوم لعلامة أثاث يضم كتالوجًا قابلًا للتصفح، ومكتبة للخامات، وقائمة مختارات، وأداة لتخطيط الغرف.',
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
      ],
      ar: ['SAHN علامة مفاهيمية.', 'لا يمكن طلب أي منتج أو توصيله.', 'أداة تخطيط الغرفة استرشادية وليست أداة قياس.'],
    },
    keywords: {
      en: ['furniture', 'interior', 'home', 'sofa', 'room planner', 'materials', 'catalogue'],
      ar: ['أثاث', 'ديكور', 'منزل', 'أريكة', 'خامات', 'كتالوج'],
    },
    preview: PREVIEW_PENDING,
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
      en: ['AELVORA is a concept property.', 'Booking is simulated: no availability, payment or reservation is real.'],
      ar: ['AELVORA منشأة مفاهيمية.', 'الحجز محاكاة فقط: لا توافر ولا دفع ولا حجز فعلي.'],
    },
    keywords: {
      en: ['hotel', 'resort', 'travel', 'booking', 'rooms', 'restaurant', 'hospitality'],
      ar: ['فندق', 'منتجع', 'سفر', 'حجز', 'غرف', 'مطعم', 'ضيافة'],
    },
    preview: PREVIEW_PENDING,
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
      en: 'A simulated digital twin of an industrial setting with telemetry views — for exploration only, with no control of equipment.',
      ar: 'توأم رقمي قائم على المحاكاة لبيئة صناعية، مع عروض لبيانات القياس عن بُعد — للاستكشاف فقط ومن دون أي تحكم بالمعدات.',
    },
    context: {
      en: 'Industrial teams need to see the state of complex equipment at a glance. TESSALINE shows how a digital twin can turn sensor-style data into a clear spatial picture that operators and decision-makers can share.',
      ar: 'تحتاج الفرق الصناعية إلى رؤية حالة المعدات المعقدة بنظرة واحدة. يوضح TESSALINE كيف يحوّل التوأم الرقمي بيانات الاستشعار إلى صورة مكانية واضحة يتشاركها المشغّلون وصنّاع القرار.',
    },
    features: {
      en: [
        'Simulated digital twin of an industrial setting',
        'Telemetry views fed by simulated data',
        'Spatial navigation between equipment and its status',
      ],
      ar: [
        'توأم رقمي لبيئة صناعية قائم على المحاكاة',
        'عروض لبيانات القياس تعتمد على بيانات محاكاة',
        'تنقّل مكاني بين المعدات وحالاتها',
      ],
    },
    journey: {
      en: ['Enter the digital twin', 'Navigate to an area or asset', 'Read its simulated telemetry'],
      ar: ['الدخول إلى التوأم الرقمي', 'الانتقال إلى منطقة أو معدّة', 'قراءة بيانات القياس المحاكاة الخاصة بها'],
    },
    caveats: {
      en: [
        'All data is simulated.',
        'There is no connection to, or control of, real equipment.',
        'TESSALINE is a concept, not an operational monitoring product.',
      ],
      ar: [
        'جميع البيانات محاكاة.',
        'لا يوجد أي اتصال بمعدات حقيقية ولا تحكم بها.',
        'TESSALINE مفهوم توضيحي وليس منتجًا تشغيليًا للمراقبة.',
      ],
    },
    keywords: {
      en: ['digital twin', 'IoT', 'telemetry', 'factory', 'industry', 'simulation', 'dashboard'],
      ar: ['توأم رقمي', 'إنترنت الأشياء', 'مصنع', 'صناعة', 'محاكاة', 'لوحة بيانات'],
    },
    preview: PREVIEW_PENDING,
    launch: LAUNCH_NOT_RELEASED,
  },
  {
    code: 'D08',
    slug: 'orrery',
    name: { en: 'ORRERY', ar: 'ORRERY' },
    category: 'interactive-experiences',
    status: 'demo-edition',
    featured: true,
    sector: { en: 'Enterprise knowledge', ar: 'إدارة المعرفة المؤسسية' },
    summary: {
      en: 'An enterprise knowledge-assistant concept that retrieves answers from a local set of synthetic documents and previews related workflows.',
      ar: 'مفهوم لمساعد معرفي مؤسسي يسترجع الإجابات من مجموعة محلية من المستندات التجريبية، ويعرض معاينات لسير العمل المرتبط بها.',
    },
    context: {
      en: 'Knowledge in large organisations is scattered across documents nobody has time to read. ORRERY explores how an assistant could surface the right passage and the next step, using a safe, synthetic document set instead of real company data.',
      ar: 'تتوزع المعرفة في المؤسسات الكبيرة على مستندات لا يجد أحد وقتًا لقراءتها. يستكشف ORRERY كيف يمكن لمساعد أن يُبرز المقطع المناسب والخطوة التالية، باستخدام مجموعة مستندات تجريبية آمنة بدلًا من بيانات حقيقية.',
    },
    features: {
      en: ['Retrieval over a local set of synthetic documents', 'Assistant-style question-and-answer interface', 'Workflow previews'],
      ar: ['استرجاع من مجموعة محلية من المستندات التجريبية', 'واجهة أسئلة وأجوبة بأسلوب المساعد', 'معاينات لسير العمل'],
    },
    journey: {
      en: ['Ask a question about the sample documents', 'Review the retrieved answer', 'Open a related workflow preview'],
      ar: ['طرح سؤال حول المستندات التجريبية', 'مراجعة الإجابة المسترجعة', 'فتح معاينة لسير عمل مرتبط'],
    },
    caveats: {
      en: [
        'No live LLM or RAG service is used; retrieval runs over local synthetic documents.',
        'There are no integrations with external systems; workflow previews are illustrative.',
        'Do not enter real or confidential information.',
      ],
      ar: [
        'لا يُستخدم أي نموذج لغوي مباشر ولا خدمة RAG؛ يجري الاسترجاع على مستندات تجريبية محلية.',
        'لا توجد تكاملات مع أنظمة خارجية، ومعاينات سير العمل توضيحية.',
        'لا تُدخل أي معلومات حقيقية أو سرية.',
      ],
    },
    keywords: {
      en: ['AI', 'assistant', 'knowledge base', 'search', 'RAG', 'chatbot', 'documents', 'workflow'],
      ar: ['ذكاء اصطناعي', 'مساعد', 'قاعدة معرفة', 'بحث', 'مستندات', 'سير عمل', 'روبوت محادثة'],
    },
    preview: PREVIEW_PENDING,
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
      en: 'A digital exhibition concept pairing a generative sculpture with an interactive gallery.',
      ar: 'مفهوم لمعرض رقمي يجمع منحوتة توليدية ومعرضًا تفاعليًا.',
    },
    context: {
      en: 'Exhibitions are often limited to the people who can visit in person. HALATION explores how a digital exhibition can feel curated and spatial rather than like a page of thumbnails.',
      ar: 'كثيرًا ما يقتصر المعرض على من يستطيع زيارته شخصيًا. يستكشف HALATION كيف يمكن لمعرض رقمي أن يبدو منسَّقًا وذا حضور مكاني، لا مجرد صفحة من الصور المصغَّرة.',
    },
    features: {
      en: ['Generative sculpture', 'Interactive gallery'],
      ar: ['منحوتة توليدية', 'معرض تفاعلي'],
    },
    journey: {
      en: ['Enter the exhibition', 'Interact with the generative sculpture', 'Move through the gallery'],
      ar: ['الدخول إلى المعرض', 'التفاعل مع المنحوتة التوليدية', 'التنقل في أرجاء المعرض'],
    },
    caveats: {
      en: ['HALATION is a concept exhibition.', 'No artworks are offered for sale.'],
      ar: ['HALATION معرض مفاهيمي.', 'لا تُعرض أي أعمال فنية للبيع.'],
    },
    keywords: {
      en: ['art', 'gallery', 'museum', 'exhibition', 'generative', 'culture'],
      ar: ['فن', 'معرض', 'متحف', 'توليدي', 'ثقافة'],
    },
    preview: PREVIEW_PENDING,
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
      en: 'A planned, isolated retail demo covering in-store selling and a point-of-sale flow.',
      ar: 'عرض توضيحي مُخطَّط لقطاع التجزئة، معزول عن أي أنظمة حقيقية، يغطي البيع داخل المتجر ومسار نقاط البيع.',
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
      ],
      ar: [
        'قيد الإعداد، وقد يتغير النطاق قبل الإطلاق.',
        'مُخطَّط له كعرض معزول: لا مدفوعات حقيقية ولا أجهزة ولا أنظمة مخزون.',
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
        'In preparation; scope may change before release.',
        'A generic demonstration using fictional data, not a specific product.',
      ],
      ar: ['قيد الإعداد، وقد يتغير النطاق قبل الإطلاق.', 'عرض عام يعتمد على بيانات افتراضية، وليس منتجًا بعينه.'],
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
        'In preparation; scope may change before release.',
        'Uses fictional sample data only; no real restaurant, customer or order information.',
      ],
      ar: [
        'قيد الإعداد، وقد يتغير النطاق قبل الإطلاق.',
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
