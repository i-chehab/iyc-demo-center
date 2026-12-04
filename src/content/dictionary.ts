/**
 * Interface copy for both locales. Catalogue entries live in catalogue.ts.
 * Keep claims factual: no clients, metrics, awards or availability promises.
 */
import type { CategoryId, Locale, MediaDisclosure, StatusId } from './types.ts';

export interface ServiceCopy {
  readonly title: string;
  readonly lead: string;
  readonly body: string;
  readonly includes: readonly string[];
  readonly suitedTo: string;
}

export interface Dictionary {
  readonly langName: string;
  readonly siteName: string;
  readonly siteTagline: string;
  /** Text after the IYC mark in the header wordmark. */
  readonly wordmarkLabel: string;
  readonly skipToContent: string;
  readonly nav: {
    readonly label: string;
    readonly home: string;
    readonly showcase: string;
    readonly services: string;
    readonly about: string;
    readonly menu: string;
    readonly close: string;
    /** Header action that opens the official IYC website. */
    readonly contact: string;
    readonly switchTo: string;
    readonly switchToLabel: string;
    readonly breadcrumb: string;
  };
  readonly previewRibbon: string;
  readonly categories: Record<CategoryId, { readonly label: string; readonly short: string; readonly blurb: string }>;
  readonly statuses: Record<StatusId, { readonly label: string; readonly description: string }>;
  readonly home: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly eyebrow: string;
    /** Hero heading, leading part. `titleAccent` is the trailing phrase set in flat gold. */
    readonly title: string;
    readonly titleAccent: string;
    readonly lead: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
    readonly honesty: string;
    readonly disciplinesEyebrow: string;
    readonly disciplinesTitle: string;
    readonly disciplinesLead: string;
    readonly disciplineCta: string;
    readonly disciplineCount: (n: number) => string;
    readonly featuredEyebrow: string;
    readonly featuredTitle: string;
    readonly featuredLead: string;
    readonly viewAll: string;
    readonly statusEyebrow: string;
    readonly statusTitle: string;
    readonly statusLead: string;
    readonly closingTitle: string;
    readonly closingLead: string;
  };
  readonly showcase: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly searchLabel: string;
    readonly searchPlaceholder: string;
    readonly categoryLegend: string;
    readonly statusLegend: string;
    readonly all: string;
    readonly allStatuses: string;
    /** Templates: {n} and {total} are replaced at runtime. */
    readonly resultAll: string;
    readonly resultSome: string;
    readonly emptyTitle: string;
    readonly emptyBody: string;
    readonly reset: string;
    readonly clearSearch: string;
    readonly viewDetails: string;
    readonly filtersHint: string;
  };
  readonly detail: {
    readonly backToShowcase: string;
    readonly context: string;
    readonly features: string;
    readonly plannedScope: string;
    readonly journey: string;
    readonly journeyPending: string;
    readonly service: string;
    readonly serviceCta: string;
    readonly limitations: string;
    readonly access: string;
    readonly launchUnavailableTitle: string;
    readonly launchUnavailableBody: string;
    readonly launchPreparingTitle: string;
    readonly launchPreparingBody: string;
    readonly launchAvailable: string;
    readonly launchExternalNote: string;
    readonly conceptNote: string;
    readonly previous: string;
    readonly next: string;
    readonly code: string;
    readonly sector: string;
    readonly category: string;
    readonly status: string;
  };
  readonly media: {
    readonly unavailable: string;
    readonly pending: string;
    readonly disclosures: Record<MediaDisclosure, { readonly title: string; readonly note: string }>;
  };
  readonly services: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly includesLabel: string;
    readonly suitedLabel: string;
    readonly relatedLabel: string;
    readonly items: Record<CategoryId, ServiceCopy>;
    readonly approachTitle: string;
    readonly approach: readonly { readonly title: string; readonly body: string }[];
  };
  readonly about: {
    readonly metaTitle: string;
    readonly metaDescription: string;
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly whatTitle: string;
    readonly whatBody: readonly string[];
    readonly readingTitle: string;
    readonly contactTitle: string;
    readonly contactBody: string;
    readonly contactCta: string;
    readonly contactNote: string;
  };
  readonly footer: {
    readonly statement: string;
    readonly disclaimer: string;
    readonly preview: string;
    readonly official: string;
    readonly explore: string;
    readonly showcase: string;
  };
  readonly contactCta: string;
  readonly externalLinkHint: string;
}

