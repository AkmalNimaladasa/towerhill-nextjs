/**
 * Educational articles. These are general study guides drafted for the institute.
 * TODO: have Ashfaque Anasdeen review and approve each article (and adjust the author line)
 * before launch. `reviewed: false` adds a visible "draft" note on the article page.
 */

export interface PostBlock {
  type: "p" | "h2" | "ul" | "note";
  text?: string;
  items?: string[];
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  category: "Exam preparation" | "Study techniques" | "Parent guidance";
  date: string; // ISO
  readMinutes: number;
  author: string;
  reviewed: boolean;
  body: PostBlock[];
}

export const posts: Post[] = [
  {
    slug: "final-six-weeks-before-ol-science",
    title: "The final six weeks before O/L Science: a week-by-week plan",
    description: "How to divide the last six weeks before the G.C.E. O/L science paper between revision, past papers and rest.",
    category: "Exam preparation",
    date: "2026-11-20",
    readMinutes: 5,
    author: "Tower Hill Educational Institute",
    reviewed: false,
    body: [
      { type: "p", text: "Six weeks is enough time to make a real difference to a science grade, if the time is spent on the right things. The mistake most students make is rereading notes from the beginning of the textbook and running out of time before the second half." },
      { type: "h2", text: "Weeks 1–2: find your weak sections" },
      { type: "p", text: "Sit one full past paper under timed conditions in the first week. Mark it honestly against the marking scheme, then list every section where you lost marks. That list, not the textbook order, decides what you revise." },
      { type: "ul", items: ["Group lost marks into physics, chemistry and biology sections", "Mark each topic as 'don't understand', 'understand but forget' or 'careless'", "Start with 'don't understand' topics while you still have time to ask questions"] },
      { type: "h2", text: "Weeks 3–4: practise by question type" },
      { type: "p", text: "Instead of whole papers, practise one question type at a time: calculations, diagram labelling, structured explanations. Repetition within a type builds speed and shows you the patterns examiners reuse." },
      { type: "h2", text: "Weeks 5–6: full papers and recovery" },
      { type: "p", text: "Return to full timed papers, two or three a week, and review each one the same day. Keep the final two days light: short recall sessions, enough sleep and a calm routine. Tired students lose more marks to careless errors than they gain from a late-night session." },
      { type: "note", text: "Tower Hill's final seminars follow this structure, with model questions and past-paper analysis. Ask on WhatsApp about the next seminar dates." },
    ],
  },
  {
    slug: "edexcel-cambridge-aqa-what-parents-should-know",
    title: "Edexcel, Cambridge or AQA: what parents should know",
    description: "A plain guide to the three UK exam boards behind most IGCSE, GCSE and A-Level courses taken in Sri Lanka.",
    category: "Parent guidance",
    date: "2026-11-12",
    readMinutes: 4,
    author: "Tower Hill Educational Institute",
    reviewed: false,
    body: [
      { type: "p", text: "If your child attends an international school in Sri Lanka, they will usually sit exams set by one of three UK boards: Pearson Edexcel, Cambridge International or AQA (mainly through its international arm, OxfordAQA). The subjects look similar, but each board writes its own specification and papers." },
      { type: "h2", text: "Why the board matters for tuition" },
      { type: "p", text: "Topics, paper structure and the wording of mark schemes differ between boards. A tutor who teaches to the right specification avoids spending time on content your child will not be examined on, and prepares them for the question styles they will actually see." },
      { type: "ul", items: ["Ask the school which board and specification code your child follows", "Check whether they are sitting core/extended or foundation/higher tier papers", "Keep a copy of the specification; it lists every topic that can be examined"] },
      { type: "h2", text: "Questions to ask any tutor" },
      { type: "ul", items: ["Which boards have you taught, and for how long?", "How do you use past papers and mark schemes?", "How will you report progress to me?"] },
      { type: "note", text: "Tower Hill teaches Cambridge, Pearson Edexcel and AQA syllabuses. Mention your child's board in the registration form and lessons will follow it." },
    ],
  },
  {
    slug: "managing-exam-anxiety",
    title: "Managing exam anxiety: a practical routine for students",
    description: "Simple, evidence-informed habits that help students stay calm and think clearly before and during exams.",
    category: "Study techniques",
    date: "2026-10-30",
    readMinutes: 4,
    author: "Tower Hill Educational Institute",
    reviewed: false,
    body: [
      { type: "p", text: "Some nervousness before an exam is normal and can even help focus. It becomes a problem when worry stops you from revising, sleeping or recalling what you know in the exam hall. The good news is that a few habits make a measurable difference." },
      { type: "h2", text: "Before the exam" },
      { type: "ul", items: ["Practise under realistic conditions so the exam feels familiar", "Write a short revision timetable; uncertainty about what to study feeds worry", "Keep sleep regular in the final week; memory consolidates during sleep"] },
      { type: "h2", text: "In the exam hall" },
      { type: "ul", items: ["Breathe out slowly for longer than you breathe in, for one minute", "Read the whole paper and start with a question you can answer", "If your mind goes blank, move on and come back; recall often returns"] },
      { type: "h2", text: "When to ask for more help" },
      { type: "p", text: "If anxiety is affecting sleep, appetite or daily life for weeks, talk to a parent, teacher or school counsellor. Getting support early is a sensible step, not a sign of weakness." },
      { type: "note", text: "This article is general study guidance and is not a substitute for professional advice." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
