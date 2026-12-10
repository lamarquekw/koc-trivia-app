// Draft question bank. Every question is bilingual (English + Arabic).
// `source` records where the fact comes from so a KOC reviewer can check it.
// `reviewed: false` = drafted by Claude, still needs review by KOC staff.

export type Lang = "en" | "ar";
export type Text = Record<Lang, string>;

export type CategoryId = "history" | "marine-hse" | "marine-tech" | "general";
export type Difficulty = "easy" | "medium" | "hard";
export type QuestionType = "multiple" | "truefalse";

export type Question = {
  id: string;
  category: CategoryId;
  difficulty: Difficulty;
  type: QuestionType;
  question: Text;
  options: Text[];
  answer: number; // index into options
  explanation: Text;
  source: string;
  reviewed: boolean;
};

export const categories: { id: CategoryId; name: Text; blurb: Text }[] = [
  {
    id: "history",
    name: { en: "KOC History", ar: "تاريخ شركة نفط الكويت" },
    blurb: {
      en: "From 1934 to today: discoveries, first exports and reconstruction.",
      ar: "من عام 1934 حتى اليوم: الاكتشافات وأول تصدير وإعادة الإعمار.",
    },
  },
  {
    id: "marine-hse",
    name: { en: "KOC Marine HSE", ar: "الصحة والسلامة والبيئة البحرية" },
    blurb: {
      en: "Health, safety and environment at the terminals and on board.",
      ar: "الصحة والسلامة والبيئة في الموانئ وعلى متن السفن.",
    },
  },
  {
    id: "marine-tech",
    name: {
      en: "KOC Marine, Maintenance & Technical",
      ar: "الصيانة والشؤون الفنية البحرية",
    },
    blurb: {
      en: "Contracts, drydock, class, mechanical and insurance.",
      ar: "العقود والحوض الجاف والتصنيف والميكانيكا والتأمين.",
    },
  },
  {
    id: "general",
    name: { en: "General KOC", ar: "أسئلة عامة عن الشركة" },
    blurb: {
      en: "Operations, fields, strategy and the company today.",
      ar: "العمليات والحقول والاستراتيجية والشركة اليوم.",
    },
  },
];

const KOC_HISTORY = "kockw.com – Profile › History";
const KOC_FIRES = "kockw.com – Profile › History › Oil Fires";
const KOC_OPS = "kockw.com – Profile › Operations";
const KOC_ABOUT = "kockw.com – Profile › About us / Our Vision";
const INDUSTRY = "General maritime standard – draft, check against KOC procedures";

const TF: Text[] = [
  { en: "True", ar: "صح" },
  { en: "False", ar: "خطأ" },
];

