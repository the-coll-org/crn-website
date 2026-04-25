import type { Bilingual, IconName } from "./types";

type FallbackResource = Bilingual & { href: string; kind: "emergency" | "gov" | "agency" };

type Category = { id: string; en: string; ar: string; Icon: IconName };

type ValueItem = {
  id: string;
  n: string;
  en: { t: string; body: string };
  ar: { t: string; body: string };
  accent: "blue" | "green";
};

type IsItem = Bilingual;

type Horizon = { tag: Bilingual; en: string; ar: string };

type HowStep = {
  n: string;
  icon: IconName;
  en: { t: string; body: string };
  ar: { t: string; body: string };
};

type Bring = {
  icon: IconName;
  en: { t: string; body: string };
  ar: { t: string; body: string };
};

type Need = {
  id: string;
  icon: IconName;
  en: { t: string; scope: string; count: string; body: string };
  ar: { t: string; scope: string; count: string; body: string };
};

export type CrnContent = {
  meta: {
    brand: string;
    parent: string;
    lead: string;
    lastUpdatedISO: string;
    serviceCount: number;
    organizationCount: number;
    governorates: number;
    prelaunch: boolean;
    launchDate: Bilingual;
    fallbackResources: FallbackResource[];
  };
  ui: {
    skipToHelp: Bilingual;
    languageLabel: Bilingual;
    nav: { help: Bilingual; about: Bilingual; partners: Bilingual; volunteers: Bilingual };
    liveness: {
      live: Bilingual;
      prelaunch: Bilingual;
      services: Bilingual;
      orgs: Bilingual;
      govs: Bilingual;
      updated: Bilingual;
      minutesAgo: Bilingual;
    };
  };
  band1: {
    eyebrow: Bilingual;
    headline: Bilingual;
    subhead: Bilingual;
    searchPlaceholder: Bilingual;
    searchSubmit: Bilingual;
    nearMe: Bilingual;
    categoriesLabel: Bilingual;
    categories: Category[];
    emergency: { label: Bilingual; cta: Bilingual; civil: Bilingual };
    prelaunch: { title: Bilingual; sub: Bilingual };
  };
  band2: {
    eyebrow: Bilingual;
    one_line: Bilingual;
    parentLine: Bilingual;
    valuesEyebrow: Bilingual;
    values: ValueItem[];
    isnt: { title: Bilingual; sub: Bilingual; is: IsItem[]; isnt: IsItem[] };
    horizons: { title: Bilingual; sub: Bilingual; items: Horizon[] };
    how: { title: Bilingual; sub: Bilingual; steps: HowStep[] };
  };
  band3: {
    eyebrow: Bilingual;
    orgs: {
      label: Bilingual;
      headline: Bilingual;
      register: Bilingual;
      bringsLabel: Bilingual;
      brings: Bring[];
      expectsLabel: Bilingual;
      expects: IsItem[];
      ctaPrimary: Bilingual;
      ctaSecondary: Bilingual;
      formLabels: {
        org: Bilingual;
        contact: Bilingual;
        email: Bilingual;
        sector: Bilingual;
        coverage: Bilingual;
        sectors: string[];
        sectors_ar: string[];
        consent: Bilingual;
      };
    };
    individuals: {
      label: Bilingual;
      headline: Bilingual;
      needs: Need[];
      noMoneyTitle: Bilingual;
      noMoneyBody: Bilingual;
      responsiblyLabel: Bilingual;
      responsibly: IsItem[];
      ctaPrimary: Bilingual;
      formLabels: {
        name: Bilingual;
        contact: Bilingual;
        region: Bilingual;
        skills: Bilingual;
        skillsList: string[];
        skillsList_ar: string[];
      };
    };
  };
  footer: {
    tagline: Bilingual;
    contactsTitle: Bilingual;
    contacts: { who: Bilingual; href: string; handle: string }[];
    transparencyTitle: Bilingual;
    transparency: (Bilingual & { href: string })[];
    parentTitle: Bilingual;
    parentBody: Bilingual;
    rights: Bilingual;
  };
};

