/**
 * Programmes, read from the institute's posters:
 *  - "Cambridge / Edexcel / AQA online classes" (O/L: Biology, Chemistry, Physics, Mathematics, Psychology; A/L: Biology, Psychology)
 *  - "Online Edexcel classes" (Oct 2024): Edexcel GCSE + AS/A2
 *  - Local-syllabus English-medium science seminars and revision courses (2023–2024)
 * Schedules and fees are not published yet (TODO). Past seminar fees are kept in the results timeline as history only.
 */

export type Level = "IGCSE / GCSE" | "AS / A-Level" | "Local O/L" | "Grades 8–11";
export type Format = "Online" | "In person" | "Online or in person";
export type SubjectKey = "biology" | "chemistry" | "physics" | "mathematics" | "psychology" | "science" | "study-skills";

export interface Programme {
  slug: string;
  title: string;
  subject: SubjectKey;
  subjectLabel: string;
  level: Level;
  boards: string[];
  format: Format;
  groupSize: string;
  medium: string;
  summary: string;
  description: string[];
  outcomes: string[];
  teacher: string; // faculty slug
  /** TODO: fill when the owner confirms. Shown as "Shared on enquiry" when null. */
  schedule: string | null;
  fee: string | null;
  status: "Enrolling" | "Seasonal" | "On request";
  keywords: string[];
}

const intlBoards = ["Cambridge", "Pearson Edexcel", "AQA"];
const intlGroup = "Small groups or one-to-one";