export const questions: Question[] = [
  // ---------------- KOC History ----------------
  {
    id: "h1",
    category: "history",
    difficulty: "easy",
    type: "multiple",
    question: {
      en: "In which year was the Kuwait Oil Company established?",
      ar: "في أي عام تأسست شركة نفط الكويت؟",
    },
    options: [
      { en: "1934", ar: "1934" },
      { en: "1938", ar: "1938" },
      { en: "1946", ar: "1946" },
      { en: "1975", ar: "1975" },
    ],
    answer: 0,
    explanation: {
      en: "Kuwait Oil Company Limited was established in 1934 as a joint venture of Anglo-Persian (later BP) and Gulf Oil (now Chevron).",
      ar: "تأسست شركة نفط الكويت المحدودة عام 1934 كمشروع مشترك بين الشركة الأنجلو-فارسية (بي بي لاحقاً) وشركة غلف أويل (شيفرون حالياً).",
    },
    source: KOC_HISTORY,
    reviewed: false,
  },
  {
    id: "h2",
    category: "history",
    difficulty: "easy",
    type: "multiple",
    question: {
      en: "In which field was oil first discovered in commercial quantities in 1938?",
      ar: "في أي حقل اكتُشف النفط بكميات تجارية لأول مرة عام 1938؟",
    },
    options: [
      { en: "Sabriya", ar: "الصابرية" },
      { en: "Burgan", ar: "برقان" },
      { en: "Raudhatain", ar: "الروضتين" },
      { en: "Minagish", ar: "المناقيش" },
    ],
    answer: 1,
    explanation: {
      en: "Oil was discovered in commercial quantities in the Burgan field in 1938.",
      ar: "اكتُشف النفط بكميات تجارية في حقل برقان عام 1938.",
    },
    source: KOC_HISTORY,
    reviewed: false,
  },
  {
    id: "h3",
    category: "history",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Who inaugurated the export of Kuwait's first crude oil shipment in June 1946?",
      ar: "من دشّن تصدير أول شحنة من النفط الخام الكويتي في يونيو 1946؟",
    },
    options: [
      { en: "Sheikh Ahmad Al-Jaber Al-Sabah", ar: "الشيخ أحمد الجابر الصباح" },
      { en: "Sheikh Abdullah Al-Salem Al-Sabah", ar: "الشيخ عبدالله السالم الصباح" },
      { en: "Sheikh Sabah Al-Ahmad Al-Jaber Al-Sabah", ar: "الشيخ صباح الأحمد الجابر الصباح" },
      { en: "Sheikh Jaber Al-Ahmad Al-Sabah", ar: "الشيخ جابر الأحمد الصباح" },
    ],
    answer: 0,
    explanation: {
      en: "The late Amir, His Highness Sheikh Ahmad Al-Jaber Al-Sabah, inaugurated the first crude export in June 1946.",
      ar: "دشّن أمير الكويت الراحل سمو الشيخ أحمد الجابر الصباح أول تصدير للنفط الخام في يونيو 1946.",
    },
    source: KOC_HISTORY,
    reviewed: false,
  },
  {
    id: "h4",
    category: "history",
    difficulty: "easy",
    type: "truefalse",
    question: {
      en: "KOC became 100% owned by the Kuwaiti government in 1975.",
      ar: "أصبحت شركة نفط الكويت مملوكة بالكامل للحكومة الكويتية عام 1975.",
    },
    options: TF,
    answer: 0,
    explanation: {
      en: "True. KOC was nationalised in 1975 and became 100 percent government-owned.",
      ar: "صح. أُمِّمت الشركة عام 1975 وأصبحت مملوكة للحكومة بنسبة 100٪.",
    },
    source: KOC_HISTORY,
    reviewed: false,
  },
  {
    id: "h5",
    category: "history",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Premium light crude (API 52) was discovered in 2005 in which field?",
      ar: "في أي حقل اكتُشف النفط الخفيف الممتاز (API 52) عام 2005؟",
    },
    options: [
      { en: "Burgan", ar: "برقان" },
      { en: "Sabriya", ar: "الصابرية" },
      { en: "Wafra", ar: "الوفرة" },
      { en: "Ahmadi", ar: "الأحمدي" },
    ],
    answer: 1,
    explanation: {
      en: "In 2005 premium light crude of API 52 was discovered in the Sabriya field.",
      ar: "في عام 2005 اكتُشف نفط خفيف ممتاز بدرجة API 52 في حقل الصابرية.",
    },
    source: KOC_HISTORY,
    reviewed: false,
  },
  {
    id: "h6",
    category: "history",
    difficulty: "hard",
    type: "multiple",
    question: {
      en: "The Kuwait Wild Well Killers extinguished their first burning well in 1991 in a record time of:",
      ar: "أطفأ فريق إطفاء الآبار الكويتي أول بئر مشتعلة عام 1991 في زمن قياسي قدره:",
    },
    options: [
      { en: "12 minutes", ar: "12 دقيقة" },
      { en: "2 hours", ar: "ساعتان" },
      { en: "1 day", ar: "يوم واحد" },
      { en: "3 days", ar: "3 أيام" },
    ],
    answer: 0,
    explanation: {
      en: "The team, formed on 9 September 1991, put out its first burning well in a record 12 minutes.",
      ar: "أطفأ الفريق، الذي تأسس في 9 سبتمبر 1991، أول بئر مشتعلة في زمن قياسي بلغ 12 دقيقة.",
    },
    source: KOC_FIRES,
    reviewed: false,
  },
  {
    id: "h7",
    category: "history",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "What was the name of KOC's post-invasion reconstruction project that followed 'Al Awda'?",
      ar: "ما اسم مشروع إعادة الإعمار الذي تلا مشروع «العودة» بعد الغزو؟",
    },
    options: [
      { en: "Al Ta'meer", ar: "التعمير" },
      { en: "Al Amal", ar: "الأمل" },
      { en: "Al Nahda", ar: "النهضة" },
      { en: "Al Bena'a", ar: "البناء" },
    ],
    answer: 0,
    explanation: {
      en: "After 'Al Awda' (The Return), the project was renamed 'Al Ta'meer' (The Reconstruction) to rehabilitate gathering centres and restore production.",
      ar: "بعد مشروع «العودة» أُعيدت تسميته «التعمير» لإعادة تأهيل مراكز التجميع واستعادة الإنتاج.",
    },
    source: KOC_FIRES,
    reviewed: false,
  },

  // ---------------- KOC Marine HSE ----------------
  {
    id: "s1",
    category: "marine-hse",
    difficulty: "easy",
    type: "multiple",
    question: {
      en: "Which international guide is the main safety reference for oil tankers and terminals?",
      ar: "ما الدليل الدولي الذي يُعد المرجع الأساسي للسلامة في ناقلات النفط والموانئ؟",
    },
    options: [
      { en: "ISGOTT", ar: "ISGOTT" },
      { en: "IMDG Code", ar: "مدونة IMDG" },
      { en: "COLREGs", ar: "COLREGs" },
      { en: "ISPS Code", ar: "مدونة ISPS" },
    ],
    answer: 0,
    explanation: {
      en: "ISGOTT – the International Safety Guide for Oil Tankers and Terminals – covers safe operations at the ship/shore interface.",
      ar: "دليل ISGOTT (الدليل الدولي للسلامة لناقلات النفط والموانئ) يغطي سلامة العمليات بين السفينة والرصيف.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "s2",
    category: "marine-hse",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Which MARPOL Annex deals with prevention of pollution by oil?",
      ar: "أي ملحق من اتفاقية ماربول يتناول منع التلوث بالنفط؟",
    },
    options: [
      { en: "Annex I", ar: "الملحق الأول" },
      { en: "Annex II", ar: "الملحق الثاني" },
      { en: "Annex IV", ar: "الملحق الرابع" },
      { en: "Annex VI", ar: "الملحق السادس" },
    ],
    answer: 0,
    explanation: {
      en: "MARPOL Annex I covers oil pollution. Annex VI covers air emissions from ships.",
      ar: "الملحق الأول من ماربول يتناول التلوث بالنفط، أما الملحق السادس فيتناول انبعاثات الهواء من السفن.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "s3",
    category: "marine-hse",
    difficulty: "easy",
    type: "truefalse",
    question: {
      en: "A permit to work is needed before hot work such as welding on a tanker or at a terminal.",
      ar: "يلزم الحصول على تصريح عمل قبل تنفيذ أعمال ساخنة مثل اللحام على ناقلة أو في الميناء.",
    },
    options: TF,
    answer: 0,
    explanation: {
      en: "True. Hot work needs a permit to work, gas testing and a fire watch before it starts.",
      ar: "صح. تتطلب الأعمال الساخنة تصريح عمل وفحص الغازات ومراقب حريق قبل البدء.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "s4",
    category: "marine-hse",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Before anyone enters a cargo tank, the atmosphere should normally show oxygen of about:",
      ar: "قبل دخول أي شخص إلى خزان الشحن، يجب أن تكون نسبة الأكسجين في الجو عادةً حوالي:",
    },
    options: [
      { en: "21% by volume", ar: "21٪ من الحجم" },
      { en: "15% by volume", ar: "15٪ من الحجم" },
      { en: "8% by volume", ar: "8٪ من الحجم" },
      { en: "30% by volume", ar: "30٪ من الحجم" },
    ],
    answer: 0,
    explanation: {
      en: "Enclosed-space entry needs about 21% oxygen, hydrocarbons below 1% LFL and toxic gases below their limits.",
      ar: "يتطلب دخول الأماكن المغلقة نسبة أكسجين حوالي 21٪، وهيدروكربونات أقل من 1٪ من الحد الأدنى للاشتعال، وغازات سامة دون حدودها.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "s5",
    category: "marine-hse",
    difficulty: "hard",
    type: "multiple",
    question: {
      en: "Why are cargo tanks on crude tankers kept inerted?",
      ar: "لماذا تُحفظ خزانات الشحن في ناقلات النفط الخام في حالة خاملة (مُعالجة بالغاز الخامل)؟",
    },
    options: [
      { en: "To keep oxygen below 8% so the tank cannot ignite", ar: "لإبقاء الأكسجين أقل من 8٪ حتى لا يشتعل الخزان" },
      { en: "To cool the cargo", ar: "لتبريد الشحنة" },
      { en: "To speed up discharge", ar: "لتسريع التفريغ" },
      { en: "To stop corrosion only", ar: "لمنع التآكل فقط" },
    ],
    answer: 0,
    explanation: {
      en: "Inert gas keeps the tank atmosphere at 8% oxygen or less, too little for hydrocarbon vapour to burn.",
      ar: "يحافظ الغاز الخامل على نسبة أكسجين 8٪ أو أقل في الخزان، وهي نسبة لا تكفي لاشتعال أبخرة الهيدروكربونات.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "s6",
    category: "marine-hse",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Which toxic gas, smelling of rotten eggs at low levels, is a key hazard with sour crude?",
      ar: "ما الغاز السام ذو رائحة البيض الفاسد بتركيزات منخفضة الذي يُعد خطراً رئيسياً مع النفط الحامض؟",
    },
    options: [
      { en: "Hydrogen sulphide (H₂S)", ar: "كبريتيد الهيدروجين (H₂S)" },
      { en: "Carbon dioxide (CO₂)", ar: "ثاني أكسيد الكربون (CO₂)" },
      { en: "Nitrogen (N₂)", ar: "النيتروجين (N₂)" },
      { en: "Methane (CH₄)", ar: "الميثان (CH₄)" },
    ],
    answer: 0,
    explanation: {
      en: "H₂S deadens the sense of smell at higher levels, so personal gas detectors are relied on, not smell.",
      ar: "يُفقد H₂S حاسة الشم عند التركيزات الأعلى، لذا يُعتمد على أجهزة كشف الغاز الشخصية وليس على الرائحة.",
    },
    source: INDUSTRY,
    reviewed: false,
  },

  // ---------------- KOC Marine, Maintenance & Technical ----------------
  {
    id: "t1",
    category: "marine-tech",
    difficulty: "easy",
    type: "multiple",
    question: {
      en: "In marine insurance, what does 'P&I' stand for?",
      ar: "في التأمين البحري، ماذا يعني اختصار «P&I»؟",
    },
    options: [
      { en: "Protection and Indemnity", ar: "الحماية والتعويض" },
      { en: "Property and Insurance", ar: "الممتلكات والتأمين" },
      { en: "Port and Inspection", ar: "الميناء والتفتيش" },
      { en: "Personnel and Injury", ar: "الأفراد والإصابات" },
    ],
    answer: 0,
    explanation: {
      en: "P&I clubs cover third-party liabilities such as crew injury, pollution and damage to cargo.",
      ar: "تغطي نوادي الحماية والتعويض مسؤوليات الطرف الثالث مثل إصابات الطاقم والتلوث وتلف البضائع.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "t2",
    category: "marine-tech",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Which insurance covers physical damage to the vessel itself?",
      ar: "ما نوع التأمين الذي يغطي الأضرار المادية التي تلحق بالسفينة نفسها؟",
    },
    options: [
      { en: "Hull & Machinery (H&M)", ar: "تأمين البدن والآلات (H&M)" },
      { en: "P&I", ar: "الحماية والتعويض (P&I)" },
      { en: "Freight, Demurrage & Defence (FD&D)", ar: "الشحن والغرامات والدفاع (FD&D)" },
      { en: "Loss of Hire only", ar: "فقدان الإيجار فقط" },
    ],
    answer: 0,
    explanation: {
      en: "Hull & Machinery insurance covers damage to the ship's hull and machinery. P&I covers liabilities to others.",
      ar: "يغطي تأمين البدن والآلات أضرار هيكل السفينة وآلاتها، بينما يغطي تأمين الحماية والتعويض المسؤوليات تجاه الغير.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "t3",
    category: "marine-tech",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "How often is a ship's class renewal (special) survey normally carried out?",
      ar: "كم مرة يُجرى عادةً مسح التجديد (المسح الخاص) لتصنيف السفينة؟",
    },
    options: [
      { en: "Every 5 years", ar: "كل 5 سنوات" },
      { en: "Every year", ar: "كل سنة" },
      { en: "Every 2 years", ar: "كل سنتين" },
      { en: "Every 10 years", ar: "كل 10 سنوات" },
    ],
    answer: 0,
    explanation: {
      en: "Class runs on a 5-year cycle: annual surveys, an intermediate survey, and a renewal survey every 5 years.",
      ar: "يسير التصنيف على دورة مدتها 5 سنوات: مسوحات سنوية ومسح وسيط ومسح تجديد كل 5 سنوات.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "t4",
    category: "marine-tech",
    difficulty: "hard",
    type: "multiple",
    question: {
      en: "Under SOLAS, how many inspections of the outside of the ship's bottom are normally needed in each 5-year period?",
      ar: "وفق اتفاقية سولاس، كم عدد فحوصات القاع الخارجي للسفينة المطلوبة عادةً خلال كل فترة 5 سنوات؟",
    },
    options: [
      { en: "Two, with no more than 36 months between them", ar: "اثنان، بحيث لا تزيد المدة بينهما عن 36 شهراً" },
      { en: "One", ar: "واحد" },
      { en: "Five, one every year", ar: "خمسة، واحد كل سنة" },
      { en: "None, only when damaged", ar: "لا شيء، فقط عند حدوث ضرر" },
    ],
    answer: 0,
    explanation: {
      en: "Two bottom inspections in each 5-year period, one at the renewal survey, with no more than 36 months between them. This sets the drydock rhythm.",
      ar: "فحصان للقاع في كل فترة 5 سنوات، أحدهما عند مسح التجديد، ولا تزيد المدة بينهما عن 36 شهراً، وهذا ما يحدد مواعيد الحوض الجاف.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "t5",
    category: "marine-tech",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "What is the main job of a fuel oil purifier in the engine room?",
      ar: "ما الوظيفة الرئيسية لجهاز تنقية الوقود في غرفة المحركات؟",
    },
    options: [
      { en: "Remove water and solids from fuel by centrifugal force", ar: "إزالة الماء والشوائب من الوقود بالقوة الطاردة المركزية" },
      { en: "Raise fuel pressure for injection", ar: "رفع ضغط الوقود للحقن" },
      { en: "Cool the fuel before storage", ar: "تبريد الوقود قبل تخزينه" },
      { en: "Mix fuel with lube oil", ar: "خلط الوقود بزيت التشحيم" },
    ],
    answer: 0,
    explanation: {
      en: "A purifier is a high-speed centrifuge that separates water and sludge from the fuel before it reaches the engine.",
      ar: "جهاز التنقية هو جهاز طرد مركزي عالي السرعة يفصل الماء والرواسب عن الوقود قبل وصوله إلى المحرك.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "t6",
    category: "marine-tech",
    difficulty: "hard",
    type: "multiple",
    question: {
      en: "Which organisation publishes widely used standard maritime contracts, such as SUPPLYTIME and the REPAIRCON ship repair contract?",
      ar: "ما المنظمة التي تصدر عقوداً بحرية قياسية واسعة الاستخدام مثل SUPPLYTIME وعقد إصلاح السفن REPAIRCON؟",
    },
    options: [
      { en: "BIMCO", ar: "بيمكو (BIMCO)" },
      { en: "IMO", ar: "المنظمة البحرية الدولية (IMO)" },
      { en: "IACS", ar: "الرابطة الدولية لهيئات التصنيف (IACS)" },
      { en: "OCIMF", ar: "منتدى شركات النفط البحري (OCIMF)" },
    ],
    answer: 0,
    explanation: {
      en: "BIMCO drafts standard charter parties and contracts. IMO writes conventions, IACS sets class requirements, OCIMF issues tanker guidance.",
      ar: "تصدر بيمكو عقود الإيجار والعقود القياسية، بينما تضع المنظمة البحرية الدولية الاتفاقيات، وتضع IACS متطلبات التصنيف، ويصدر OCIMF إرشادات الناقلات.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "t7",
    category: "marine-tech",
    difficulty: "easy",
    type: "truefalse",
    question: {
      en: "A classification society (such as ABS, DNV or Lloyd's Register) sets and checks technical standards for ships.",
      ar: "تضع هيئة التصنيف (مثل ABS أو DNV أو لويدز ريجستر) المعايير الفنية للسفن وتتحقق منها.",
    },
    options: TF,
    answer: 0,
    explanation: {
      en: "True. Class societies set rules for hull and machinery and survey ships to keep them 'in class'.",
      ar: "صح. تضع هيئات التصنيف قواعد للبدن والآلات وتجري مسوحات للسفن للحفاظ على تصنيفها.",
    },
    source: INDUSTRY,
    reviewed: false,
  },

  // ---------------- General KOC ----------------
  {
    id: "g1",
    category: "general",
    difficulty: "easy",
    type: "multiple",
    question: {
      en: "KOC is a subsidiary of which corporation?",
      ar: "شركة نفط الكويت هي شركة تابعة لأي مؤسسة؟",
    },
    options: [
      { en: "Kuwait Petroleum Corporation (KPC)", ar: "مؤسسة البترول الكويتية" },
      { en: "Kuwait National Petroleum Company (KNPC)", ar: "شركة البترول الوطنية الكويتية" },
      { en: "Kuwait Oil Tanker Company (KOTC)", ar: "شركة ناقلات النفط الكويتية" },
      { en: "Kuwait Investment Authority (KIA)", ar: "الهيئة العامة للاستثمار" },
    ],
    answer: 0,
    explanation: {
      en: "KOC is a subsidiary of KPC, established in January 1980 to bring the state oil companies under one umbrella.",
      ar: "شركة نفط الكويت تابعة لمؤسسة البترول الكويتية التي أُنشئت في يناير 1980 لتجمع الشركات النفطية الحكومية تحت مظلة واحدة.",
    },
    source: KOC_OPS,
    reviewed: false,
  },
  {
    id: "g2",
    category: "general",
    difficulty: "easy",
    type: "multiple",
    question: {
      en: "The Burgan field is described by KOC as the world's ___ largest oil field.",
      ar: "تصف شركة نفط الكويت حقل برقان بأنه ___ أكبر حقل نفطي في العالم.",
    },
    options: [
      { en: "Second", ar: "ثاني" },
      { en: "First", ar: "أول" },
      { en: "Fifth", ar: "خامس" },
      { en: "Tenth", ar: "عاشر" },
    ],
    answer: 0,
    explanation: {
      en: "KOC calls Burgan 'the jewel in the crown' of its production and the second largest oil field in the world.",
      ar: "تصف الشركة حقل برقان بأنه «درة التاج» في عمليات الإنتاج وثاني أكبر حقل نفطي في العالم.",
    },
    source: KOC_OPS,
    reviewed: false,
  },
  {
    id: "g3",
    category: "general",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Under what name is KOC's crude marketed for export?",
      ar: "تحت أي اسم يُسوَّق النفط الخام للشركة للتصدير؟",
    },
    options: [
      { en: "Kuwait Export Crude (KEC)", ar: "خام التصدير الكويتي (KEC)" },
      { en: "Arab Light", ar: "العربي الخفيف" },
      { en: "Burgan Blend", ar: "مزيج برقان" },
      { en: "Gulf Heavy", ar: "الخليج الثقيل" },
    ],
    answer: 0,
    explanation: {
      en: "Crude from the gathering centres is brought to export quality at the main manifold and marketed as Kuwait Export Crude (KEC).",
      ar: "يُجهَّز النفط القادم من مراكز التجميع بجودة التصدير في المجمع الرئيسي ويُسوَّق باسم خام التصدير الكويتي (KEC).",
    },
    source: KOC_OPS,
    reviewed: false,
  },
  {
    id: "g4",
    category: "general",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Through how many loading stations does KOC deliver crude to export tankers?",
      ar: "من خلال كم محطة تحميل تسلّم الشركة النفط الخام إلى ناقلات التصدير؟",
    },
    options: [
      { en: "Five", ar: "خمس" },
      { en: "Two", ar: "اثنتان" },
      { en: "Three", ar: "ثلاث" },
      { en: "Eight", ar: "ثمانٍ" },
    ],
    answer: 0,
    explanation: {
      en: "After temporary storage, oil is delivered to tankers for export through five loading stations.",
      ar: "بعد التخزين المؤقت، يُسلَّم النفط إلى الناقلات للتصدير عبر خمس محطات تحميل.",
    },
    source: KOC_OPS,
    reviewed: false,
  },
  {
    id: "g5",
    category: "general",
    difficulty: "medium",
    type: "truefalse",
    question: {
      en: "KOC now makes use of about 99% of the gas it produces.",
      ar: "تستفيد شركة نفط الكويت حالياً من حوالي 99٪ من الغاز الذي تنتجه.",
    },
    options: TF,
    answer: 0,
    explanation: {
      en: "True. In the past much associated gas was flared; KOC now uses 99% of the gas produced.",
      ar: "صح. في الماضي كان جزء كبير من الغاز المصاحب يُحرق، أما الآن فتستفيد الشركة من 99٪ من الغاز المنتج.",
    },
    source: KOC_OPS,
    reviewed: false,
  },
  {
    id: "g6",
    category: "general",
    difficulty: "hard",
    type: "multiple",
    question: {
      en: "What is KOC's stated vision?",
      ar: "ما رؤية شركة نفط الكويت المعلنة؟",
    },
    options: [
      { en: "To be an upstream leader recognized globally for excellence", ar: "أن تكون رائدة في قطاع المنبع ومعترفاً بتميزها عالمياً" },
      { en: "To be the largest refiner in the Gulf", ar: "أن تكون أكبر شركة تكرير في الخليج" },
      { en: "To be the lowest-cost tanker operator", ar: "أن تكون مشغل الناقلات الأقل تكلفة" },
      { en: "To become a renewable-only energy company by 2030", ar: "أن تصبح شركة طاقة متجددة فقط بحلول 2030" },
    ],
    answer: 0,
    explanation: {
      en: "KOC's vision is to be an upstream leader recognized globally for excellence.",
      ar: "رؤية الشركة أن تكون رائدة في قطاع المنبع ومعترفاً بتميزها عالمياً.",
    },
    source: KOC_ABOUT,
    reviewed: false,
  },
];

export const getQuestion = (id: string) => questions.find((q) => q.id === id);
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