export const CONTENT: CrnContent = {
  meta: {
    brand: "CRN",
    parent: "The Collective",
    lead: "Christophe El-Khoury",
    lastUpdatedISO: "2026-04-25T08:42:00+02:00",
    serviceCount: 184,
    organizationCount: 27,
    governorates: 8,
    prelaunch: true,
    launchDate: { en: "May 2026", ar: "أيار ٢٠٢٦" },
    fallbackResources: [
      { en: "Lebanese Red Cross — emergency 140", ar: "الصليب الأحمر اللبناني — طوارئ ١٤٠", href: "https://www.redcross.org.lb/", kind: "emergency" },
      { en: "Civil Defense — 125", ar: "الدفاع المدني — ١٢٥", href: "tel:125", kind: "emergency" },
      { en: "Internal Security Forces — 112", ar: "قوى الأمن الداخلي — ١١٢", href: "tel:112", kind: "emergency" },
      { en: "Government hotline — 1564 (MoSA)", ar: "الخط الساخن الحكومي — ١٥٦٤", href: "tel:1564", kind: "gov" },
      { en: "UNHCR Lebanon", ar: "مفوضية اللاجئين", href: "https://help.unhcr.org/lebanon/", kind: "agency" },
      { en: "Disaster Risk Management Unit", ar: "الوحدة الوطنية لإدارة مخاطر الكوارث", href: "https://drm.pcm.gov.lb/", kind: "gov" },
    ],
  },

  ui: {
    skipToHelp: { en: "Skip to find help", ar: "انتقل إلى طلب المساعدة" },
    languageLabel: { en: "العربية", ar: "English" },
    nav: {
      help: { en: "Find help", ar: "اطلب مساعدة" },
      about: { en: "About CRN", ar: "عن الشبكة" },
      partners: { en: "For organizations", ar: "للمنظمات" },
      volunteers: { en: "For helpers", ar: "للمتطوعين" },
    },
    liveness: {
      live: { en: "Operating", ar: "فعّالة" },
      prelaunch: { en: "Pre-launch", ar: "قبل الإطلاق" },
      services: { en: "services listed", ar: "خدمة مُدرجة" },
      orgs: { en: "partner organizations", ar: "منظمة شريكة" },
      govs: { en: "governorates", ar: "محافظات" },
      updated: { en: "Last updated", ar: "آخر تحديث" },
      minutesAgo: { en: "min ago", ar: "د. مضت" },
    },
  },

  band1: {
    eyebrow: { en: "If you need help right now", ar: "إذا بدّك مساعدة هلق" },
    headline: { en: "Find help near you", ar: "اعثر على المساعدة قربك" },
    subhead: {
      en: "Verified shelters, food, medicine and protection across Lebanon — updated by the people running them.",
      ar: "مراكز إيواء، طعام، دوا وحماية موثّقة بكل لبنان — بتنحدّث من الناس يلي عم يديروها.",
    },
    searchPlaceholder: {
      en: "What do you need? e.g. shelter, medicine, formula",
      ar: "شو بدّك؟ مثلاً: إيواء، دوا، حليب أطفال",
    },
    searchSubmit: { en: "Search", ar: "ابحث" },
    nearMe: { en: "Near me", ar: "قربي" },

    categoriesLabel: { en: "Or pick what you need", ar: "أو اختر شو بدّك" },
    categories: [
      { id: "shelter", en: "Shelter", ar: "مأوى", Icon: "IconHome" },
      { id: "food", en: "Food", ar: "طعام", Icon: "IconUtensils" },
      { id: "water", en: "Water", ar: "مياه", Icon: "IconDroplet" },
      { id: "medicine", en: "Medicine", ar: "دوا", Icon: "IconPill" },
      { id: "health", en: "Health care", ar: "رعاية صحية", Icon: "IconHeart" },
      { id: "child", en: "Child protection", ar: "حماية الأطفال", Icon: "IconShield" },
      { id: "mhpss", en: "Mental health", ar: "دعم نفسي", Icon: "IconUsers" },
      { id: "transport", en: "Transport", ar: "نقل", Icon: "IconBus" },
      { id: "docs", en: "Documents", ar: "وثائق", Icon: "IconFile" },
    ],

    emergency: {
      label: { en: "Life-threatening emergency", ar: "حالة طارئة تهدّد الحياة" },
      cta: { en: "Call Red Cross 140", ar: "اتصل بالصليب الأحمر ١٤٠" },
      civil: { en: "Civil Defense 125", ar: "الدفاع المدني ١٢٥" },
    },

    prelaunch: {
      title: {
        en: "CRN is launching soon. Until then, here are the lifelines we trust.",
        ar: "الشبكة رح تنطلق قريباً. لحين ذاك، هاي خطوط النجدة الموثوقة.",
      },
      sub: {
        en: "Save these numbers. They work today, they will work after CRN launches.",
        ar: "احفظ هالأرقام. شغّالة اليوم، ورح يضلّوا شغّالين بعد الإطلاق.",
      },
    },
  },

  band2: {
    eyebrow: { en: "About", ar: "عن المنصّة" },
    one_line: {
      en: "CRN is a neutral coordination layer that helps humanitarian actors, municipalities and communities align their efforts and respond more effectively during crises.",
      ar: "الشبكة الجماعية للإغاثة طبقة تنسيق محايدة بتساعد المنظّمات والبلديّات والمجتمعات يرتّبوا جهودهم ويستجيبوا بفعاليّة أكبر خلال الأزمات.",
    },
    parentLine: {
      en: "An initiative of The Collective — an impact-driven council of Lebanese founders, academics and legislators.",
      ar: "مبادرة من ذا كولكتيف — مجلس لبناني من المؤسّسين والأكاديميين والمشرّعين الموجّه نحو الأثر.",
    },

    valuesEyebrow: { en: "Operating commitments", ar: "التزامات تشغيليّة" },
    values: [
      {
        id: "transparency",
        n: "01",
        en: { t: "Transparency", body: 'Communication groups, codebases, and raw data are open. We operate on a "nothing to hide" basis.' },
        ar: { t: "الشفافية", body: 'مجموعات التواصل، المصدر البرمجي والبيانات الخام كلّها متاحة. نشتغل على أساس "ما في شي مخبّى".' },
        accent: "green",
      },
      {
        id: "humanity",
        n: "02",
        en: { t: "Humanity first", body: "Every design decision and every line of code serves the person in crisis — not an organization, not a system." },
        ar: { t: "الإنسان أولاً", body: "كل قرار تصميم وكل سطر برمجي بيخدم الإنسان بالأزمة — مش منظّمة، مش نظام." },
        accent: "blue",
      },
      {
        id: "collab",
        n: "03",
        en: { t: "Collaboration as infrastructure", body: "No single organization solves a crisis alone. We make coordination inevitable and decentralized autonomy a norm." },
        ar: { t: "التعاون كبنية تحتيّة", body: "ما في منظّمة وحدها بتقدر تحلّ الأزمة. منبني أنظمة التنسيق فيها حتمي والاستقلاليّة اللامركزيّة قاعدة." },
        accent: "blue",
      },
      {
        id: "realtime",
        n: "04",
        en: { t: "Real-time over polished", body: "Speed and recency matter more than presentation. We publish when verified, not when perfect." },
        ar: { t: "الفوريّة قبل التلميع", body: "السرعة والتحديث أهم من المظهر. منشر لمّا يصير الشي موثّق، مش لمّا يصير مثالي." },
        accent: "green",
      },
      {
        id: "arabic",
        n: "05",
        en: { t: "Arabic-first accessibility", body: "Information must reach people in the language they think in during a crisis. Arabic is the foundation, not an afterthought." },
        ar: { t: "العربيّة أوّلاً", body: "المعلومة لازم توصل بلغة الناس بأزماتهم. العربيّة هي الأساس، مش إضافة." },
        accent: "blue",
      },
    ],

    isnt: {
      title: { en: "What CRN is. What CRN is not.", ar: "شو هي الشبكة. وشو ما هي." },
      sub: { en: "Trust comes from clear scope, not from claims.", ar: "الثقة بتجي من وضوح النطاق، مش من الوعود." },
      is: [
        { en: "A neutral coordination layer for humanitarian actors", ar: "طبقة تنسيق محايدة للجهات الإنسانية" },
        { en: "A public directory of verified services and capacity", ar: "دليل عام للخدمات والقدرات الموثّقة" },
        { en: "Open infrastructure — code and data available to everyone", ar: "بنية تحتية مفتوحة — الكود والبيانات متاحين للجميع" },
        { en: "A complement to existing coordination bodies", ar: "مكمّل لهيئات التنسيق القائمة" },
        { en: "Arabic-first, mobile-first, low-bandwidth by design", ar: "عربيّة أولاً، موبايل أولاً، مصمّمة لإنترنت بطيء" },
      ],
      isnt: [
        { en: "A donations or payments processor", ar: "منصّة لمعالجة التبرّعات أو المدفوعات" },
        { en: "An individual case manager or beneficiary registry", ar: "إدارة حالات فرديّة أو سجل مستفيدين" },
        { en: "A central authority or decision-maker", ar: "سلطة مركزية أو جهة قرار" },
        { en: "A replacement for existing coordination bodies", ar: "بديل عن هيئات التنسيق القائمة" },
        { en: "A political actor", ar: "طرف سياسي" },
      ],
    },

    horizons: {
      title: { en: "Where we are going", ar: "وين رايحين" },
      sub: { en: "Three commitments on a timeline.", ar: "ثلاثة التزامات على جدول زمني." },
      items: [
        {
          tag: { en: "1 month", ar: "شهر" },
          en: "Become Lebanon's go-to platform for crisis information — reaching 10,000 people and spreading organically across social media and community groups.",
          ar: "نصير منصّة لبنان الأولى لمعلومات الأزمات — نوصل لـ١٠٬٠٠٠ شخص وننتشر عضوياً عبر الشبكات الاجتماعية ومجموعات المجتمع.",
        },
        {
          tag: { en: "Summer 2026", ar: "صيف ٢٠٢٦" },
          en: "Every humanitarian organization in Lebanon shares data with the platform — manually or via automated feeds — building the country's first real-time aid directory.",
          ar: "كل منظّمة إنسانية بلبنان عم بتشارك بياناتها — يدوياً أو عبر تغذيات تلقائية — لنبني أول دليل مساعدات لحظي بالبلد.",
        },
        {
          tag: { en: "Long-term", ar: "بعيد المدى" },
          en: "Transform Lebanon's culture around data — proving that transparent, accessible information infrastructure can be built by the people, for the people.",
          ar: "نغيّر ثقافة لبنان حول البيانات — نثبت إنّو البنية التحتية الشفّافة المتاحة فينا نبنيها من الناس، للناس.",
        },
      ],
    },

    how: {
      title: { en: "How CRN works", ar: "كيف بتشتغل الشبكة" },
      sub: { en: "Structured, standardized, low-friction information sharing.", ar: "مشاركة معلومات منظّمة، موحّدة، وبأقل احتكاك." },
      steps: [
        {
          n: "01",
          icon: "IconLayers",
          en: { t: "Aggregate", body: "Partner organizations submit operational updates — services, locations, capacity, hours — through a shared schema." },
          ar: { t: "تجميع", body: "المنظّمات الشريكة بتقدّم تحديثات تشغيلية — خدمات، مواقع، طاقة، ساعات — حسب قالب موحّد." },
        },
        {
          n: "02",
          icon: "IconCheck",
          en: { t: "Verify", body: "Each update carries a source, a timestamp, and a verification trail. Conflicts are flagged, not silently overwritten." },
          ar: { t: "توثيق", body: "كل تحديث بيحمل مصدر، توقيت، ومسار توثيق. التعارضات بتنبّه، ما بتنطمس بصمت." },
        },
        {
          n: "03",
          icon: "IconNetwork",
          en: { t: "Coordinate", body: "Coverage gaps, duplicated efforts and pressure points become visible to every responder — and to anyone who needs help." },
          ar: { t: "تنسيق", body: "فجوات التغطية والازدواجية ونقاط الضغط بتصير ظاهرة لكل المستجيبين — ولكل شخص محتاج مساعدة." },
        },
      ],
    },
  },

  band3: {
    eyebrow: { en: "Contribute", ar: "شارِك" },

    orgs: {
      label: { en: "For organizations", ar: "للمنظّمات" },
      headline: {
        en: "Share verified operational updates so displaced people and responders can access them in one place.",
        ar: "شارك تحديثاتك التشغيلية الموثّقة لتوصل للنازحين والمستجيبين بمكان واحد.",
      },
      register: { en: "Infrastructure register", ar: "سجلّ البنية" },

      bringsLabel: { en: "What CRN brings partners", ar: "شو بتقدّم الشبكة للشركاء" },
      brings: [
        {
          icon: "IconEye",
          en: { t: "Visibility & situational awareness", body: "See who is doing what, where, and when. Identify coverage gaps and emerging pressure points in real time." },
          ar: { t: "رؤية ومعرفة بالوضع", body: "شوف مين عم يعمل شو، وين، وإيمتى. حدّد فجوات التغطية ونقاط الضغط بالوقت الفعلي." },
        },
        {
          icon: "IconLayers",
          en: { t: "Reduced duplication", body: "Make interventions publicly visible to other actors. Stop overlapping the same neighborhood three times." },
          ar: { t: "تقليل الازدواجية", body: "خلّي تدخّلاتك ظاهرة لباقي الفاعلين. وقّف تكرار نفس الحي ثلاث مرّات." },
        },
        {
          icon: "IconClock",
          en: { t: "Operational efficiency", body: "Less time on manual coordination and reporting. More time on impact." },
          ar: { t: "كفاءة تشغيلية", body: "وقت أقل على التنسيق والتقارير اليدوية. وقت أكتر على الأثر." },
        },
        {
          icon: "IconNetwork",
          en: { t: "Multi-stakeholder ecosystem", body: "NGOs, municipalities, grassroots, universities, diaspora and private sector contributors in one coordination layer." },
          ar: { t: "منظومة متعدّدة الأطراف", body: "منظّمات، بلديّات، مبادرات قاعدية، جامعات، اغتراب وقطاع خاص بطبقة تنسيق واحدة." },
        },
        {
          icon: "IconUsers",
          en: { t: "Youth capacity support", body: "Trained interns and Speedrunner program students help with data collection, research and operations." },
          ar: { t: "دعم بطاقة شبابية", body: "متدرّبون مدرَّبون وطلاب برنامج Speedrunner بيساعدوا بجمع البيانات والبحث والعمليّات." },
        },
        {
          icon: "IconShield",
          en: { t: "Neutral, non-competitive", body: "Not a political actor. Not a coordination body replacement. You retain full operational autonomy." },
          ar: { t: "محايدة وغير منافِسة", body: "مش طرف سياسي. مش بديل عن هيئات التنسيق. بتضل عندك استقلاليتك الكاملة." },
        },
      ],

      expectsLabel: { en: "What we expect from partners", ar: "شو منتوقّع من الشركاء" },
      expects: [
        { en: "Continuously share and update operational information", ar: "مشاركة وتحديث المعلومات التشغيلية بشكل مستمر" },
        { en: "Use the platform to coordinate and align efforts", ar: "استخدام المنصّة للتنسيق ومحاذاة الجهود" },
        { en: "Maintain data accuracy and freshness", ar: "الحفاظ على دقّة وحداثة البيانات" },
        { en: "Engage with other actors when collaboration is relevant", ar: "التفاعل مع باقي الفاعلين عند الحاجة للتعاون" },
        { en: "Provide feedback to improve the platform", ar: "تقديم ملاحظات لتطوير المنصّة" },
      ],

      ctaPrimary: { en: "Become a partner organization", ar: "انضمّ كمنظّمة شريكة" },
      ctaSecondary: { en: "Schedule a coordination call", ar: "احجز اتصال تنسيق" },

      formLabels: {
        org: { en: "Organization", ar: "المنظّمة" },
        contact: { en: "Contact name", ar: "اسم الشخص المسؤول" },
        email: { en: "Work email", ar: "البريد الإلكتروني المهني" },
        sector: { en: "Primary sector", ar: "القطاع الأساسي" },
        coverage: { en: "Areas covered", ar: "المناطق المغطّاة" },
        sectors: ["Shelter", "Food security", "Health", "WASH", "Protection", "Education", "MHPSS", "Cash & livelihoods", "Other"],
        sectors_ar: ["مأوى", "أمن غذائي", "صحة", "مياه وصرف", "حماية", "تعليم", "صحة نفسية", "نقدي ومعيشة", "غير ذلك"],
        consent: {
          en: "I confirm this organization is real and I am authorized to register it.",
          ar: "بأكّد إنّو هالمنظّمة حقيقية وعندي صلاحية تسجيلها.",
        },
      },
    },

    individuals: {
      label: { en: "For individuals who want to help", ar: "للأفراد يلي بدّن يساعدوا" },
      headline: {
        en: "Specific, verified ways you can help this week.",
        ar: "طرق محدّدة وموثّقة تقدر تساعد فيها هالأسبوع.",
      },

      needs: [
        {
          id: "host",
          icon: "IconHome",
          en: { t: "Hosting capacity", scope: "Bekaa & Mount Lebanon", count: "38 families", body: "Verified host families needed for displaced households for short stays of 3–14 nights." },
          ar: { t: "استضافة عائلات", scope: "البقاع وجبل لبنان", count: "٣٨ عائلة", body: "عائلات مضيفة موثّقة لاستضافة عائلات نازحة لإقامات قصيرة من ٣ إلى ١٤ ليلة." },
        },
        {
          id: "drive",
          icon: "IconBus",
          en: { t: "Volunteer drivers", scope: "Beirut → North", count: "12 trips", body: "Drivers with safe vehicles to transport non-urgent supplies to verified shelters this week." },
          ar: { t: "سائقون متطوّعون", scope: "بيروت إلى الشمال", count: "١٢ رحلة", body: "سائقون بسيارات آمنة لنقل مساعدات غير عاجلة لمراكز إيواء موثّقة هالأسبوع." },
        },
        {
          id: "skills",
          icon: "IconHandshake",
          en: { t: "Specialized skills", scope: "Country-wide (remote ok)", count: "21 roles", body: "Doctors, lawyers, translators (Ar/En/Fr), mental health practitioners, frontend engineers." },
          ar: { t: "مهارات متخصّصة", scope: "كلّ لبنان (عن بعد متاح)", count: "٢١ دور", body: "أطباء، محامون، مترجمون (عربي/إنكليزي/فرنسي)، اختصاصيو دعم نفسي، مهندسو واجهات." },
        },
        {
          id: "inkind",
          icon: "IconFile",
          en: { t: "In-kind needs", scope: "Verified shelters", count: "6 lists", body: "Specific item lists from shelters — sized, counted, dated. Never generic appeals." },
          ar: { t: "احتياجات عينيّة", scope: "مراكز موثّقة", count: "٦ قوائم", body: "قوائم بنود محدّدة من مراكز الإيواء — بالحجم والعدد والتاريخ. مش نداءات عامّة." },
        },
      ],

      noMoneyTitle: {
        en: "CRN does not handle donations or payments.",
        ar: "الشبكة ما بتاخد أو بتعطي تبرّعات أو دفعات.",
      },
      noMoneyBody: {
        en: "We will never ask for money, bank details, or process transactions on your behalf. If anyone claiming to be CRN does, report it.",
        ar: "ما رح نطلب منك مصاري، تفاصيل بنكيّة، أو نعمل أي معاملة باسمك. إذا حدا ادّعى إنّو من الشبكة وطلب هيك، بلّغ عنّو.",
      },

      responsiblyLabel: { en: "Help responsibly", ar: "ساعد بمسؤوليّة" },
      responsibly: [
        { en: "Send only what verified shelters specifically asked for, in the quantities they listed.", ar: "ابعت بس يلي طلبتو مراكز الإيواء الموثّقة، وبالكميّات يلي ذكروها." },
        { en: "Do not amplify unverified appeals on social media — confirm with the listing first.", ar: "ما تعزّز نداءات غير موثّقة على التواصل — أكّد من الإدراج أوّلاً." },
        { en: "Coordinate with local volunteers before showing up. Duplicated effort costs lives elsewhere.", ar: "نسّق مع المتطوّعين المحليّين قبل ما توصل. الازدواجية بتكلّف أرواح بمكان تاني." },
        { en: "Respect the dignity and privacy of displaced people. No photos, no names, no stories without consent.", ar: "احترم كرامة وخصوصية النازحين. لا صور، لا أسماء، لا قصص بدون موافقة." },
      ],

      ctaPrimary: { en: "Sign up to help", ar: "سجّل لتساعد" },
      formLabels: {
        name: { en: "Your name", ar: "اسمك" },
        contact: { en: "How to reach you", ar: "كيف منوصلك (واتساب/إيميل)" },
        region: { en: "Where you are", ar: "وين أنت" },
        skills: { en: "How you can help", ar: "كيف بتقدر تساعد" },
        skillsList: ["Hosting", "Driving", "Translation", "Medical", "Legal", "MHPSS", "Tech / data", "Other"],
        skillsList_ar: ["استضافة", "نقل", "ترجمة", "طبّي", "قانوني", "دعم نفسي", "تقني / بيانات", "غير ذلك"],
      },
    },
  },

  footer: {
    tagline: {
      en: "Connecting humans to receive and provide help while managing crises.",
      ar: "ربط الأفراد بالجهات لتقديم المساعدة وتلقّيها بما يساهم في إدارة الأزمات بفعاليّة.",
    },
    contactsTitle: { en: "Contact", ar: "تواصل" },
    contacts: [
      { who: { en: "Affected people", ar: "الأشخاص المتأثّرون" }, href: "#support", handle: "support@crn.lb" },
      { who: { en: "Organizations", ar: "المنظّمات" }, href: "mailto:partners@crn.lb", handle: "partners@crn.lb" },
      { who: { en: "Individual helpers", ar: "الأفراد المتطوّعون" }, href: "mailto:helpers@crn.lb", handle: "helpers@crn.lb" },
    ],
    transparencyTitle: { en: "Transparency", ar: "الشفافيّة" },
    transparency: [
      { en: "Open codebases on GitHub", ar: "مصدر مفتوح على GitHub", href: "https://github.com/" },
      { en: "Public data & schemas", ar: "بيانات ومخطّطات عامّة", href: "#data" },
      { en: "Privacy & data handling policy", ar: "سياسة الخصوصيّة والبيانات", href: "#privacy" },
      { en: "Verification & moderation rules", ar: "قواعد التوثيق والإشراف", href: "#verification" },
    ],
    parentTitle: { en: "About", ar: "عن المبادرة" },
    parentBody: {
      en: "An initiative of The Collective, an impact-driven council of Lebanese founders, academics and legislators. Led by Christophe El-Khoury.",
      ar: "مبادرة من ذا كولكتيف، مجلس لبناني للمؤسّسين والأكاديميين والمشرّعين الموجّه نحو الأثر. بقيادة كريستوف الخوري.",
    },
    rights: { en: "© 2026 The Collective Relief Network", ar: "© ٢٠٢٦ الشبكة الجماعية للإغاثة" },
  },
};
