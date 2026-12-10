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
];

export const getQuestion = (id: string) => questions.find((q) => q.id === id);
export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