const en: Dictionary = {
  langName: 'English',
  siteName: 'IYC Demo Center',
  siteTagline: 'Innovate Your Code',
  wordmarkLabel: 'Demo Center',
  skipToContent: 'Skip to content',
  nav: {
    label: 'Main',
    home: 'Home',
    showcase: 'Showcase',
    services: 'Services',
    about: 'About & contact',
    menu: 'Menu',
    close: 'Close',
    contact: 'Contact IYC',
    switchTo: 'العربية',
    switchToLabel: 'اقرأ هذه الصفحة بالعربية',
    breadcrumb: 'Breadcrumb',
  },
  previewRibbon: 'Private preview · not for public distribution',
  categories: {
    'premium-websites': {
      label: 'Premium Websites',
      short: 'Websites',
      blurb: "Your brand's front door: editorial storytelling, product presentation and journeys that lead naturally to an enquiry or a purchase.",
    },
    'interactive-experiences': {
      label: 'Interactive & AI Experiences',
      short: 'Interactive & AI',
      blurb: 'Configurators, simulations, exhibitions and assistants that let people explore an idea instead of just reading about it.',
    },
    'business-systems': {
      label: 'Business Systems',
      short: 'Business Systems',
      blurb: 'Tools a team uses every day — selling, operations, service — shaped around how the business actually works.',
    },
  },
  statuses: {
    'demo-edition': {
      label: 'Demo edition · release pending',
      description: 'A self-initiated demo edition exists. Public access has not been released yet and final screenshots are still being prepared.',
    },
    'in-preparation': {
      label: 'In preparation',
      description: 'A planned demo that is still being prepared. Its scope may change before release.',
    },
  },
  home: {
    metaTitle: 'Digital concepts by Innovate Your Code',
    metaDescription:
      'A curated showcase of self-initiated IYC demo editions across premium websites, interactive and AI experiences, and business systems.',
    eyebrow: 'IYC Demo Center',
    title: 'Concepts that make a digital idea',
    titleAccent: 'tangible.',
    lead: 'A curated collection of self-initiated demo editions by Innovate Your Code — premium websites, interactive and AI experiences, and business systems — each built to show what a business could put in front of its own customers and teams.',
    primaryCta: 'Explore the showcase',
    secondaryCta: 'See how IYC can help',
    honesty: 'Every project here is an IYC concept, not client work. Live demos are not public yet.',
    disciplinesEyebrow: 'Three kinds of work',
    disciplinesTitle: 'A website, an experience and a system solve different problems.',
    disciplinesLead: 'The showcase is organised around what each kind of project does for a business — so you can start from the problem, not the technology.',
    disciplineCta: 'View projects',
    disciplineCount: (n) => (n === 1 ? '1 project' : `${n} projects`),
    featuredEyebrow: 'Selected concepts',
    featuredTitle: 'Three demos, three different ambitions.',
    featuredLead: 'A fragrance house, an industrial operation and a knowledge-heavy organisation — each with a different reason to invest in digital.',
    viewAll: 'View all twelve projects',
    statusEyebrow: 'Reading the showcase',
    statusTitle: 'Honest status on every project.',
    statusLead: 'Each entry says exactly where it stands. Nothing is presented as live, sold or deployed unless it is.',
    closingTitle: 'Have a project in mind?',
    closingLead: 'This preview hub does not take enquiries. To talk to IYC, visit the official website.',
  },
  showcase: {
    metaTitle: 'Showcase',
    metaDescription: 'Browse IYC demo editions and planned demos by category and status.',
    eyebrow: 'Showcase',
    title: 'Twelve concepts, three disciplines.',
    lead: 'Filter by the kind of work or by status, or search for a sector or capability. Your selection is kept in the page address, so you can share it.',
    searchLabel: 'Search projects',
    searchPlaceholder: 'Sector, capability or name…',
    categoryLegend: 'Kind of work',
    statusLegend: 'Status',
    all: 'All',
    allStatuses: 'Any status',
    resultAll: 'Showing all {total} projects',
    resultSome: 'Showing {n} of {total} projects',
    emptyTitle: 'No projects match this selection.',
    emptyBody: 'Try a broader search, or clear the filters to see the full showcase.',
    reset: 'Clear all filters',
    clearSearch: 'Clear search',
    viewDetails: 'View project',
    filtersHint: 'Filters need JavaScript. Without it, the full list is shown below.',
  },
  detail: {
    backToShowcase: 'Back to the showcase',
    context: 'Business context',
    features: 'What the demo shows',
    plannedScope: 'Planned scope (subject to change)',
    journey: 'Demonstration path',
    journeyPending: 'The demonstration path will be described once this demo is ready.',
    service: 'Relevant IYC service',
    serviceCta: 'Read about this service',
    limitations: 'Limitations and caveats',
    access: 'Access',
    launchUnavailableTitle: 'Live demo not yet released',
    launchUnavailableBody: 'This demo edition has not been approved for public access. There is no public link yet; this page will be updated if that changes.',
    launchPreparingTitle: 'Demo in preparation',
    launchPreparingBody: 'This demo is not complete. There is nothing to open yet.',
    launchAvailable: 'Open the live demo',
    launchExternalNote: 'Opens an external demo site.',
    conceptNote: 'A self-initiated IYC concept — not a client engagement.',
    previous: 'Previous project',
    next: 'Next project',
    code: 'Reference',
    sector: 'Sector',
    category: 'Kind of work',
    status: 'Status',
  },
  media: {
    unavailable: 'Preview unavailable',
    pending: 'Approved screenshots will be added later.',
    disclosures: {
      'concept-screenshot': {
        title: 'Concept demo · screenshot',
        note: 'Screenshot of a self-initiated IYC concept demo, not client work. Products shown are illustrative renders.',
      },
      'ai-editorial': {
        title: 'Concept demo · AI imagery',
        note: 'Screenshot of a self-initiated IYC concept demo. Its hero image is AI-generated editorial imagery, labelled on the site; it is not an exact product model.',
      },
      'simulated-telemetry': {
        title: 'Concept demo · fictional vendor · simulated telemetry',
        note: 'Screenshot of a self-initiated IYC concept demo. Tessaline Twin is a fictional vendor, the facility is fictional and all telemetry is simulated; nothing connects to real equipment.',
      },
      'local-retrieval': {
        title: 'Concept demo · local retrieval simulation',
        note: 'Screenshot of a self-initiated IYC concept demo. Answers come from in-browser retrieval over fictional documents; no live AI model is used.',
      },
      'original-art': {
        title: 'Concept demo · original digital art',
        note: 'Screenshot of a self-initiated IYC concept demo. The works are original procedural digital art made for the concept; nothing is for sale.',
      },
    },
  },
  services: {
    metaTitle: 'Services',
    metaDescription: 'How IYC approaches premium websites, interactive and AI experiences, and business systems.',
    eyebrow: 'Services',
    title: 'What IYC builds, and when each makes sense.',
    lead: 'The three disciplines in the showcase correspond to three ways IYC can help a business. The right one depends on the problem you are solving.',
    includesLabel: 'Typically involves',
    suitedLabel: 'Suited to',
    relatedLabel: 'Related concepts',
    items: {
      'premium-websites': {
        title: 'Premium Websites',
        lead: 'For brands whose website has to carry the weight of a first impression.',
        body: 'A premium website combines editorial design, clear product or service presentation and a considered path to the next step. The showcase concepts explore this across fragrance, automotive, architecture, watches, furniture and hospitality.',
        includes: ['Brand and content structure', 'Editorial page design', 'Product or portfolio presentation', 'Focused interactive tools where they add value'],
        suitedTo: 'Brands that sell on quality, craft or atmosphere, and need the website to reflect it.',
      },
      'interactive-experiences': {
        title: 'Interactive & AI Experiences',
        lead: 'For ideas that are easier to understand by exploring than by reading.',
        body: 'Interactive experiences turn complex products, data or knowledge into something people can navigate: a simulated digital twin, a knowledge assistant or a digital exhibition. Where AI is involved, its role and limits are stated plainly.',
        includes: ['Concept and interaction design', 'Simulation with realistic sample data', 'Assistant-style interfaces', 'Clear statements of what is simulated'],
        suitedTo: 'Organisations explaining complex operations, knowledge or culture to staff, partners or the public.',
      },
      'business-systems': {
        title: 'Business Systems',
        lead: 'For teams that need their daily work to run on one coherent tool.',
        body: 'Business systems support the work behind the scenes: selling, operations and service. The planned demos in this area are being prepared and will use fictional sample data only.',
        includes: ['Workflow mapping', 'Role-appropriate screens', 'Sample-data prototypes', 'Planning for integration with existing tools'],
        suitedTo: 'Businesses that have outgrown spreadsheets and disconnected tools.',
      },
    },
    approachTitle: 'How these concepts are made',
    approach: [
      { title: 'Problem first', body: 'Each concept starts from a business situation, not a technology.' },
      { title: 'Honest simulation', body: 'Where something is simulated — a booking, telemetry, retrieval — the demo says so.' },
      { title: 'Bilingual by design', body: 'Arabic and English are planned together, including right-to-left layouts.' },
    ],
  },
  about: {
    metaTitle: 'About & contact',
    metaDescription: 'What the IYC Demo Center is, how to read project status, and how to contact IYC.',
    eyebrow: 'About & contact',
    title: 'A working library of IYC concepts.',
    lead: 'The Demo Center collects demo editions that Innovate Your Code has created on its own initiative, so that capabilities can be discussed with something concrete to look at.',
    whatTitle: 'What you are looking at',
    whatBody: [
      'Every project in this showcase is a self-initiated concept or demo edition. None of them is a client engagement, and the brand names are concept brands.',
      'Some demos are complete as demo editions but have not been released publicly. Others are still in preparation and show a placeholder instead of a screenshot.',
      'This hub is a static preview. It does not collect personal data, take enquiries or make bookings.',
    ],
    readingTitle: 'How to read a project status',
    contactTitle: 'Contact IYC',
    contactBody: 'For project enquiries, please use the official IYC website. This preview hub has no contact form and does not send messages on your behalf.',
    contactCta: 'Visit iyc.global',
    contactNote: 'Opens the official IYC website in the same tab.',
  },
  footer: {
    statement: 'Concepts and demo editions by Innovate Your Code.',
    disclaimer: 'All projects are self-initiated IYC concepts, not client work. Brand names shown are concept brands.',
    preview: 'Preview build — not indexed and not for public distribution.',
    official: 'Official website',
    explore: 'Explore',
    showcase: 'Showcase',
  },
  contactCta: 'Contact IYC at iyc.global',
  externalLinkHint: '(external site)',
};

