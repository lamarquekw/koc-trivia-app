// Draft question bank. Every question is bilingual (English + Arabic).
// `source` records where the fact comes from so a KOC reviewer can check it.
// `reviewed: false` = drafted by Claude, still needs review by KOC staff.

export type Lang = "en" | "ar";
export type Text = Record<Lang, string>;

export type CategoryId = "history" | "marine-hse" | "marine-tech" | "general";
// No easy questions: medium, hard and extra hard ("expert", worth double points).
export type Difficulty = "medium" | "hard" | "expert";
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
  /** Picture shown with the question: a drawing id (see Illustration.tsx) or a /public path. */
  image?: string;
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
      en: "Marine HSE on tugs, crew boats, pilot boats, OSRVs, workboats, crane boats and barges.",
      ar: "السلامة البحرية على القاطرات وزوارق الطاقم وزوارق الإرشاد وسفن مكافحة الانسكاب وزوارق العمل وزوارق الرافعات والصنادل.",
    },
  },
  {
    id: "marine-tech",
    name: {
      en: "KOC Marine, Maintenance & Technical",
      ar: "الصيانة والشؤون الفنية البحرية",
    },
    blurb: {
      en: "Contracts, drydock, class, mechanical and insurance for tugs, workboats, crane boats and barges.",
      ar: "العقود والحوض الجاف والتصنيف والميكانيكا والتأمين للقاطرات وزوارق العمل وزوارق الرافعات والصنادل.",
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
const COLREGS = "COLREGs 1972 (IMO), Part C – draft, check against KOC procedures";
const ICS = "International Code of Signals (IMO) – draft, check against KOC procedures";
const ISO7010 = "ISO 7010 safety signs – draft, check against KOC procedures";
const INDUSTRY = "General maritime standard – draft, check against KOC procedures";

const TF: Text[] = [
  { en: "True", ar: "صح" },
  { en: "False", ar: "خطأ" },
];

type Pair = [en: string, ar: string];
const text = ([en, ar]: Pair): Text => ({ en, ar });

/** Multiple choice; the first option is the correct one (shuffled when shown). */
function mc(
  id: string,
  category: CategoryId,
  difficulty: Difficulty,
  question: Pair,
  options: Pair[],
  explanation: Pair,
  source: string,
): Question {
  return {
    id,
    category,
    difficulty,
    type: "multiple",
    question: text(question),
    options: options.map(text),
    answer: 0,
    explanation: text(explanation),
    source,
    reviewed: false,
  };
}

function tf(
  id: string,
  category: CategoryId,
  difficulty: Difficulty,
  statement: Pair,
  isTrue: boolean,
  explanation: Pair,
  source: string,
): Question {
  return {
    id,
    category,
    difficulty,
    type: "truefalse",
    question: text(statement),
    options: TF,
    answer: isTrue ? 0 : 1,
    explanation: text(explanation),
    source,
    reviewed: false,
  };
}

export const questions: Question[] = [
  // ---------------- KOC History ----------------
  {
    id: "h3",
    category: "history",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Who inaugurated KOC's export of Kuwait's first crude oil shipment in June 1946?",
      ar: "من دشّن تصدير شركة نفط الكويت لأول شحنة من النفط الخام الكويتي في يونيو 1946؟",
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
    id: "h5",
    category: "history",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "In 2005 KOC discovered premium light crude (API 52) in which field?",
      ar: "في عام 2005 اكتشفت شركة نفط الكويت النفط الخفيف الممتاز (API 52) في أي حقل؟",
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
    difficulty: "expert",
    type: "multiple",
    question: {
      en: "During KOC's recovery from the 1991 oil fires, the Kuwait Wild Well Killers put out their first burning well in a record time of:",
      ar: "خلال تعافي شركة نفط الكويت من حرائق 1991، أطفأ فريق إطفاء الآبار الكويتي أول بئر مشتعلة في زمن قياسي قدره:",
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
      ar: "ما اسم مشروع شركة نفط الكويت لإعادة الإعمار الذي تلا مشروع «العودة» بعد الغزو؟",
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
  // Scope: marine HSE only, on tugs, crew boats, pilot boats, OSRVs, workboats, crane boats and barges.
  {
    id: "s2",
    category: "marine-hse",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Which MARPOL Annex controls the discharge of oily bilge water from the engine rooms of KOC's tugs and workboats?",
      ar: "أي ملحق من اتفاقية ماربول ينظّم تصريف مياه الآسن الزيتية من غرف محركات قاطرات وزوارق عمل شركة نفط الكويت؟",
    },
    options: [
      { en: "Annex I", ar: "الملحق الأول" },
      { en: "Annex IV", ar: "الملحق الرابع" },
      { en: "Annex V", ar: "الملحق الخامس" },
      { en: "Annex VI", ar: "الملحق السادس" },
    ],
    answer: 0,
    explanation: {
      en: "Annex I covers oil, including oily water from machinery spaces. Annex IV covers sewage, Annex V garbage and Annex VI air emissions.",
      ar: "يغطي الملحق الأول النفط بما في ذلك المياه الزيتية من أماكن الآلات، بينما يغطي الملحق الرابع مياه الصرف، والخامس القمامة، والسادس انبعاثات الهواء.",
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
      en: "Before anyone enters an enclosed space on a KOC barge, such as a void space or ballast tank, the oxygen reading should be about:",
      ar: "قبل دخول أي شخص إلى مكان مغلق في صندل تابع لشركة نفط الكويت، مثل فراغ أو خزان صابورة، يجب أن تكون قراءة الأكسجين حوالي:",
    },
    options: [
      { en: "21% by volume", ar: "21٪ من الحجم" },
      { en: "15% by volume", ar: "15٪ من الحجم" },
      { en: "8% by volume", ar: "8٪ من الحجم" },
      { en: "30% by volume", ar: "30٪ من الحجم" },
    ],
    answer: 0,
    explanation: {
      en: "Enclosed-space entry needs about 21% oxygen, flammable gas below 1% LFL, toxic gases below their limits, a permit and a standby person at the entrance.",
      ar: "يتطلب دخول الأماكن المغلقة نسبة أكسجين حوالي 21٪، وغازات قابلة للاشتعال أقل من 1٪ من الحد الأدنى للاشتعال، وغازات سامة دون حدودها، مع تصريح وشخص مناوب عند المدخل.",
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
      en: "On a KOC tug, what is 'girting' (also called girding or tripping)?",
      ar: "ما المقصود بظاهرة «الجرتنق» (girting) في قاطرة شركة نفط الكويت؟",
    },
    options: [
      { en: "The towline pulling sideways and heeling the tug until it can capsize", ar: "سحب حبل القطر جانبياً وإمالة القاطرة حتى قد تنقلب" },
      { en: "A rope wrapping around the propeller", ar: "التفاف حبل حول المروحة" },
      { en: "Painting the hull below the waterline", ar: "طلاء البدن تحت خط الماء" },
      { en: "The engine running above its rated speed", ar: "دوران المحرك فوق سرعته المقررة" },
    ],
    answer: 0,
    explanation: {
      en: "When the towline tension acts abeam, it can roll the tug over within seconds. Gog ropes, correct towing positions and quick-release towing hooks reduce the risk.",
      ar: "عندما يعمل شد حبل القطر من الجانب قد يقلب القاطرة خلال ثوانٍ، ويُقلَّل الخطر باستخدام حبل التثبيت (gog rope) ووضعيات القطر الصحيحة وخطافات القطر سريعة الفك.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "s7",
    category: "marine-hse",
    difficulty: "expert",
    type: "multiple",
    question: {
      en: "When a KOC pilot boat puts a pilot on board a tanker, which SOLAS regulation sets the rules for the pilot transfer arrangements?",
      ar: "عندما يُنزل زورق إرشاد تابع لشركة نفط الكويت مرشداً على ناقلة، ما لائحة سولاس التي تحدد قواعد ترتيبات نقل المرشد؟",
    },
    options: [
      { en: "Chapter V, Regulation 23", ar: "الفصل الخامس، اللائحة 23" },
      { en: "Chapter II-2, Regulation 10", ar: "الفصل الثاني-2، اللائحة 10" },
      { en: "Chapter III, Regulation 7", ar: "الفصل الثالث، اللائحة 7" },
      { en: "Chapter XI-2, Regulation 9", ar: "الفصل الحادي عشر-2، اللائحة 9" },
    ],
    answer: 0,
    explanation: {
      en: "SOLAS Chapter V, Regulation 23 covers pilot ladders and transfer arrangements, which pilot boat crews and pilots rely on for a safe boarding.",
      ar: "تغطي اللائحة 23 من الفصل الخامس في سولاس سلالم المرشدين وترتيبات النقل التي يعتمد عليها طاقم زورق الإرشاد والمرشدون للصعود الآمن.",
    },
    source: INDUSTRY,
    reviewed: false,
  },

  // ---------------- KOC Marine, Maintenance & Technical ----------------
  {
    id: "t2",
    category: "marine-tech",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Which insurance covers physical damage to a KOC tug or barge itself?",
      ar: "ما نوع التأمين الذي يغطي الأضرار المادية التي تلحق بقاطرة أو صندل تابع لشركة نفط الكويت نفسه؟",
    },
    options: [
      { en: "Hull & Machinery (H&M)", ar: "تأمين البدن والآلات (H&M)" },
      { en: "P&I", ar: "الحماية والتعويض (P&I)" },
      { en: "Freight, Demurrage & Defence (FD&D)", ar: "الشحن والغرامات والدفاع (FD&D)" },
      { en: "Loss of Hire only", ar: "فقدان الإيجار فقط" },
    ],
    answer: 0,
    explanation: {
      en: "Hull & Machinery insurance covers damage to the vessel's own hull and machinery. P&I covers liabilities to others.",
      ar: "يغطي تأمين البدن والآلات أضرار هيكل الوحدة البحرية وآلاتها، بينما يغطي تأمين الحماية والتعويض المسؤوليات تجاه الغير.",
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
      en: "How often is the class renewal (special) survey of a classed KOC tug or barge normally carried out?",
      ar: "كم مرة يُجرى عادةً مسح التجديد (المسح الخاص) لتصنيف قاطرة أو صندل مصنّف تابع لشركة نفط الكويت؟",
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
      en: "Under typical class rules, how many bottom surveys (usually in drydock) does a classed KOC tug or barge need in each 5-year class cycle?",
      ar: "وفق قواعد التصنيف المعتادة، كم عدد مسوحات القاع (عادةً في الحوض الجاف) التي تحتاجها قاطرة أو صندل مصنّف تابع لشركة نفط الكويت في كل دورة تصنيف مدتها 5 سنوات؟",
    },
    options: [
      { en: "Two, with no more than 36 months between them", ar: "اثنان، بحيث لا تزيد المدة بينهما عن 36 شهراً" },
      { en: "One", ar: "واحد" },
      { en: "Five, one every year", ar: "خمسة، واحد كل سنة" },
      { en: "None, only when damaged", ar: "لا شيء، فقط عند حدوث ضرر" },
    ],
    answer: 0,
    explanation: {
      en: "Two bottom surveys in each 5-year cycle, one at the renewal survey, with no more than 36 months between them. This sets the drydock schedule. Check the exact rule with each vessel's class society.",
      ar: "مسحان للقاع في كل دورة 5 سنوات، أحدهما عند مسح التجديد، ولا تزيد المدة بينهما عن 36 شهراً، وهذا ما يحدد مواعيد الحوض الجاف.",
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
      en: "Many tugs in KOC's marine fleet are 'ASD tugs'. What does ASD stand for?",
      ar: "كثير من القاطرات في الأسطول البحري لشركة نفط الكويت من نوع «قاطرة ASD». ماذا يعني الاختصار ASD؟",
    },
    options: [
      { en: "Azimuth Stern Drive", ar: "الدفع السَّمتي في المؤخرة (Azimuth Stern Drive)" },
      { en: "Automatic Steering Device", ar: "جهاز التوجيه الآلي" },
      { en: "Aft Shaft Damper", ar: "مخمّد العمود الخلفي" },
      { en: "Auxiliary Steam Drive", ar: "محرك البخار المساعد" },
    ],
    answer: 0,
    explanation: {
      en: "An ASD tug has two propeller units at the stern that can each turn through 360°, so it can push thrust in any direction and manoeuvre tightly.",
      ar: "تمتلك قاطرة ASD وحدتي دفع في المؤخرة تدور كل منهما 360 درجة، فتستطيع توجيه الدفع في أي اتجاه والمناورة في المساحات الضيقة.",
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
      en: "KOC's marine contracts often use standard forms such as TOWCON, TOWHIRE and SUPPLYTIME. Which organisation publishes them?",
      ar: "تستخدم العقود البحرية في شركة نفط الكويت غالباً نماذج قياسية مثل TOWCON وTOWHIRE وSUPPLYTIME. ما المنظمة التي تصدرها؟",
    },
    options: [
      { en: "BIMCO", ar: "بيمكو (BIMCO)" },
      { en: "IMO", ar: "المنظمة البحرية الدولية (IMO)" },
      { en: "IACS", ar: "الرابطة الدولية لهيئات التصنيف (IACS)" },
      { en: "OCIMF", ar: "منتدى شركات النفط البحري (OCIMF)" },
    ],
    answer: 0,
    explanation: {
      en: "BIMCO drafts standard charter parties and contracts. IMO writes conventions, IACS sets class requirements, OCIMF publishes industry safety guidance.",
      ar: "تصدر بيمكو عقود الإيجار والعقود القياسية، بينما تضع المنظمة البحرية الدولية الاتفاقيات، وتضع IACS متطلبات التصنيف، ويصدر OCIMF إرشادات السلامة للصناعة.",
    },
    source: INDUSTRY,
    reviewed: false,
  },

  // ---------------- General KOC ----------------
  {
    id: "g3",
    category: "general",
    difficulty: "medium",
    type: "multiple",
    question: {
      en: "Under what name is KOC's crude marketed for export?",
      ar: "تحت أي اسم يُسوَّق النفط الخام لشركة نفط الكويت للتصدير؟",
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
      en: "According to KOC, which group is responsible for developing harbours and upgrading the company's marine fleet?",
      ar: "وفقاً لشركة نفط الكويت، أي مجموعة مسؤولة عن تطوير المرافئ وتحديث الأسطول البحري للشركة؟",
    },
    options: [
      { en: "Marine Operations Group", ar: "مجموعة العمليات البحرية" },
      { en: "Exploration Group", ar: "مجموعة الاستكشاف" },
      { en: "Drilling Group", ar: "مجموعة الحفر" },
      { en: "Corporate Services Group", ar: "مجموعة الخدمات المساندة" },
    ],
    answer: 0,
    explanation: {
      en: "KOC's Marine Operations Group develops harbours, upgrades the fleet and works to raise its marine staff to international standards.",
      ar: "تتولى مجموعة العمليات البحرية في الشركة تطوير المرافئ وتحديث الأسطول ورفع كفاءة العاملين في العمليات البحرية وفق المعايير الدولية.",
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
      { en: "To be Kuwait's largest power producer", ar: "أن تكون أكبر منتج للكهرباء في الكويت" },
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

  // =====================================================================
  // Unexpected & cultural questions (Dec 2026). The correct option is
  // always written first here; the app shuffles the order when it is shown.
  // =====================================================================

  // ---------------- KOC History ----------------
  mc("h8", "history", "medium",
    ["About how many KOC oil wells were set ablaze in 1991?", "كم بئراً تقريباً من آبار شركة نفط الكويت أُشعلت فيها النيران عام 1991؟"],
    [["About 700", "حوالي 700"], ["About 70", "حوالي 70"], ["About 2,000", "حوالي 2000"], ["About 7,000", "حوالي 7000"]],
    ["KOC records that about 700 wells were set ablaze by the retreating forces before their defeat in 1991.", "تذكر الشركة أن حوالي 700 بئر أُشعلت فيها النيران على يد القوات المنسحبة قبل هزيمتها عام 1991."],
    KOC_FIRES),
  mc("h9", "history", "hard",
    ["The largest of the 1991 fires in KOC's fields was at which well?", "أكبر حرائق عام 1991 في حقول شركة نفط الكويت كان في أي بئر؟"],
    [["Burgan 160", "برقان 160"], ["Sabriya 1", "الصابرية 1"], ["Raudhatain 7", "الروضتين 7"], ["Minagish 22", "المناقيش 22"]],
    ["After working east of Um-Ghudair, the Kuwait Wild Well Killers joined other teams to put out the largest fire, at Burgan 160.", "بعد العمل شرق أم غدير، انضم فريق إطفاء الآبار الكويتي إلى فرق أخرى لإطفاء أكبر حريق في بئر برقان 160."],
    KOC_FIRES),
  mc("h10", "history", "medium",
    ["According to KOC's history, in 2003 the Kuwait Wild Well Killers put out well fires in which Iraqi oil field?", "وفق تاريخ شركة نفط الكويت، في عام 2003 أطفأ فريق إطفاء الآبار الكويتي حرائق آبار في أي حقل نفطي عراقي؟"],
    [["Al-Rumaila", "الرميلة"], ["Kirkuk", "كركوك"], ["Majnoon", "مجنون"], ["West Qurna", "غرب القرنة"]],
    ["They extinguished the A1 and A2 well fires in Al-Rumaila, working through sandstorms, mines and a shortage of water.", "أطفأ الفريق حرائق البئرين A1 وA2 في حقل الرميلة رغم العواصف الرملية والألغام وشح المياه."],
    KOC_FIRES),
  mc("h11", "history", "expert",
    ["Fighting the fires in KOC's fields, what was the most wells the Kuwait Wild Well Killers brought under control in a single day?", "في مكافحة الحرائق بحقول شركة نفط الكويت، ما أكبر عدد من الآبار سيطر عليه فريق إطفاء الآبار الكويتي في يوم واحد؟"],
    [["13", "13"], ["3", "3"], ["7", "7"], ["41", "41"]],
    ["They averaged three wells a day, with a record of 13 in one day. 41 is the total number of wells the team itself put out.", "كان المعدل ثلاث آبار يومياً، والرقم القياسي 13 بئراً في يوم واحد، أما 41 فهو إجمالي الآبار التي أطفأها الفريق بنفسه."],
    KOC_FIRES),
  mc("h12", "history", "medium",
    ["In 2018, what did the late Amir Sheikh Sabah Al-Ahmad turn to launch the first export of KOC's light oil?", "في عام 2018، ماذا أدار الأمير الراحل الشيخ صباح الأحمد لتدشين أول تصدير للنفط الخفيف من شركة نفط الكويت؟"],
    [["A symbolic silver wheel", "عجلة فضية رمزية"], ["A golden key", "مفتاح ذهبي"], ["A ship's steering wheel", "دفّة سفينة"], ["A ceremonial valve made of pearl", "صمام احتفالي من اللؤلؤ"]],
    ["His Highness turned a symbolic silver wheel to trigger the export of the first shipment of high-quality light oil.", "أدار سموه عجلة فضية رمزية لإطلاق تصدير أول شحنة من النفط الخفيف عالي الجودة."],
    KOC_HISTORY),
  mc("h13", "history", "expert",
    ["After 1991, about how many surface 'oil lakes' did KOC have to recover and treat?", "بعد عام 1991، كم «بحيرة نفطية» سطحية تقريباً كان على الشركة معالجتها؟"],
    [["About 240", "حوالي 240"], ["About 24", "حوالي 24"], ["About 2,400", "حوالي 2400"], ["Only 2", "اثنتان فقط"]],
    ["Al Ta'meer worked to recover about 20 million barrels of weathered crude from roughly 240 surface oil lakes.", "عمل مشروع التعمير على استعادة نحو 20 مليون برميل من النفط المتقادم من حوالي 240 بحيرة نفطية سطحية."],
    KOC_FIRES),

  // ---------------- KOC Marine HSE ----------------
  mc("s8", "marine-hse", "medium",
    ["A KOC tug crew hears 'Mayday' on the radio. The word comes from which language?", "يسمع طاقم قاطرة تابعة لشركة نفط الكويت كلمة «ماي داي» (Mayday) على الراديو. من أي لغة جاءت هذه الكلمة؟"],
    [["French – 'm'aider', help me", "الفرنسية – «m'aider» أي ساعدني"], ["English – the month of May", "الإنجليزية – شهر مايو"], ["German – 'Mai Tag'", "الألمانية – «Mai Tag»"], ["Latin – 'mea dei'", "اللاتينية – «mea dei»"]],
    ["'Mayday' comes from the French 'venez m'aider' – come and help me. It is said three times for grave and imminent danger.", "جاءت «ماي داي» من العبارة الفرنسية «venez m'aider» أي تعالوا ساعدوني، وتُقال ثلاث مرات عند خطر جسيم ووشيك."],
    INDUSTRY),
  tf("s10", "marine-hse", "medium",
    ["In KOC marine safety training: 'SOS' stands for 'Save Our Souls'.", "في تدريب السلامة البحرية بشركة نفط الكويت: «SOS» اختصار لعبارة «أنقذوا أرواحنا» (Save Our Souls)."],
    false,
    ["False. SOS is not an abbreviation: it was chosen because · · · – – – · · · is easy to send and recognise in Morse code.", "خطأ. ليست SOS اختصاراً، بل اختيرت لأن إشارتها في شفرة مورس (· · · – – – · · ·) سهلة الإرسال والتمييز."],
    INDUSTRY),
  mc("s11", "marine-hse", "medium",
    ["A KOC crew boat calls 'Pan-Pan' on the radio. What does that signal?", "زورق طاقم تابع لشركة نفط الكويت ينادي «بان-بان» (Pan-Pan) على الراديو. ماذا يعني ذلك؟"],
    [["An urgent situation that is not yet a distress", "حالة عاجلة لم تصل بعد إلى الاستغاثة"], ["Grave and imminent danger to life", "خطر جسيم ووشيك على الأرواح"], ["A routine weather report", "نشرة طقس اعتيادية"], ["The end of a radio conversation", "نهاية المحادثة اللاسلكية"]],
    ["'Pan-Pan' (from the French 'panne', breakdown) signals urgency, such as engine failure or a crew member needing medical advice. 'Mayday' is for distress.", "«بان-بان» (من الفرنسية «panne» أي عطل) تعني حالة عاجلة مثل تعطل المحرك أو حاجة أحد الطاقم إلى استشارة طبية، أما «ماي داي» فللاستغاثة."],
    INDUSTRY),
  mc("s12", "marine-hse", "hard",
    ["During towing or mooring by a KOC tug, what is the 'snap-back zone'?", "أثناء القطر أو الرسو بقاطرة تابعة لشركة نفط الكويت، ما المقصود بـ«منطقة الارتداد» (snap-back zone)؟"],
    [["The area where a parting rope can whip back and strike people", "المنطقة التي قد يرتد إليها الحبل عند انقطاعه فيصيب الأشخاص"], ["The deck area reserved for spare ropes", "منطقة على السطح مخصصة للحبال الاحتياطية"], ["The water behind the tug's propellers", "المياه خلف مراوح القاطرة"], ["The radio range of the tug", "مدى الاتصال اللاسلكي للقاطرة"]],
    ["A rope under tension stores energy. If it parts, it can recoil with deadly force, so crews keep clear of the snap-back zone whenever a line is loaded.", "يخزّن الحبل المشدود طاقة كبيرة، وإذا انقطع قد يرتد بقوة قاتلة، لذا يبتعد الطاقم عن منطقة الارتداد كلما كان الحبل محمّلاً."],
    INDUSTRY),
  mc("s13", "marine-hse", "medium",
    ["The huge 1991 oil spill that KOC had to deal with in Kuwait's waters was caused by:", "تسبب في التسرب النفطي الضخم الذي تعاملت معه شركة نفط الكويت في مياه الكويت عام 1991:"],
    [["Oil deliberately released by retreating Iraqi forces", "نفط أطلقته القوات العراقية المنسحبة عمداً"], ["A storm damaging offshore platforms", "عاصفة أضرت بالمنصات البحرية"], ["An earthquake under the Gulf", "زلزال تحت مياه الخليج"], ["A leak at a refinery pipeline", "تسرب من خط أنابيب مصفاة"]],
    ["In 1991 the former Iraqi regime deliberately released oil into the Gulf – one of the largest oil spills in history, and a reason oil spill response readiness matters so much in Kuwait.", "في عام 1991 أطلق النظام العراقي السابق النفط في الخليج عمداً، وكان من أكبر التسربات النفطية في التاريخ، ولهذا تحظى الجاهزية لمكافحة الانسكابات بأهمية كبيرة في الكويت."],
    "Public history – please verify"),

  // ---------------- KOC Marine, Maintenance & Technical ----------------
  mc("t9", "marine-tech", "medium",
    ["The load line mark painted on the side of a KOC barge is nicknamed after which person?", "علامة خط التحميل المرسومة على جانب صندل تابع لشركة نفط الكويت سُميت شعبياً باسم من؟"],
    [["Samuel Plimsoll", "صامويل بليمسول"], ["Isaac Newton", "إسحاق نيوتن"], ["Lloyd of Lloyd's Register", "لويد مؤسس لويدز"], ["Horatio Nelson", "هوراشيو نيلسون"]],
    ["The 'Plimsoll line' is named after Samuel Plimsoll, a British MP who campaigned in the 1870s against dangerously overloaded vessels.", "سُمي «خط بليمسول» باسم صامويل بليمسول، النائب البريطاني الذي ناضل في سبعينيات القرن التاسع عشر ضد تحميل السفن فوق طاقتها."],
    INDUSTRY),
  mc("t10", "marine-tech", "medium",
    ["When a KOC tug or barge goes into drydock, what are the blocks its keel rests on called?", "عندما تدخل قاطرة أو صندل تابع لشركة نفط الكويت الحوض الجاف، ماذا تسمى الكتل التي يرتكز عليها قاعه؟"],
    [["Keel blocks", "كتل القاع (Keel blocks)"], ["Fairleads", "موجّهات الحبال"], ["Bollards", "المرابط"], ["Fenders", "المصدّات"]],
    ["The vessel settles onto keel blocks (with side blocks for support) as the dock is pumped dry. A docking plan shows where each block goes so the hull is not damaged.", "تستقر الوحدة البحرية على كتل القاع (مع كتل جانبية للدعم) أثناء تفريغ الحوض من الماء، ويحدد مخطط الإرساء مكان كل كتلة حتى لا يتضرر البدن."],
    INDUSTRY),
  mc("t11", "marine-tech", "medium",
    ["In a time charter for a tug or crew boat hired by KOC, what does 'off-hire' mean?", "في عقد الإيجار الزمني لقاطرة أو زورق طاقم تستأجره شركة نفط الكويت، ماذا يعني «خارج الإيجار» (off-hire)؟"],
    [["The charterer stops paying hire while the vessel cannot work, e.g. a breakdown", "يتوقف المستأجر عن دفع الإيجار أثناء عجز الوحدة عن العمل، مثل حدوث عطل"], ["The vessel is sold to a new owner", "بيع الوحدة لمالك جديد"], ["The crew is on annual leave", "الطاقم في إجازة سنوية"], ["The charter is extended for free", "تمديد العقد مجاناً"]],
    ["Off-hire clauses (as in BIMCO's SUPPLYTIME) stop the hire payments for time lost through breakdown, deficiency of crew or drydocking, so the owner bears that loss.", "تُوقف بنود «خارج الإيجار» (كما في عقد SUPPLYTIME من بيمكو) دفعات الإيجار عن الوقت الضائع بسبب الأعطال أو نقص الطاقم أو الحوض الجاف، فيتحمل المالك تلك الخسارة."],
    INDUSTRY),
  mc("t12", "marine-tech", "expert",
    ["Which marine insurance principle – dating back to ancient Rhodes – could make KOC share the cost of a deliberate sacrifice made to save a whole sea venture?", "أي مبدأ في التأمين البحري – يعود إلى جزيرة رودس القديمة – قد يُلزم شركة نفط الكويت بمشاركة كلفة تضحية متعمدة لإنقاذ رحلة بحرية بأكملها؟"],
    [["General Average", "الخسارة العامة المشتركة (General Average)"], ["Particular Average", "الخسارة الخاصة"], ["Subrogation", "الحلول"], ["Utmost good faith", "منتهى حسن النية"]],
    ["Under General Average, if something is sacrificed to save the vessel and what it carries, all parties share the loss. It is still applied today through the York-Antwerp Rules.", "وفق مبدأ الخسارة العامة المشتركة، إذا ضُحّي بشيء لإنقاذ الوحدة البحرية وحمولتها، تقاسم جميع الأطراف الخسارة، ولا يزال يطبَّق اليوم عبر قواعد يورك-أنتويرب."],
    INDUSTRY),

  // ---------------- General KOC ----------------
  mc("g7", "general", "medium",
    ["The town of Ahmadi, home of KOC, is named after whom?", "سُميت مدينة الأحمدي، مقر شركة نفط الكويت، باسم من؟"],
    [["Sheikh Ahmad Al-Jaber Al-Sabah", "الشيخ أحمد الجابر الصباح"], ["Sheikh Ahmad Al-Fahad Al-Sabah", "الشيخ أحمد الفهد الصباح"], ["The first KOC engineer, Ahmad", "أول مهندس في الشركة واسمه أحمد"], ["A pearl merchant called Ahmadi", "تاجر لؤلؤ يدعى الأحمدي"]],
    ["Ahmadi takes its name from Sheikh Ahmad Al-Jaber Al-Sabah, the Amir in whose reign oil was discovered and first exported.", "أخذت الأحمدي اسمها من الشيخ أحمد الجابر الصباح، الأمير الذي اكتُشف النفط وصُدّر لأول مرة في عهده."],
    "Public history – please verify"),
  mc("g8", "general", "medium",
    ["KOC says it has provided healthcare to its community since which year?", "منذ أي عام تقول الشركة إنها تقدم الرعاية الصحية لمجتمعها؟"],
    [["1960", "1960"], ["1934", "1934"], ["1980", "1980"], ["1991", "1991"]],
    ["KOC's website highlights 'Providing Healthcare to Our Community Since 1960', and lists Ahmadi Hospital among its services.", "يبرز موقع الشركة عبارة «نقدم الرعاية الصحية لمجتمعنا منذ 1960»، ويُدرج مستشفى الأحمدي ضمن خدماتها."],
    "kockw.com – home page"),
  mc("g9", "general", "medium",
    ["Apart from Kuwait, KOC's website lists an office in which city?", "إلى جانب الكويت، يُدرج موقع الشركة مكتباً في أي مدينة؟"],
    [["London", "لندن"], ["Houston", "هيوستن"], ["Tokyo", "طوكيو"], ["Dubai", "دبي"]],
    ["KOC's website links to its London Office, a reminder of the company's British roots in 1934.", "يتضمن موقع الشركة رابطاً لمكتبها في لندن، تذكيراً بجذورها البريطانية عام 1934."],
    "kockw.com – home page"),
  mc("g10", "general", "medium",
    ["How many different types of oil does KOC say it produces?", "كم نوعاً مختلفاً من النفط تقول الشركة إنها تنتجه؟"],
    [["Three", "ثلاثة"], ["One", "واحد"], ["Five", "خمسة"], ["Ten", "عشرة"]],
    ["KOC produces three different types of oil, plus natural gas, across its areas of operation.", "تنتج الشركة ثلاثة أنواع مختلفة من النفط إضافة إلى الغاز الطبيعي في مناطق عملياتها."],
    KOC_ABOUT),
  mc("g11", "general", "medium",
    ["KOC's North Kuwait fields hold large reserves of what?", "ما الذي تحتويه حقول شركة نفط الكويت في شمال الكويت باحتياطيات كبيرة؟"],
    [["Heavy oil", "النفط الثقيل"], ["Gold", "الذهب"], ["Fresh groundwater only", "المياه الجوفية العذبة فقط"], ["Uranium", "اليورانيوم"]],
    ["The North Kuwait fields contain large heavy oil reserves, which need complex operations to extract.", "تحتوي حقول شمال الكويت على احتياطيات كبيرة من النفط الثقيل يتطلب استخراجها عمليات معقدة."],
    KOC_OPS),
  mc("g13", "general", "medium",
    ["Which of these is NOT one of KOC's responsibilities?", "أي مما يلي ليس من مسؤوليات شركة نفط الكويت؟"],
    [["Refining crude oil into fuels", "تكرير النفط الخام إلى وقود"], ["Exploring for oil and gas in Kuwait", "استكشاف النفط والغاز في الكويت"], ["Drilling wells", "حفر الآبار"], ["Storing crude and delivering it for export", "تخزين النفط الخام وتسليمه للتصدير"]],
    ["Under KPC, KOC explores, drills, produces, stores and delivers crude for export. Refining is done by other KPC companies, such as KNPC.", "تتولى الشركة تحت مظلة مؤسسة البترول الاستكشاف والحفر والإنتاج والتخزين وتسليم النفط للتصدير، أما التكرير فتقوم به شركات أخرى تابعة للمؤسسة مثل شركة البترول الوطنية."],
    KOC_OPS),

  // =====================================================================
  // Harder replacements for the old "easy" questions, plus Extra hard
  // questions (Dec 2026). No easy questions remain.
  // =====================================================================

  // ---------------- KOC History ----------------
  mc("h1", "history", "medium",
    ["KOC was founded in 1934 by the Anglo-Persian Oil Company and which American company?", "تأسست شركة نفط الكويت عام 1934 على يد الشركة الأنجلو-فارسية وأي شركة أمريكية؟"],
    [["Gulf Oil Corporation", "شركة غلف أويل"], ["Standard Oil of New Jersey", "ستاندرد أويل نيوجيرسي"], ["Texaco", "تكساكو"], ["Mobil", "موبيل"]],
    ["KOC Limited was a joint venture of Anglo-Persian (later BP) and Gulf Oil Corporation (now Chevron).", "كانت شركة نفط الكويت المحدودة مشروعاً مشتركاً بين الشركة الأنجلو-فارسية (بي بي لاحقاً) وشركة غلف أويل (شيفرون حالياً)."],
    KOC_HISTORY),
  mc("h2", "history", "medium",
    ["In which year did KOC discover oil in commercial quantities at Burgan?", "في أي عام اكتشفت شركة نفط الكويت النفط بكميات تجارية في حقل برقان؟"],
    [["1938", "1938"], ["1934", "1934"], ["1936", "1936"], ["1946", "1946"]],
    ["Commercial quantities were found at Burgan in 1938. The first crude export followed in 1946.", "اكتُشف النفط بكميات تجارية في برقان عام 1938، وتبعه أول تصدير للنفط الخام عام 1946."],
    KOC_HISTORY),
  mc("h4", "history", "medium",
    ["In which year did KOC become 100% owned by the Kuwaiti government?", "في أي عام أصبحت شركة نفط الكويت مملوكة بالكامل للحكومة الكويتية؟"],
    [["1975", "1975"], ["1961", "1961"], ["1980", "1980"], ["1974", "1974"]],
    ["KOC was nationalised in 1975. In 1980 it became a subsidiary of the newly created KPC.", "أُمِّمت الشركة عام 1975، وفي عام 1980 أصبحت تابعة لمؤسسة البترول الكويتية المنشأة حديثاً."],
    KOC_HISTORY),
  mc("h14", "history", "expert",
    ["On what date was the Kuwait Wild Well Killers team formed to put out the fires in KOC's fields?", "في أي تاريخ تأسس فريق إطفاء الآبار الكويتي لإخماد الحرائق في حقول شركة نفط الكويت؟"],
    [["9 September 1991", "9 سبتمبر 1991"], ["26 February 1991", "26 فبراير 1991"], ["2 August 1990", "2 أغسطس 1990"], ["6 November 1991", "6 نوفمبر 1991"]],
    ["The team was formed on 9 September 1991 from firefighters, drilling operators, petroleum engineers, support staff and safety engineers.", "تأسس الفريق في 9 سبتمبر 1991 من رجال إطفاء ومشغلي حفر ومهندسي بترول وفنيي دعم ومهندسي سلامة."],
    KOC_FIRES),
  mc("h15", "history", "expert",
    ["Foreign teams needed about 3 days 8 hours per burning KOC well. How long did the Kuwait Wild Well Killers need?", "احتاجت الفرق الأجنبية نحو 3 أيام و8 ساعات لكل بئر مشتعلة من آبار شركة نفط الكويت. كم احتاج فريق إطفاء الآبار الكويتي؟"],
    [["1 day 2 hours", "يوم واحد وساعتان"], ["2 days", "يومان"], ["12 hours", "12 ساعة"], ["3 days", "3 أيام"]],
    ["Working 14-hour days, the Kuwaiti team cut the time per well to 1 day 2 hours.", "بالعمل 14 ساعة يومياً، خفّض الفريق الكويتي الوقت اللازم لكل بئر إلى يوم واحد وساعتين."],
    KOC_FIRES),

  // ---------------- KOC Marine HSE ----------------
  mc("s1", "marine-hse", "medium",
    ["On a KOC oil spill response vessel (OSRV), what does a 'skimmer' do?", "على سفينة مكافحة الانسكابات النفطية (OSRV) التابعة لشركة نفط الكويت، ما وظيفة «الكاشطة» (skimmer)؟"],
    [["Recovers oil from the water surface", "تستعيد النفط من سطح الماء"], ["Floats on the water to fence the oil in", "تطفو على الماء لتحيط بالنفط وتحجزه"], ["Sprays chemical dispersant", "ترش المشتتات الكيميائية"], ["Measures the thickness of the slick", "تقيس سماكة البقعة النفطية"]],
    ["Booms contain the slick; skimmers then lift the oil off the surface into storage. Fencing the oil in is the boom's job.", "تحجز الحواجز العائمة البقعة، ثم تقوم الكاشطات برفع النفط عن السطح إلى خزانات التخزين، أما الإحاطة بالنفط فهي وظيفة الحاجز العائم."],
    INDUSTRY),
  mc("s3", "marine-hse", "medium",
    ["Besides the permit, what must be in place before hot work starts on a KOC tug, crane boat or barge?", "إلى جانب التصريح، ما الذي يجب توفيره قبل بدء الأعمال الساخنة على قاطرة أو زورق رافعة أو صندل تابع لشركة نفط الكويت؟"],
    [["A gas test of the area and a dedicated fire watch", "فحص الغازات في المنطقة ومراقب حريق مخصص"], ["Only a verbal OK from the deckhand", "موافقة شفهية من البحّار فقط"], ["Nothing, if the job takes under 10 minutes", "لا شيء إذا كان العمل أقل من 10 دقائق"], ["Opening all fuel tank vents", "فتح جميع فتحات تهوية خزانات الوقود"]],
    ["Hot work needs the permit, a gas test showing a safe atmosphere, removal or covering of combustibles, and a fire watch with an extinguisher ready.", "تتطلب الأعمال الساخنة تصريحاً وفحص غازات يثبت أمان الجو وإزالة المواد القابلة للاشتعال أو تغطيتها، ومراقب حريق مع طفاية جاهزة."],
    INDUSTRY),
  mc("s6", "marine-hse", "medium",
    ["On KOC crew boats, lifejackets are often called PFDs. What does PFD stand for?", "على زوارق نقل الطاقم في شركة نفط الكويت تسمى سترات النجاة غالباً PFD. ماذا يعني هذا الاختصار؟"],
    [["Personal Flotation Device", "جهاز الطفو الشخصي"], ["Passenger Flotation Deck", "سطح طفو الركاب"], ["Portable Fire Detector", "كاشف الحريق المحمول"], ["Personal Fall Defence", "الحماية الشخصية من السقوط"]],
    ["A PFD – Personal Flotation Device – must be worn for any over-water transfer from a crew boat.", "جهاز الطفو الشخصي (PFD) يجب ارتداؤه في أي انتقال فوق الماء من زورق الطاقم."],
    INDUSTRY),
  mc("s9", "marine-hse", "hard",
    ["KOC tugs and crew boats keep watch on VHF Channel 16, the distress and calling channel. Which frequency is it?", "تراقب قاطرات وزوارق طاقم شركة نفط الكويت قناة VHF رقم 16 الخاصة بالاستغاثة والنداء. ما ترددها؟"],
    [["156.8 MHz", "156.8 ميغاهرتز"], ["121.5 MHz", "121.5 ميغاهرتز"], ["2182 kHz", "2182 كيلوهرتز"], ["406 MHz", "406 ميغاهرتز"]],
    ["Channel 16 is 156.8 MHz. 121.5 MHz is the aviation emergency frequency, 2182 kHz the MF distress frequency, and 406 MHz is used by EPIRB beacons.", "القناة 16 على تردد 156.8 ميغاهرتز، أما 121.5 فهو تردد طوارئ الطيران، و2182 كيلوهرتز تردد الاستغاثة على الموجة المتوسطة، و406 ميغاهرتز تستخدمه منارات EPIRB."],
    INDUSTRY),
  mc("s14", "marine-hse", "expert",
    ["Oily bilge water pumped overboard from a KOC workboat through an approved oil filtering system may contain at most how much oil?", "مياه الآسن الزيتية التي تُضخ إلى البحر من زورق عمل تابع لشركة نفط الكويت عبر نظام ترشيح معتمد يجب ألا يزيد محتواها من النفط عن:"],
    [["15 parts per million", "15 جزءاً في المليون"], ["100 parts per million", "100 جزء في المليون"], ["1 part per thousand", "جزء واحد في الألف"], ["50 parts per million", "50 جزءاً في المليون"]],
    ["MARPOL Annex I sets the 15 ppm limit, and an alarm stops the discharge above it. Special-area rules can be stricter – check KOC's own procedures.", "يحدد الملحق الأول من ماربول حد 15 جزءاً في المليون، ويوقف إنذار التصريف إذا تجاوزه، وقد تكون قواعد المناطق الخاصة أشد – راجع إجراءات الشركة."],
    INDUSTRY),
  mc("s15", "marine-hse", "expert",
    ["A KOC tug hears a Mayday from a vessel that nobody else seems to have heard. What call should the tug send?", "سمعت قاطرة تابعة لشركة نفط الكويت نداء «ماي داي» من سفينة لا يبدو أن أحداً غيرها سمعه. ما النداء الذي يجب أن ترسله القاطرة؟"],
    [["Mayday Relay", "ماي داي ريلاي (Mayday Relay)"], ["Seelonce Mayday", "سيلونس ماي داي (Seelonce Mayday)"], ["Sécurité", "سيكيوريتيه (Sécurité)"], ["Pan-Pan Medico", "بان-بان ميديكو (Pan-Pan Medico)"]],
    ["'Mayday Relay' passes on another vessel's distress. 'Seelonce Mayday' orders radio silence, 'Sécurité' is a safety message and 'Pan-Pan Medico' asks for medical help.", "«ماي داي ريلاي» لنقل استغاثة سفينة أخرى، و«سيلونس ماي داي» لفرض الصمت اللاسلكي، و«سيكيوريتيه» لرسائل السلامة، و«بان-بان ميديكو» لطلب مساعدة طبية."],
    INDUSTRY),

  // ---------------- KOC Marine, Maintenance & Technical ----------------
  mc("t1", "marine-tech", "medium",
    ["KOC's tugs and workboats get P&I cover from a 'club'. Who owns a P&I club?", "تحصل قاطرات وزوارق عمل شركة نفط الكويت على تغطية الحماية والتعويض (P&I) من «نادٍ». من يملك نادي الحماية والتعويض؟"],
    [["Its members – the shipowners it insures", "أعضاؤه – ملاك السفن الذين يؤمّن عليهم"], ["A national government", "حكومة وطنية"], ["The classification society", "هيئة التصنيف"], ["The port authority", "سلطة الميناء"]],
    ["P&I clubs are mutual associations: the owners they insure are also their members, sharing each other's third-party liabilities.", "نوادي الحماية والتعويض جمعيات تبادلية، فالملاك المؤمَّن عليهم هم أعضاؤها ويتقاسمون مسؤوليات الطرف الثالث فيما بينهم."],
    INDUSTRY),
  mc("t7", "marine-tech", "medium",
    ["KOC's classed vessels follow class rules from societies such as ABS, DNV and Lloyd's Register. Which body sets their common minimum technical requirements?", "تتبع وحدات شركة نفط الكويت المصنّفة قواعد هيئات تصنيف مثل ABS وDNV ولويدز ريجستر. ما الجهة التي تضع الحد الأدنى المشترك من متطلباتها الفنية؟"],
    [["IACS", "الرابطة الدولية لهيئات التصنيف (IACS)"], ["BIMCO", "بيمكو (BIMCO)"], ["OCIMF", "منتدى شركات النفط البحري (OCIMF)"], ["ISO", "المنظمة الدولية للتقييس (ISO)"]],
    ["IACS – the International Association of Classification Societies – publishes unified requirements that its member societies apply.", "تصدر الرابطة الدولية لهيئات التصنيف (IACS) متطلبات موحدة تطبقها الهيئات الأعضاء فيها."],
    INDUSTRY),
  mc("t8", "marine-tech", "medium",
    ["A KOC tug's bollard pull is measured while the tug is doing what?", "يُقاس شد المربط (bollard pull) لقاطرة شركة نفط الكويت وهي في أي حالة؟"],
    [["Pulling on a fixed point at zero speed", "تسحب نقطة ثابتة دون حركة"], ["Sailing at full speed", "تبحر بأقصى سرعة"], ["Towing a loaded barge", "تقطر صندلاً محمّلاً"], ["Turning in a full circle", "تدور دورة كاملة"]],
    ["Bollard pull is a static test: the tug pulls against a shore bollard through a load cell at zero speed, and the result in tonnes is its rating.", "شد المربط اختبار ثابت: تسحب القاطرة مربطاً على الرصيف عبر خلية قياس الحمل دون حركة، والنتيجة بالأطنان هي تصنيفها."],
    INDUSTRY),
  mc("t13", "marine-tech", "medium",
    ["On a KOC crane boat, which device warns the operator – or stops the crane – when a lift goes over its rated capacity?", "على زورق رافعة تابع لشركة نفط الكويت، ما الجهاز الذي ينبّه المشغّل – أو يوقف الرافعة – عندما يتجاوز الرفع الحمولة المقررة؟"],
    [["Safe load indicator (SLI)", "مؤشر الحمل الآمن (SLI)"], ["AIS transponder", "جهاز التعريف الآلي (AIS)"], ["EPIRB", "منارة تحديد الموقع (EPIRB)"], ["Echo sounder", "مسبار الصدى"]],
    ["A safe load indicator (or rated capacity limiter) compares the load and radius with the crane's chart and alarms or cuts out before overload.", "يقارن مؤشر الحمل الآمن (أو محدد السعة المقررة) الحمل ونصف القطر بجدول الرافعة، فيُصدر إنذاراً أو يوقفها قبل التحميل الزائد."],
    INDUSTRY),
  mc("t14", "marine-tech", "expert",
    ["If KOC hires a tow under BIMCO's TOWCON contract, how is the price set?", "إذا استأجرت شركة نفط الكويت عملية قطر بموجب عقد TOWCON من بيمكو، كيف يُحدد السعر؟"],
    [["A lump sum for the whole tow", "مبلغ مقطوع للقطر بالكامل"], ["A daily hire rate", "أجرة يومية"], ["Per tonne of cargo on the barge", "لكل طن من حمولة الصندل"], ["A share of the salvage award", "حصة من مكافأة الإنقاذ"]],
    ["TOWCON is the lump-sum towage contract; TOWHIRE is its daily-hire counterpart.", "TOWCON هو عقد القطر بمبلغ مقطوع، بينما TOWHIRE هو نظيره بالأجرة اليومية."],
    INDUSTRY),
  mc("t15", "marine-tech", "expert",
    ["In the 5-year class cycle of a KOC tug or barge, when is the intermediate survey normally carried out?", "في دورة التصنيف الخمسية لقاطرة أو صندل تابع لشركة نفط الكويت، متى يُجرى المسح الوسيط عادةً؟"],
    [["At or between the 2nd and 3rd annual surveys", "عند المسح السنوي الثاني أو الثالث أو بينهما"], ["At the 1st annual survey", "عند المسح السنوي الأول"], ["Only after a casualty", "فقط بعد وقوع حادث"], ["At the 5th anniversary", "عند الذكرى الخامسة"]],
    ["IACS rules place the intermediate survey in place of the 2nd or 3rd annual survey, or between them. Check each vessel's class rules.", "تضع قواعد IACS المسح الوسيط بدلاً من المسح السنوي الثاني أو الثالث أو بينهما، وتُراجع قواعد التصنيف لكل وحدة."],
    INDUSTRY),

  // ---------------- General KOC ----------------
  mc("g1", "general", "medium",
    ["KOC's parent company, Kuwait Petroleum Corporation (KPC), was established in which year?", "تأسست مؤسسة البترول الكويتية، الشركة الأم لنفط الكويت، في أي عام؟"],
    [["1980", "1980"], ["1975", "1975"], ["1961", "1961"], ["1990", "1990"]],
    ["KPC was established by Amiri Decree in January 1980 to bring the state oil companies under one umbrella.", "أُنشئت مؤسسة البترول الكويتية بمرسوم أميري في يناير 1980 لتجمع الشركات النفطية الحكومية تحت مظلة واحدة."],
    KOC_OPS),
  mc("g2", "general", "medium",
    ["Which field does KOC call 'the jewel in the crown' of its production?", "أي حقل تصفه الشركة بأنه «درة التاج» في عمليات الإنتاج؟"],
    [["Burgan", "برقان"], ["Sabriya", "الصابرية"], ["Raudhatain", "الروضتين"], ["Minagish", "المناقيش"]],
    ["KOC calls Burgan the jewel in the crown of its production operations – and the second largest oil field in the world.", "تصف الشركة حقل برقان بأنه درة التاج في عمليات الإنتاج، وثاني أكبر حقل نفطي في العالم."],
    KOC_OPS),
  mc("g12", "general", "expert",
    ["KOC's search for gas and light oil leads to unconventional reservoirs in rocks of which two geological periods?", "يقود بحث الشركة عن الغاز والنفط الخفيف إلى مكامن غير تقليدية في صخور أي فترتين جيولوجيتين؟"],
    [["Jurassic and Permian", "الجوراسي والبرمي"], ["Cretaceous and Tertiary", "الطباشيري والثلاثي"], ["Cambrian and Silurian", "الكمبري والسيلوري"], ["Triassic and Quaternary", "الترياسي والرباعي"]],
    ["KOC's Exploration Group says the search for gas and light oil in Jurassic and Permian rocks leads it to unconventional reservoirs.", "تذكر مجموعة الاستكشاف أن البحث عن الغاز والنفط الخفيف في صخور العصرين الجوراسي والبرمي يقودها إلى مكامن غير تقليدية."],
    KOC_OPS),
  mc("g14", "general", "expert",
    ["Besides Kuwait's own fields, KOC's vision counts production from which shared area?", "إلى جانب حقول الكويت، تشمل رؤية الشركة الإنتاج من أي منطقة مشتركة؟"],
    [["The Partitioned Zone", "المنطقة المقسومة"], ["Bubiyan Island", "جزيرة بوبيان"], ["The Rumaila field", "حقل الرميلة"], ["The Dorra offshore block only", "حقل الدرة البحري فقط"]],
    ["KOC's vision aims for sustainable oil and non-associated gas production 'including production from the Partitioned Zone'.", "تهدف رؤية الشركة إلى إنتاج مستدام للنفط والغاز غير المصاحب «بما في ذلك الإنتاج من المنطقة المقسومة»."],
    KOC_ABOUT),
  mc("g15", "general", "hard",
    ["Which KOC group carries out seismic surveying, including a large three-dimensional survey?", "أي مجموعة في الشركة تتولى المسح الزلزالي، بما في ذلك مسح ثلاثي الأبعاد واسع؟"],
    [["Exploration Group", "مجموعة الاستكشاف"], ["Drilling Group", "مجموعة الحفر"], ["Marine Operations Group", "مجموعة العمليات البحرية"], ["Gas Group", "مجموعة الغاز"]],
    ["The Exploration Group leads seismic surveying and is running an unprecedented 3D seismic survey.", "تتولى مجموعة الاستكشاف المسح الزلزالي وتنفذ مسحاً زلزالياً ثلاثي الأبعاد غير مسبوق."],
    KOC_OPS),

  // ---------------- Picture questions (Marine HSE) ----------------
  {
    ...mc("s16", "marine-hse", "medium",
      ["A KOC crane barge working at sea hoists these shapes by day. What do they tell other vessels?", "يرفع صندل رافعة تابع لشركة نفط الكويت يعمل في البحر هذه الأشكال نهاراً. ماذا تعني للسفن الأخرى؟"],
      [["Restricted in her ability to manoeuvre", "مقيدة في قدرتها على المناورة"], ["Not under command", "خارجة عن السيطرة"], ["At anchor", "راسية"], ["Aground", "جانحة"]],
      ["Ball – diamond – ball means 'restricted in ability to manoeuvre', e.g. a crane barge, dredger or diving workboat: keep clear.", "كرة – معين – كرة تعني «مقيدة في قدرتها على المناورة» مثل صندل الرافعة أو الكراكة أو زورق الغوص: ابتعد عنها."],
      COLREGS),
    image: "shape-ram",
  },
  {
    ...mc("s17", "marine-hse", "hard",
      ["A KOC tug has lost her engines and hoists these two shapes. What do they mean?", "فقدت قاطرة تابعة لشركة نفط الكويت محركاتها ورفعت هذين الشكلين. ماذا يعنيان؟"],
      [["Not under command", "خارجة عن السيطرة"], ["Restricted in her ability to manoeuvre", "مقيدة في قدرتها على المناورة"], ["At anchor", "راسية"], ["Towing more than 200 m", "تقطر لمسافة تزيد عن 200 متر"]],
      ["Two balls in a vertical line = not under command: she cannot get out of your way.", "كرتان في خط رأسي = سفينة خارجة عن السيطرة، أي لا تستطيع الابتعاد عن طريقك."],
      COLREGS),
    image: "shape-nuc",
  },
  {
    ...mc("s18", "marine-hse", "expert",
      ["A KOC barge shows these three shapes in a vertical line. What has happened?", "يُظهر صندل تابع لشركة نفط الكويت هذه الأشكال الثلاثة في خط رأسي. ماذا حدث؟"],
      [["She is aground", "جانح"], ["She is at anchor", "راسٍ"], ["She is restricted in her ability to manoeuvre", "مقيد في قدرته على المناورة"], ["She is not under command", "خارج عن السيطرة"]],
      ["Three balls in a vertical line mean a vessel aground. At anchor shows one ball.", "ثلاث كرات في خط رأسي تعني سفينة جانحة، أما الراسية فتُظهر كرة واحدة."],
      COLREGS),
    image: "shape-aground",
  },
  {
    ...mc("s19", "marine-hse", "medium",
      ["A KOC workboat supporting divers flies this flag. What should passing vessels do?", "يرفع زورق عمل تابع لشركة نفط الكويت يدعم الغواصين هذا العلم. ماذا يجب على السفن المارة أن تفعل؟"],
      [["Keep well clear at slow speed – diver down", "الابتعاد مسافة كافية وبسرعة بطيئة – يوجد غواص"], ["Send a pilot", "إرسال مرشد"], ["Stop – dangerous cargo", "التوقف – حمولة خطرة"], ["Search for a man overboard", "البحث عن شخص سقط في البحر"]],
      ["Code flag A (Alfa): 'I have a diver down; keep well clear at slow speed.'", "علم الإشارة A (ألفا): «لدي غواص تحت الماء، ابتعد مسافة كافية وبسرعة بطيئة»."],
      ICS),
    image: "flag-a",
  },
  {
    ...mc("s20", "marine-hse", "hard",
      ["A KOC barge alongside flies this red flag while transferring fuel. What does it signal?", "يرفع صندل تابع لشركة نفط الكويت راسٍ بجانب السفينة هذا العلم الأحمر أثناء نقل الوقود. ماذا يعني؟"],
      [["Loading, discharging or carrying dangerous goods", "تحميل أو تفريغ أو نقل بضائع خطرة"], ["Diver down", "يوجد غواص"], ["I require medical help", "أحتاج مساعدة طبية"], ["Vessel at anchor", "سفينة راسية"]],
      ["Code flag B (Bravo): 'I am taking in, discharging or carrying dangerous goods' – no smoking or naked flames nearby.", "علم الإشارة B (برافو): «أقوم بتحميل أو تفريغ أو نقل بضائع خطرة» – يُمنع التدخين أو اللهب المكشوف بالقرب."],
      ICS),
    image: "flag-b",
  },
  {
    ...mc("s21", "marine-hse", "medium",
      ["On a KOC crew boat you see a round blue sign like this. What kind of sign is it?", "على زورق طاقم تابع لشركة نفط الكويت ترى علامة زرقاء دائرية مثل هذه. ما نوعها؟"],
      [["Mandatory – you must do this", "إلزامية – يجب عليك القيام بذلك"], ["Prohibition – you must not do this", "منع – يُمنع القيام بذلك"], ["Warning – hazard ahead", "تحذير – يوجد خطر"], ["Safe condition – emergency equipment", "حالة آمنة – معدات الطوارئ"]],
      ["Blue circles are mandatory actions (here: wear a lifejacket). Red circles prohibit, yellow triangles warn, green squares show safety equipment and escape routes.", "الدوائر الزرقاء أوامر إلزامية (هنا: ارتداء سترة النجاة)، والدوائر الحمراء للمنع، والمثلثات الصفراء للتحذير، والمربعات الخضراء لمعدات السلامة ومخارج الطوارئ."],
      ISO7010),
    image: "sign-mandatory",
  },
];

export const getQuestion = (id: string) => questions.find((q) => q.id === id);
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
