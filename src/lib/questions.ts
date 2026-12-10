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
  // Scope: marine HSE only, on tugs, crew boats, pilot boats, OSRVs, workboats, crane boats and barges.
  {
    id: "s1",
    category: "marine-hse",
    difficulty: "easy",
    type: "multiple",
    question: {
      en: "What is the main job of an OSRV (Oil Spill Response Vessel)?",
      ar: "ما المهمة الرئيسية لسفينة الاستجابة للانسكابات النفطية (OSRV)؟",
    },
    options: [
      { en: "Contain and recover spilled oil with booms and skimmers", ar: "احتواء النفط المنسكب واستعادته باستخدام الحواجز العائمة وأجهزة الكشط" },
      { en: "Tow barges between ports", ar: "قطر الصنادل بين الموانئ" },
      { en: "Carry crews to offshore sites", ar: "نقل الطواقم إلى المواقع البحرية" },
      { en: "Lift heavy loads with a crane", ar: "رفع الأحمال الثقيلة بالرافعة" },
    ],
    answer: 0,
    explanation: {
      en: "An OSRV carries spill response equipment – booms to contain the oil and skimmers to recover it – and is kept ready to respond quickly to a spill.",
      ar: "تحمل سفينة OSRV معدات الاستجابة للانسكاب – حواجز عائمة لاحتواء النفط وأجهزة كشط لاستعادته – وتبقى جاهزة للاستجابة السريعة لأي انسكاب.",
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
      en: "Which MARPOL Annex controls the discharge of oily bilge water from the engine rooms of tugs and workboats?",
      ar: "أي ملحق من اتفاقية ماربول ينظّم تصريف مياه الآسن الزيتية من غرف محركات القاطرات وزوارق العمل؟",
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
    id: "s3",
    category: "marine-hse",
    difficulty: "easy",
    type: "truefalse",
    question: {
      en: "A permit to work is needed before hot work, such as welding, on board a tug, crane boat or barge.",
      ar: "يلزم الحصول على تصريح عمل قبل تنفيذ أعمال ساخنة مثل اللحام على متن قاطرة أو زورق رافعة أو صندل.",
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
      en: "Before anyone enters an enclosed space on a barge, such as a void space or ballast tank, the oxygen reading should be about:",
      ar: "قبل دخول أي شخص إلى مكان مغلق في صندل، مثل فراغ أو خزان صابورة، يجب أن تكون قراءة الأكسجين حوالي:",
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
      en: "On a tug, what is 'girting' (also called girding or tripping)?",
      ar: "ما المقصود بظاهرة «الجرتنق» (girting) في القاطرة؟",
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
    id: "s6",
    category: "marine-hse",
    difficulty: "easy",
    type: "multiple",
    question: {
      en: "When passengers transfer from a crew boat to an offshore platform or another vessel, what must each of them wear?",
      ar: "عند انتقال الركاب من زورق نقل الطاقم إلى منصة بحرية أو سفينة أخرى، ماذا يجب أن يرتدي كل منهم؟",
    },
    options: [
      { en: "An approved lifejacket", ar: "سترة نجاة معتمدة" },
      { en: "A hard hat only", ar: "خوذة فقط" },
      { en: "Gloves only", ar: "قفازات فقط" },
      { en: "Nothing, if the sea is calm", ar: "لا شيء إذا كان البحر هادئاً" },
    ],
    answer: 0,
    explanation: {
      en: "Over-water transfers need an approved lifejacket, and a transfer goes ahead only when the master confirms the sea conditions are safe.",
      ar: "يتطلب الانتقال فوق الماء ارتداء سترة نجاة معتمدة، ولا يتم الانتقال إلا بعد أن يؤكد الربان أن حالة البحر آمنة.",
    },
    source: INDUSTRY,
    reviewed: false,
  },
  {
    id: "s7",
    category: "marine-hse",
    difficulty: "hard",
    type: "multiple",
    question: {
      en: "Which SOLAS regulation sets the rules for pilot transfer arrangements used when a pilot boards a ship from a pilot boat?",
      ar: "ما لائحة سولاس التي تحدد قواعد ترتيبات نقل المرشد عند صعوده إلى السفينة من زورق الإرشاد؟",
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
    id: "t1",
    category: "marine-tech",
    difficulty: "easy",
    type: "multiple",
    question: {
      en: "In marine insurance for tugs and workboats, what does 'P&I' stand for?",
      ar: "في التأمين البحري للقاطرات وزوارق العمل، ماذا يعني اختصار «P&I»؟",
    },
    options: [
      { en: "Protection and Indemnity", ar: "الحماية والتعويض" },
      { en: "Property and Insurance", ar: "الممتلكات والتأمين" },
      { en: "Port and Inspection", ar: "الميناء والتفتيش" },
      { en: "Personnel and Injury", ar: "الأفراد والإصابات" },
    ],
    answer: 0,
    explanation: {
      en: "P&I clubs cover third-party liabilities such as crew injury, pollution, wreck removal and damage to other people's property.",
      ar: "تغطي نوادي الحماية والتعويض مسؤوليات الطرف الثالث مثل إصابات الطاقم والتلوث وإزالة الحطام والأضرار بممتلكات الغير.",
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
      en: "Which insurance covers physical damage to a tug or barge itself?",
      ar: "ما نوع التأمين الذي يغطي الأضرار المادية التي تلحق بالقاطرة أو الصندل نفسه؟",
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
      en: "How often is the class renewal (special) survey of a classed tug or barge normally carried out?",
      ar: "كم مرة يُجرى عادةً مسح التجديد (المسح الخاص) لتصنيف القاطرة أو الصندل المصنّف؟",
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
      en: "Under typical class rules, how many bottom surveys (usually in drydock) does a classed tug or barge need in each 5-year class cycle?",
      ar: "وفق قواعد التصنيف المعتادة، كم عدد مسوحات القاع (عادةً في الحوض الجاف) التي تحتاجها القاطرة أو الصندل المصنّف في كل دورة تصنيف مدتها 5 سنوات؟",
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
      en: "On an 'ASD tug', what does ASD stand for?",
      ar: "في «قاطرة ASD»، ماذا يعني الاختصار ASD؟",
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
      en: "Which organisation publishes the standard towage contracts TOWCON and TOWHIRE, and the SUPPLYTIME charter for offshore support vessels?",
      ar: "ما المنظمة التي تصدر عقدَي القطر القياسيين TOWCON وTOWHIRE وعقد الإيجار SUPPLYTIME لسفن الدعم البحري؟",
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
  {
    id: "t7",
    category: "marine-tech",
    difficulty: "easy",
    type: "truefalse",
    question: {
      en: "A classification society (such as ABS, DNV or Lloyd's Register) sets and checks technical standards for vessels such as tugs, crane boats and barges.",
      ar: "تضع هيئة التصنيف (مثل ABS أو DNV أو لويدز ريجستر) المعايير الفنية للوحدات البحرية مثل القاطرات وزوارق الرافعات والصنادل وتتحقق منها.",
    },
    options: TF,
    answer: 0,
    explanation: {
      en: "True. Class societies set rules for hull and machinery and survey vessels to keep them 'in class'.",
      ar: "صح. تضع هيئات التصنيف قواعد للبدن والآلات وتجري مسوحات للوحدات البحرية للحفاظ على تصنيفها.",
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
      { en: "Petrochemical Industries Company (PIC)", ar: "شركة صناعة الكيماويات البترولية" },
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
    ["About how many oil wells were set ablaze in Kuwait in 1991?", "كم بئراً نفطية تقريباً أُشعلت فيها النيران في الكويت عام 1991؟"],
    [["About 700", "حوالي 700"], ["About 70", "حوالي 70"], ["About 2,000", "حوالي 2000"], ["About 7,000", "حوالي 7000"]],
    ["KOC records that about 700 wells were set ablaze by the retreating forces before their defeat in 1991.", "تذكر الشركة أن حوالي 700 بئر أُشعلت فيها النيران على يد القوات المنسحبة قبل هزيمتها عام 1991."],
    KOC_FIRES),
  mc("h9", "history", "hard",
    ["The largest oil well fire of 1991 was at which well?", "أكبر حريق لبئر نفطية عام 1991 كان في أي بئر؟"],
    [["Burgan 160", "برقان 160"], ["Sabriya 1", "الصابرية 1"], ["Raudhatain 7", "الروضتين 7"], ["Minagish 22", "المناقيش 22"]],
    ["After working east of Um-Ghudair, the Kuwait Wild Well Killers joined other teams to put out the largest fire, at Burgan 160.", "بعد العمل شرق أم غدير، انضم فريق إطفاء الآبار الكويتي إلى فرق أخرى لإطفاء أكبر حريق في بئر برقان 160."],
    KOC_FIRES),
  mc("h10", "history", "medium",
    ["In 2003 the Kuwait Wild Well Killers put out well fires in which Iraqi oil field?", "في عام 2003 أطفأ فريق إطفاء الآبار الكويتي حرائق آبار في أي حقل نفطي عراقي؟"],
    [["Al-Rumaila", "الرميلة"], ["Kirkuk", "كركوك"], ["Majnoon", "مجنون"], ["West Qurna", "غرب القرنة"]],
    ["They extinguished the A1 and A2 well fires in Al-Rumaila, working through sandstorms, mines and a shortage of water.", "أطفأ الفريق حرائق البئرين A1 وA2 في حقل الرميلة رغم العواصف الرملية والألغام وشح المياه."],
    KOC_FIRES),
  mc("h11", "history", "hard",
    ["What was the most wells the Kuwait Wild Well Killers brought under control in a single day?", "ما أكبر عدد من الآبار سيطر عليه فريق إطفاء الآبار الكويتي في يوم واحد؟"],
    [["13", "13"], ["3", "3"], ["7", "7"], ["41", "41"]],
    ["They averaged three wells a day, with a record of 13 in one day. 41 is the total number of wells the team itself put out.", "كان المعدل ثلاث آبار يومياً، والرقم القياسي 13 بئراً في يوم واحد، أما 41 فهو إجمالي الآبار التي أطفأها الفريق بنفسه."],
    KOC_FIRES),
  mc("h12", "history", "medium",
    ["In 2018, what did the late Amir Sheikh Sabah Al-Ahmad turn to launch the first export of KOC's light oil?", "في عام 2018، ماذا أدار الأمير الراحل الشيخ صباح الأحمد لتدشين أول تصدير للنفط الخفيف؟"],
    [["A symbolic silver wheel", "عجلة فضية رمزية"], ["A golden key", "مفتاح ذهبي"], ["A ship's steering wheel", "دفّة سفينة"], ["A ceremonial valve made of pearl", "صمام احتفالي من اللؤلؤ"]],
    ["His Highness turned a symbolic silver wheel to trigger the export of the first shipment of high-quality light oil.", "أدار سموه عجلة فضية رمزية لإطلاق تصدير أول شحنة من النفط الخفيف عالي الجودة."],
    KOC_HISTORY),
  mc("h13", "history", "hard",
    ["After 1991, about how many surface 'oil lakes' did KOC have to recover and treat?", "بعد عام 1991، كم «بحيرة نفطية» سطحية تقريباً كان على الشركة معالجتها؟"],
    [["About 240", "حوالي 240"], ["About 24", "حوالي 24"], ["About 2,400", "حوالي 2400"], ["Only 2", "اثنتان فقط"]],
    ["Al Ta'meer worked to recover about 20 million barrels of weathered crude from roughly 240 surface oil lakes.", "عمل مشروع التعمير على استعادة نحو 20 مليون برميل من النفط المتقادم من حوالي 240 بحيرة نفطية سطحية."],
    KOC_FIRES),

  // ---------------- KOC Marine HSE ----------------
  mc("s8", "marine-hse", "easy",
    ["The distress call 'Mayday' comes from which language?", "من أي لغة جاءت كلمة الاستغاثة «ماي داي» (Mayday)؟"],
    [["French – 'm'aider', help me", "الفرنسية – «m'aider» أي ساعدني"], ["English – the month of May", "الإنجليزية – شهر مايو"], ["German – 'Mai Tag'", "الألمانية – «Mai Tag»"], ["Latin – 'mea dei'", "اللاتينية – «mea dei»"]],
    ["'Mayday' comes from the French 'venez m'aider' – come and help me. It is said three times for grave and imminent danger.", "جاءت «ماي داي» من العبارة الفرنسية «venez m'aider» أي تعالوا ساعدوني، وتُقال ثلاث مرات عند خطر جسيم ووشيك."],
    INDUSTRY),
  mc("s9", "marine-hse", "easy",
    ["Which VHF channel is the international distress, safety and calling channel used by tugs and crew boats?", "ما قناة VHF الدولية للاستغاثة والسلامة والنداء التي تستخدمها القاطرات وزوارق الطاقم؟"],
    [["Channel 16", "القناة 16"], ["Channel 9", "القناة 9"], ["Channel 72", "القناة 72"], ["Channel 1", "القناة 1"]],
    ["VHF Channel 16 (156.8 MHz) is kept for distress, safety and calling. After first contact, traffic moves to a working channel.", "تُخصَّص القناة 16 (156.8 ميغاهرتز) للاستغاثة والسلامة والنداء، وبعد الاتصال الأول ينتقل الحديث إلى قناة عمل."],
    INDUSTRY),
  tf("s10", "marine-hse", "medium",
    ["'SOS' stands for 'Save Our Souls'.", "«SOS» اختصار لعبارة «أنقذوا أرواحنا» (Save Our Souls)."],
    false,
    ["False. SOS is not an abbreviation: it was chosen because · · · – – – · · · is easy to send and recognise in Morse code.", "خطأ. ليست SOS اختصاراً، بل اختيرت لأن إشارتها في شفرة مورس (· · · – – – · · ·) سهلة الإرسال والتمييز."],
    INDUSTRY),
  mc("s11", "marine-hse", "medium",
    ["On the radio, what does the call 'Pan-Pan' signal?", "ماذا يعني النداء «بان-بان» (Pan-Pan) على الراديو؟"],
    [["An urgent situation that is not yet a distress", "حالة عاجلة لم تصل بعد إلى الاستغاثة"], ["Grave and imminent danger to life", "خطر جسيم ووشيك على الأرواح"], ["A routine weather report", "نشرة طقس اعتيادية"], ["The end of a radio conversation", "نهاية المحادثة اللاسلكية"]],
    ["'Pan-Pan' (from the French 'panne', breakdown) signals urgency, such as engine failure or a crew member needing medical advice. 'Mayday' is for distress.", "«بان-بان» (من الفرنسية «panne» أي عطل) تعني حالة عاجلة مثل تعطل المحرك أو حاجة أحد الطاقم إلى استشارة طبية، أما «ماي داي» فللاستغاثة."],
    INDUSTRY),
  mc("s12", "marine-hse", "hard",
    ["During towing or mooring, what is the 'snap-back zone'?", "أثناء القطر أو الرسو، ما المقصود بـ«منطقة الارتداد» (snap-back zone)؟"],
    [["The area where a parting rope can whip back and strike people", "المنطقة التي قد يرتد إليها الحبل عند انقطاعه فيصيب الأشخاص"], ["The deck area reserved for spare ropes", "منطقة على السطح مخصصة للحبال الاحتياطية"], ["The water behind the tug's propellers", "المياه خلف مراوح القاطرة"], ["The radio range of the tug", "مدى الاتصال اللاسلكي للقاطرة"]],
    ["A rope under tension stores energy. If it parts, it can recoil with deadly force, so crews keep clear of the snap-back zone whenever a line is loaded.", "يخزّن الحبل المشدود طاقة كبيرة، وإذا انقطع قد يرتد بقوة قاتلة، لذا يبتعد الطاقم عن منطقة الارتداد كلما كان الحبل محمّلاً."],
    INDUSTRY),
  mc("s13", "marine-hse", "medium",
    ["The huge oil spill in Kuwait's waters in 1991 was caused by:", "تسبب في التسرب النفطي الضخم في مياه الكويت عام 1991:"],
    [["Oil deliberately released by retreating Iraqi forces", "نفط أطلقته القوات العراقية المنسحبة عمداً"], ["A storm damaging offshore platforms", "عاصفة أضرت بالمنصات البحرية"], ["An earthquake under the Gulf", "زلزال تحت مياه الخليج"], ["A leak at a refinery pipeline", "تسرب من خط أنابيب مصفاة"]],
    ["In 1991 the former Iraqi regime deliberately released oil into the Gulf – one of the largest oil spills in history, and a reason oil spill response readiness matters so much in Kuwait.", "في عام 1991 أطلق النظام العراقي السابق النفط في الخليج عمداً، وكان من أكبر التسربات النفطية في التاريخ، ولهذا تحظى الجاهزية لمكافحة الانسكابات بأهمية كبيرة في الكويت."],
    "Public history – please verify"),

  // ---------------- KOC Marine, Maintenance & Technical ----------------
  mc("t8", "marine-tech", "easy",
    ["A tug's 'bollard pull' measures what?", "ماذا يقيس «شد المربط» (bollard pull) للقاطرة؟"],
    [["Its pulling power, in tonnes", "قوة السحب لديها بالأطنان"], ["Its top speed, in knots", "سرعتها القصوى بالعقدة"], ["The length of its towline", "طول حبل القطر"], ["Its fuel use per hour", "استهلاكها للوقود في الساعة"]],
    ["Bollard pull is the force a tug can exert when pulling against a fixed point at zero speed. It is measured in tonnes and is the headline figure for choosing a tug.", "شد المربط هو القوة التي تبذلها القاطرة عند السحب من نقطة ثابتة دون حركة، ويقاس بالأطنان، وهو الرقم الأهم عند اختيار القاطرة."],
    INDUSTRY),
  mc("t9", "marine-tech", "medium",
    ["The load line mark painted on a barge's side is nicknamed after which person?", "علامة خط التحميل المرسومة على جانب الصندل سُميت شعبياً باسم من؟"],
    [["Samuel Plimsoll", "صامويل بليمسول"], ["Isaac Newton", "إسحاق نيوتن"], ["Lloyd of Lloyd's Register", "لويد مؤسس لويدز"], ["Horatio Nelson", "هوراشيو نيلسون"]],
    ["The 'Plimsoll line' is named after Samuel Plimsoll, a British MP who campaigned in the 1870s against dangerously overloaded vessels.", "سُمي «خط بليمسول» باسم صامويل بليمسول، النائب البريطاني الذي ناضل في سبعينيات القرن التاسع عشر ضد تحميل السفن فوق طاقتها."],
    INDUSTRY),
  mc("t10", "marine-tech", "medium",
    ["In a drydock, what are the blocks that a tug or barge's keel rests on called?", "في الحوض الجاف، ماذا تسمى الكتل التي يرتكز عليها قاع القاطرة أو الصندل؟"],
    [["Keel blocks", "كتل القاع (Keel blocks)"], ["Fairleads", "موجّهات الحبال"], ["Bollards", "المرابط"], ["Fenders", "المصدّات"]],
    ["The vessel settles onto keel blocks (with side blocks for support) as the dock is pumped dry. A docking plan shows where each block goes so the hull is not damaged.", "تستقر الوحدة البحرية على كتل القاع (مع كتل جانبية للدعم) أثناء تفريغ الحوض من الماء، ويحدد مخطط الإرساء مكان كل كتلة حتى لا يتضرر البدن."],
    INDUSTRY),
  mc("t11", "marine-tech", "medium",
    ["In a time charter for a tug or crew boat, what does 'off-hire' mean?", "في عقد الإيجار الزمني لقاطرة أو زورق طاقم، ماذا يعني «خارج الإيجار» (off-hire)؟"],
    [["The charterer stops paying hire while the vessel cannot work, e.g. a breakdown", "يتوقف المستأجر عن دفع الإيجار أثناء عجز الوحدة عن العمل، مثل حدوث عطل"], ["The vessel is sold to a new owner", "بيع الوحدة لمالك جديد"], ["The crew is on annual leave", "الطاقم في إجازة سنوية"], ["The charter is extended for free", "تمديد العقد مجاناً"]],
    ["Off-hire clauses (as in BIMCO's SUPPLYTIME) stop the hire payments for time lost through breakdown, deficiency of crew or drydocking, so the owner bears that loss.", "تُوقف بنود «خارج الإيجار» (كما في عقد SUPPLYTIME من بيمكو) دفعات الإيجار عن الوقت الضائع بسبب الأعطال أو نقص الطاقم أو الحوض الجاف، فيتحمل المالك تلك الخسارة."],
    INDUSTRY),
  mc("t12", "marine-tech", "hard",
    ["Which marine insurance principle – dating back to ancient Rhodes – shares the cost of a deliberate sacrifice made to save everyone in a sea venture?", "أي مبدأ في التأمين البحري – يعود إلى جزيرة رودس القديمة – يوزّع كلفة التضحية المتعمدة لإنقاذ الجميع في الرحلة البحرية؟"],
    [["General Average", "الخسارة العامة المشتركة (General Average)"], ["Particular Average", "الخسارة الخاصة"], ["Subrogation", "الحلول"], ["Utmost good faith", "منتهى حسن النية"]],
    ["Under General Average, if something is sacrificed to save the vessel and what it carries, all parties share the loss. It is still applied today through the York-Antwerp Rules.", "وفق مبدأ الخسارة العامة المشتركة، إذا ضُحّي بشيء لإنقاذ الوحدة البحرية وحمولتها، تقاسم جميع الأطراف الخسارة، ولا يزال يطبَّق اليوم عبر قواعد يورك-أنتويرب."],
    INDUSTRY),
  mc("t13", "marine-tech", "easy",
    ["On a crane boat, what does 'SWL' marked on the crane mean?", "على زورق الرافعة، ماذا يعني الرمز «SWL» المكتوب على الرافعة؟"],
    [["Safe Working Load", "حمل العمل الآمن"], ["Sea Water Level", "مستوى مياه البحر"], ["Standard Winch Length", "الطول القياسي للونش"], ["Ship Weight Limit", "حد وزن السفينة"]],
    ["SWL is the maximum load the crane may lift in normal service. It must never be exceeded, and lifting gear is tested and certified against it.", "SWL هو أقصى حمل يسمح للرافعة برفعه في الخدمة العادية، ولا يجوز تجاوزه أبداً، وتُختبر معدات الرفع وتُعتمد على أساسه."],
    INDUSTRY),

  // ---------------- General KOC ----------------
  mc("g7", "general", "easy",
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
  mc("g10", "general", "easy",
    ["How many different types of oil does KOC say it produces?", "كم نوعاً مختلفاً من النفط تقول الشركة إنها تنتجه؟"],
    [["Three", "ثلاثة"], ["One", "واحد"], ["Five", "خمسة"], ["Ten", "عشرة"]],
    ["KOC produces three different types of oil, plus natural gas, across its areas of operation.", "تنتج الشركة ثلاثة أنواع مختلفة من النفط إضافة إلى الغاز الطبيعي في مناطق عملياتها."],
    KOC_ABOUT),
  mc("g11", "general", "medium",
    ["What do the North Kuwait fields hold large reserves of?", "ما الذي تحتويه حقول شمال الكويت باحتياطيات كبيرة؟"],
    [["Heavy oil", "النفط الثقيل"], ["Gold", "الذهب"], ["Fresh groundwater only", "المياه الجوفية العذبة فقط"], ["Uranium", "اليورانيوم"]],
    ["The North Kuwait fields contain large heavy oil reserves, which need complex operations to extract.", "تحتوي حقول شمال الكويت على احتياطيات كبيرة من النفط الثقيل يتطلب استخراجها عمليات معقدة."],
    KOC_OPS),
  mc("g12", "general", "easy",
    ["KOC's long-term strategy is named after which year?", "تحمل الاستراتيجية طويلة المدى للشركة اسم أي عام؟"],
    [["2040", "2040"], ["2030", "2030"], ["2035", "2035"], ["2050", "2050"]],
    ["KOC's website presents its '2040 Strategy' alongside its vision and operations.", "يعرض موقع الشركة «استراتيجية 2040» إلى جانب رؤيتها وعملياتها."],
    "kockw.com – Profile › 2040 Strategy"),
  mc("g13", "general", "medium",
    ["Which of these is NOT one of KOC's responsibilities?", "أي مما يلي ليس من مسؤوليات شركة نفط الكويت؟"],
    [["Refining crude oil into fuels", "تكرير النفط الخام إلى وقود"], ["Exploring for oil and gas in Kuwait", "استكشاف النفط والغاز في الكويت"], ["Drilling wells", "حفر الآبار"], ["Storing crude and delivering it for export", "تخزين النفط الخام وتسليمه للتصدير"]],
    ["Under KPC, KOC explores, drills, produces, stores and delivers crude for export. Refining is done by other KPC companies, such as KNPC.", "تتولى الشركة تحت مظلة مؤسسة البترول الاستكشاف والحفر والإنتاج والتخزين وتسليم النفط للتصدير، أما التكرير فتقوم به شركات أخرى تابعة للمؤسسة مثل شركة البترول الوطنية."],
    KOC_OPS),
];

export const getQuestion = (id: string) => questions.find((q) => q.id === id);
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