const ar: Dictionary = {
  langName: 'العربية',
  siteName: 'مركز عروض IYC',
  siteTagline: 'Innovate Your Code',
  wordmarkLabel: 'مركز العروض',
  skipToContent: 'تخطَّ إلى المحتوى',
  nav: {
    label: 'التنقل الرئيسي',
    home: 'الرئيسية',
    showcase: 'المعرض',
    services: 'الخدمات',
    about: 'من نحن والتواصل',
    menu: 'القائمة',
    close: 'إغلاق',
    contact: 'تواصل مع IYC',
    switchTo: 'English',
    switchToLabel: 'Read this page in English',
    breadcrumb: 'مسار التنقل',
  },
  previewRibbon: 'معاينة خاصة · غير مخصصة للنشر العام',
  categories: {
    'premium-websites': {
      label: 'مواقع إلكترونية متميّزة',
      short: 'المواقع',
      blurb: 'واجهة علامتك الأولى: سرد تحريري، وعرض متقن للمنتجات، ورحلات تقود الزائر بسلاسة إلى الاستفسار أو الشراء.',
    },
    'interactive-experiences': {
      label: 'تجارب تفاعلية وذكاء اصطناعي',
      short: 'التجارب التفاعلية',
      blurb: 'أدوات تهيئة ومحاكاة ومعارض ومساعدون رقميون تتيح للناس استكشاف الفكرة بدلًا من الاكتفاء بالقراءة عنها.',
    },
    'business-systems': {
      label: 'أنظمة الأعمال',
      short: 'أنظمة الأعمال',
      blurb: 'أدوات يعتمد عليها الفريق يوميًا — البيع والعمليات والخدمة — مصمَّمة وفق الطريقة التي يعمل بها النشاط فعلًا.',
    },
  },
  statuses: {
    'demo-edition': {
      label: 'نسخة عرض · بانتظار اعتماد النشر',
      description: 'توجد نسخة عرض توضيحي أعدّتها IYC بمبادرة منها. لم يُتَح الوصول العام إليها بعد، ولا تزال الصور النهائية قيد الإعداد.',
    },
    'in-preparation': {
      label: 'قيد الإعداد',
      description: 'عرض توضيحي مُخطَّط له وما زال قيد الإعداد، وقد يتغير نطاقه قبل الإطلاق.',
    },
  },
  home: {
    metaTitle: 'مفاهيم رقمية من Innovate Your Code',
    metaDescription: 'معرض مختار لنسخ العرض التوضيحي التي أعدّتها IYC بمبادرة منها في المواقع المتميّزة والتجارب التفاعلية وأنظمة الأعمال.',
    eyebrow: 'مركز عروض IYC',
    title: 'نماذج تُحوِّل الفكرة الرقمية إلى شيء',
    titleAccent: 'ملموس.',
    lead: 'مجموعة مختارة من نسخ العرض التوضيحي التي أعدّتها Innovate Your Code بمبادرة منها — مواقع إلكترونية متميّزة، وتجارب تفاعلية وذكاء اصطناعي، وأنظمة أعمال — صُمِّم كلٌّ منها ليُظهر ما يمكن لأي نشاط تجاري أن يقدّمه لعملائه وفرق عمله.',
    primaryCta: 'استكشف المعرض',
    secondaryCta: 'تعرّف إلى خدمات IYC',
    honesty: 'جميع المشاريع هنا مفاهيم من إعداد IYC وليست أعمالًا لعملاء. العروض الحية غير متاحة للعموم بعد.',
    disciplinesEyebrow: 'ثلاثة أنواع من العمل',
    disciplinesTitle: 'الموقع والتجربة والنظام: لكلٍّ منها مشكلة يحلّها.',
    disciplinesLead: 'نُظِّم المعرض وفق ما يقدّمه كل نوع من المشاريع للنشاط التجاري، لتبدأ من المشكلة لا من التقنية.',
    disciplineCta: 'عرض المشاريع',
    disciplineCount: (n) => (n === 1 ? 'مشروع واحد' : n === 2 ? 'مشروعان' : n <= 10 ? `${n} مشاريع` : `${n} مشروعًا`),
    featuredEyebrow: 'مفاهيم مختارة',
    featuredTitle: 'ثلاثة عروض، وثلاثة طموحات مختلفة.',
    featuredLead: 'دار عطور، ومنشأة صناعية، ومؤسسة تعتمد على المعرفة — ولكلٍّ منها سبب مختلف للاستثمار في الرقمنة.',
    viewAll: 'عرض المشاريع الاثني عشر',
    statusEyebrow: 'كيف تقرأ المعرض',
    statusTitle: 'حالة واضحة وصادقة لكل مشروع.',
    statusLead: 'يوضح كل مشروع وضعه الحالي بدقة. لا يُقدَّم أي مشروع على أنه متاح فعليًا أو مُباع أو مُطبَّق لدى عميل ما لم يكن كذلك فعلًا.',
    closingTitle: 'لديك مشروع في ذهنك؟',
    closingLead: 'لا يستقبل مركز المعاينة هذا أي استفسارات. للتواصل مع IYC، تفضّل بزيارة الموقع الرسمي.',
  },
  showcase: {
    metaTitle: 'المعرض',
    metaDescription: 'تصفّح نسخ العرض التوضيحي والعروض المُخطَّطة من IYC حسب الفئة والحالة.',
    eyebrow: 'المعرض',
    title: 'اثنا عشر مفهومًا في ثلاثة مجالات.',
    lead: 'صفِّ المشاريع حسب نوع العمل أو الحالة، أو ابحث عن قطاع أو قدرة معيّنة. يُحفَظ اختيارك في عنوان الصفحة لتتمكن من مشاركته.',
    searchLabel: 'البحث في المشاريع',
    searchPlaceholder: 'قطاع أو قدرة أو اسم…',
    categoryLegend: 'نوع العمل',
    statusLegend: 'الحالة',
    all: 'الكل',
    allStatuses: 'أي حالة',
    resultAll: 'عرض جميع المشاريع ({total})',
    resultSome: 'عرض {n} من أصل {total} مشروعًا',
    emptyTitle: 'لا توجد مشاريع تطابق هذا الاختيار.',
    emptyBody: 'جرّب بحثًا أوسع، أو امسح عوامل التصفية لعرض المعرض كاملًا.',
    reset: 'مسح جميع عوامل التصفية',
    clearSearch: 'مسح البحث',
    viewDetails: 'عرض المشروع',
    filtersHint: 'تتطلب أدوات التصفية تفعيل JavaScript. من دونه تُعرض القائمة كاملة أدناه.',
  },
  detail: {
    backToShowcase: 'العودة إلى المعرض',
    context: 'السياق التجاري',
    features: 'ما يعرضه النموذج',
    plannedScope: 'النطاق المُخطَّط (قابل للتغيير)',
    journey: 'مسار العرض',
    journeyPending: 'سيُوصَف مسار العرض عندما يصبح هذا النموذج جاهزًا.',
    service: 'خدمة IYC ذات الصلة',
    serviceCta: 'اقرأ عن هذه الخدمة',
    limitations: 'الحدود والتنبيهات',
    access: 'الوصول',
    launchUnavailableTitle: 'العرض الحي لم يُطلَق بعد',
    launchUnavailableBody: 'لم تُعتمَد نسخة العرض هذه للوصول العام، ولا يوجد رابط عام لها بعد. ستُحدَّث هذه الصفحة إذا تغيّر ذلك.',
    launchPreparingTitle: 'العرض قيد الإعداد',
    launchPreparingBody: 'هذا العرض لم يكتمل بعد، ولا يوجد ما يمكن فتحه حاليًا.',
    launchAvailable: 'افتح العرض الحي',
    launchExternalNote: 'يفتح موقع عرض خارجيًا.',
    conceptNote: 'مفهوم أعدّته IYC بمبادرة منها — وليس عملًا لعميل.',
    previous: 'المشروع السابق',
    next: 'المشروع التالي',
    code: 'المرجع',
    sector: 'القطاع',
    category: 'نوع العمل',
    status: 'الحالة',
  },
  media: {
    unavailable: 'المعاينة غير متاحة',
    pending: 'ستُضاف الصور المعتمدة لاحقًا.',
    disclosures: {
      'concept-screenshot': {
        title: 'عرض مفاهيمي · لقطة شاشة',
        note: 'لقطة شاشة من عرض مفاهيمي أعدّته IYC بمبادرة منها، وليس عملًا لعميل. المنتجات المعروضة تصاميم حاسوبية توضيحية.',
      },
      'ai-editorial': {
        title: 'عرض مفاهيمي · صور بالذكاء الاصطناعي',
        note: 'لقطة شاشة من عرض مفاهيمي أعدّته IYC بمبادرة منها. الصورة الرئيسية فيها صورة تحريرية مولَّدة بالذكاء الاصطناعي وموسومة على الموقع، وليست نموذجًا مطابقًا للمنتج.',
      },
      'simulated-telemetry': {
        title: 'عرض مفاهيمي · مورّد خيالي · بيانات قياس محاكاة',
        note: 'لقطة شاشة من عرض مفاهيمي أعدّته IYC بمبادرة منها. المورّد Tessaline Twin والمنشأة خياليان، وجميع بيانات القياس محاكاة، ولا اتصال بأي معدات حقيقية.',
      },
      'local-retrieval': {
        title: 'عرض مفاهيمي · محاكاة استرجاع محلي',
        note: 'لقطة شاشة من عرض مفاهيمي أعدّته IYC بمبادرة منها. تأتي الإجابات من استرجاع داخل المتصفح على مستندات خيالية، ولا يُستخدم أي نموذج ذكاء اصطناعي فعلي.',
      },
      'original-art': {
        title: 'عرض مفاهيمي · فن رقمي أصلي',
        note: 'لقطة شاشة من عرض مفاهيمي أعدّته IYC بمبادرة منها. الأعمال فن رقمي إجرائي أصلي أُنجز لهذا المفهوم، ولا شيء معروض للبيع.',
      },
    },
  },
  services: {
    metaTitle: 'الخدمات',
    metaDescription: 'كيف تتعامل IYC مع المواقع المتميّزة والتجارب التفاعلية وأنظمة الأعمال.',
    eyebrow: 'الخدمات',
    title: 'ما الذي تبنيه IYC، ومتى يكون كلٌّ منه الخيار الأنسب.',
    lead: 'تقابل المجالات الثلاثة في المعرض ثلاث طرق يمكن أن تساعد بها IYC أي نشاط تجاري. ويعتمد الخيار الأنسب على المشكلة التي تسعى إلى حلّها.',
    includesLabel: 'يشمل عادةً',
    suitedLabel: 'يناسب',
    relatedLabel: 'مفاهيم ذات صلة',
    items: {
      'premium-websites': {
        title: 'مواقع إلكترونية متميّزة',
        lead: 'للعلامات التي يجب أن يحمل موقعها ثقل الانطباع الأول.',
        body: 'يجمع الموقع المتميّز بين التصميم التحريري، والعرض الواضح للمنتج أو الخدمة، ومسار مدروس نحو الخطوة التالية. وتستكشف مفاهيم المعرض ذلك في العطور والسيارات والعمارة والساعات والأثاث والضيافة.',
        includes: ['هيكلة العلامة والمحتوى', 'تصميم صفحات بأسلوب تحريري', 'عرض المنتجات أو الأعمال', 'أدوات تفاعلية مركّزة حيث تضيف قيمة'],
        suitedTo: 'العلامات التي تقوم على الجودة أو الحِرفة أو الأجواء، وتحتاج إلى موقع يعكس ذلك.',
      },
      'interactive-experiences': {
        title: 'تجارب تفاعلية وذكاء اصطناعي',
        lead: 'للأفكار التي تُفهَم بالاستكشاف أكثر مما تُفهَم بالقراءة.',
        body: 'تحوّل التجارب التفاعلية المنتجات أو البيانات أو المعرفة المعقدة إلى شيء يمكن التنقل فيه: توأم رقمي قائم على المحاكاة، أو مساعد معرفي، أو معرض رقمي. وحين يكون للذكاء الاصطناعي دور، يُذكَر دوره وحدوده بوضوح.',
        includes: ['تصميم المفهوم والتفاعل', 'محاكاة ببيانات نموذجية واقعية', 'واجهات بأسلوب المساعد', 'توضيح صريح لما هو محاكاة'],
        suitedTo: 'المؤسسات التي تشرح عمليات أو معارف أو ثقافة معقدة لموظفيها أو شركائها أو للجمهور.',
      },
      'business-systems': {
        title: 'أنظمة الأعمال',
        lead: 'للفرق التي تحتاج إلى أن يسير عملها اليومي على أداة واحدة متكاملة.',
        body: 'تدعم أنظمة الأعمال العمل خلف الكواليس: البيع والعمليات والخدمة. والعروض المُخطَّطة في هذا المجال قيد الإعداد، وستعتمد على بيانات نموذجية افتراضية فقط.',
        includes: ['رسم خرائط سير العمل', 'شاشات تناسب كل دور', 'نماذج أولية ببيانات نموذجية', 'التخطيط للتكامل مع الأدوات القائمة'],
        suitedTo: 'الأنشطة التي تجاوزت جداول البيانات والأدوات المتفرقة.',
      },
    },
    approachTitle: 'كيف تُصنع هذه المفاهيم',
    approach: [
      { title: 'المشكلة أولًا', body: 'ينطلق كل مفهوم من موقف تجاري حقيقي، لا من تقنية بعينها.' },
      { title: 'محاكاة صادقة', body: 'حين يكون أي جزء محاكاةً — حجزًا أو بيانات قياس أو استرجاعًا — يوضح العرض ذلك صراحةً.' },
      { title: 'ثنائي اللغة منذ البداية', body: 'يُخطَّط للعربية والإنجليزية معًا، بما في ذلك التخطيط من اليمين إلى اليسار.' },
    ],
  },
  about: {
    metaTitle: 'من نحن والتواصل',
    metaDescription: 'ما هو مركز عروض IYC، وكيف تُقرأ حالة المشاريع، وكيف تتواصل مع IYC.',
    eyebrow: 'من نحن والتواصل',
    title: 'مكتبة حيّة لمفاهيم IYC.',
    lead: 'يجمع مركز العروض نسخ العرض التوضيحي التي أعدّتها Innovate Your Code بمبادرة منها، ليكون النقاش حول القدرات مستندًا إلى شيء ملموس.',
    whatTitle: 'ما الذي تشاهده',
    whatBody: [
      'كل مشروع في هذا المعرض مفهوم أو نسخة عرض أعدّتها IYC بمبادرة منها. لا يمثّل أيٌّ منها عملًا لعميل، والأسماء التجارية المعروضة علامات مفاهيمية.',
      'بعض العروض مكتمل كنسخة عرض لكنه لم يُطلَق للعموم، وبعضها لا يزال قيد الإعداد وتظهر له صورة بديلة بدلًا من لقطة الشاشة.',
      'هذا المركز معاينة ثابتة؛ لا يجمع بيانات شخصية، ولا يستقبل استفسارات، ولا يُجري حجوزات.',
    ],
    readingTitle: 'كيف تقرأ حالة المشروع',
    contactTitle: 'تواصل مع IYC',
    contactBody: 'لاستفسارات المشاريع، يُرجى استخدام الموقع الرسمي لـ IYC. لا يتضمن مركز المعاينة هذا نموذج تواصل، ولا يرسل أي رسائل نيابةً عنك.',
    contactCta: 'زيارة iyc.global',
    contactNote: 'يفتح موقع IYC الرسمي في التبويب نفسه.',
  },
  footer: {
    statement: 'مفاهيم ونسخ عرض توضيحي من Innovate Your Code.',
    disclaimer: 'جميع المشاريع مفاهيم أعدّتها IYC بمبادرة منها وليست أعمالًا لعملاء، والأسماء التجارية المعروضة علامات مفاهيمية.',
    preview: 'نسخة معاينة — غير مفهرسة وغير مخصصة للنشر العام.',
    official: 'الموقع الرسمي',
    explore: 'استكشف',
    showcase: 'المعرض',
  },
  contactCta: 'تواصل مع IYC عبر iyc.global',
  externalLinkHint: '(موقع خارجي)',
};

export const DICTIONARIES: Record<Locale, Dictionary> = { en, ar };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