export const programmes: Programme[] = [
  {
    slug: "igcse-gcse-biology",
    title: "IGCSE / GCSE Biology",
    subject: "biology",
    subjectLabel: "Biology",
    level: "IGCSE / GCSE",
    boards: intlBoards,
    format: "Online",
    groupSize: intlGroup,
    medium: "English",
    summary: "Cells to ecosystems, taught to the wording examiners reward.",
    description: [
      "Biology rewards precise language. Students work through each topic until they can explain it in the exact terms a mark scheme looks for, then apply it to unfamiliar exam questions.",
      "Lessons follow your board's specification (Cambridge, Pearson Edexcel or AQA), so time is spent only on what you will be examined on.",
    ],
    outcomes: [
      "Explain core processes (respiration, photosynthesis, inheritance, homeostasis) in mark-scheme language",
      "Interpret practical and data-response questions with confidence",
      "Build a revision plan that covers the whole specification before mocks",
    ],
    teacher: "ashfaque-anasdeen",
    schedule: null,
    fee: null,
    status: "Enrolling",
    keywords: ["IGCSE biology tuition", "Edexcel GCSE biology online", "Cambridge biology tutor Sri Lanka"],
  },
  {
    slug: "igcse-gcse-chemistry",
    title: "IGCSE / GCSE Chemistry",
    subject: "chemistry",
    subjectLabel: "Chemistry",
    level: "IGCSE / GCSE",
    boards: intlBoards,
    format: "Online",
    groupSize: intlGroup,
    medium: "English",
    summary: "Bonding, moles and reactions, made logical rather than memorised.",
    description: [
      "Chemistry becomes manageable once the underlying logic is clear. We build from atomic structure and bonding to quantitative chemistry, so calculations stop feeling like guesswork.",
      "Regular past-paper practice shows students where marks are lost and how to recover them.",
    ],
    outcomes: [
      "Handle mole calculations and equations step by step",
      "Predict properties from bonding and structure",
      "Answer extended-response questions with a clear structure",
    ],
    teacher: "ashfaque-anasdeen",
    schedule: null,
    fee: null,
    status: "Enrolling",
    keywords: ["IGCSE chemistry tuition", "GCSE chemistry online classes Sri Lanka"],
  },
  {
    slug: "igcse-gcse-physics",
    title: "IGCSE / GCSE Physics",
    subject: "physics",
    subjectLabel: "Physics",
    level: "IGCSE / GCSE",
    boards: intlBoards,
    format: "Online",
    groupSize: intlGroup,
    medium: "English",
    summary: "Forces, electricity and waves, with the maths kept visible.",
    description: [
      "Physics questions combine a concept with a calculation. Students learn to identify which principle applies, set up the equation and show working that earns method marks.",
      "Topics include motion, forces, energy, electricity, waves and electromagnetism, adjusted to your board.",
    ],
    outcomes: [
      "Choose and rearrange the right equation under time pressure",
      "Explain experiments and sources of error",
      "Turn graphs and data into clear conclusions",
    ],
    teacher: "ashfaque-anasdeen",
    schedule: null,
    fee: null,
    status: "Enrolling",
    keywords: ["IGCSE physics tuition", "GCSE physics tutor online"],
  },
  {
    slug: "igcse-gcse-mathematics",
    title: "IGCSE / GCSE Mathematics",
    subject: "mathematics",
    subjectLabel: "Mathematics",
    level: "IGCSE / GCSE",
    boards: intlBoards,
    format: "Online",
    groupSize: intlGroup,
    medium: "English",
    summary: "Method first, then speed: algebra, geometry and statistics.",
    description: [
      "Maths confidence comes from method. Each lesson pairs a worked approach with timed practice, so students can recognise question types and work through them quickly.",
      "Suitable for Foundation and Higher tiers; the level is set after the free trial session.",
    ],
    outcomes: [
      "Recognise common question types and the method for each",
      "Reduce careless errors with a consistent working layout",
      "Finish papers on time",
    ],
    teacher: "ashfaque-anasdeen",
    schedule: null,
    fee: null,
    status: "Enrolling",
    keywords: ["IGCSE maths tuition", "Edexcel GCSE maths online classes"],
  },
  {
    slug: "igcse-gcse-psychology",
    title: "IGCSE / GCSE Psychology",
    subject: "psychology",
    subjectLabel: "Psychology",
    level: "IGCSE / GCSE",
    boards: intlBoards,
    format: "Online",
    groupSize: intlGroup,
    medium: "English",
    summary: "Taught by a psychology graduate: studies, theories and evaluation.",
    description: [
      "Psychology is Ashfaque Anasdeen's own degree subject. Students learn the key studies and theories, then practise the evaluation skills that separate a pass from a top grade.",
    ],
    outcomes: [
      "Recall key studies with aims, methods and findings",
      "Write balanced evaluations using strengths and limitations",
      "Apply research methods knowledge to novel scenarios",
    ],
    teacher: "ashfaque-anasdeen",
    schedule: null,
    fee: null,
    status: "Enrolling",
    keywords: ["GCSE psychology tutor", "IGCSE psychology online Sri Lanka"],
  },
  {
    slug: "as-a-level-biology",
    title: "AS / A-Level Biology",
    subject: "biology",
    subjectLabel: "Biology",
    level: "AS / A-Level",
    boards: ["Pearson Edexcel", "Cambridge", "AQA"],
    format: "Online",
    groupSize: intlGroup,
    medium: "English",
    summary: "AS and A2 biology, from biomolecules to genetics, with exam technique.",
    description: [
      "A-Level biology demands depth and accurate terminology. Lessons cover the specification content and the skills tested in practical and synoptic questions.",
      "Students sitting Edexcel International AS/A2 (IAL) and other boards are welcome.",
    ],
    outcomes: [
      "Master high-weight topics such as genetics, physiology and biochemistry",
      "Write long answers that hit every marking point",
      "Analyse experimental data and statistics",
    ],
    teacher: "ashfaque-anasdeen",
    schedule: null,
    fee: null,
    status: "Enrolling",
    keywords: ["A level biology tuition Sri Lanka", "Edexcel IAL biology online"],
  },
  {
    slug: "as-a-level-psychology",
    title: "AS / A-Level Psychology",
    subject: "psychology",
    subjectLabel: "Psychology",
    level: "AS / A-Level",
    boards: ["Pearson Edexcel", "Cambridge", "AQA"],
    format: "Online",
    groupSize: intlGroup,
    medium: "English",
    summary: "Approaches, research methods and essay skills at A-Level depth.",
    description: [
      "A-Level psychology essays are marked on knowledge, application and evaluation. Students practise all three with feedback on real exam-style questions.",
    ],
    outcomes: [
      "Structure 16- and 20-mark essays",
      "Use research methods and statistics correctly",
      "Connect approaches and debates across topics",
    ],
    teacher: "ashfaque-anasdeen",
    schedule: null,
    fee: null,
    status: "Enrolling",
    keywords: ["A level psychology tutor online", "Edexcel A level psychology Sri Lanka"],
  },
  {
    slug: "ol-science-english-medium",
    title: "O/L Science (English medium)",
    subject: "science",
    subjectLabel: "Science",
    level: "Local O/L",
    boards: ["Sri Lanka G.C.E. O/L"],
    format: "In person",
    groupSize: "Classes and seminars",
    medium: "English",
    summary: "Local-syllabus science revision and final seminars in Panadura.",
    description: [
      "Since 2023 the institute has run English-medium science revision courses and final seminars for the Sri Lankan G.C.E. Ordinary Level, covering physics, chemistry and biology sections of the syllabus.",
      "Seminars include model questions, analysis of past papers and study methods for the final weeks before the exam.",
    ],
    outcomes: [
      "Revise the highest-weight sections of the syllabus",
      "Practise model and past questions under exam conditions",
      "Plan the final weeks of preparation",
    ],
    teacher: "ashfaque-anasdeen",
    schedule: null,
    fee: null,
    status: "Seasonal",
    keywords: ["O/L science tuition Panadura", "English medium science class Panadura", "O/L tuition classes in Panadura"],
  },
  {
    slug: "exam-preparation-seminars",
    title: "Exam preparation & study skills",
    subject: "study-skills",
    subjectLabel: "Study skills",
    level: "Grades 8–11",
    boards: ["All syllabuses"],
    format: "In person",
    groupSize: "Seminar groups",
    medium: "English",
    summary: "Study planning, motivation and managing exam anxiety.",
    description: [
      "Drawing on his background in psychology and counselling, Ashfaque Anasdeen runs seminars on how to plan revision, stay motivated and recognise and reduce exam anxiety.",
    ],
    outcomes: [
      "Build a realistic term-exam study plan",
      "Recognise signs of exam anxiety and use practical ways to reduce it",
      "Use study methods suited to the final weeks before an exam",
    ],
    teacher: "ashfaque-anasdeen",
    schedule: null,
    fee: null,
    status: "Seasonal",
    keywords: ["exam preparation seminar Panadura", "study skills Grade 10"],
  },
];

export const subjects = [
  { key: "biology", label: "Biology" },
  { key: "chemistry", label: "Chemistry" },
  { key: "physics", label: "Physics" },
  { key: "mathematics", label: "Mathematics" },
  { key: "psychology", label: "Psychology" },
  { key: "science", label: "O/L Science" },
  { key: "study-skills", label: "Study skills" },
] as const;

export const levels: Level[] = ["IGCSE / GCSE", "AS / A-Level", "Local O/L", "Grades 8–11"];

export function getProgramme(slug: string) {
  return programmes.find((p) => p.slug === slug);
}
