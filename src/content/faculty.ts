/**
 * Faculty. Credentials are copied exactly as printed on the institute's posters.
 * VERIFY every profile with the teacher before launch, including consent to be listed.
 */

export interface TimelineEntry {
  year: string;
  title: string;
  detail: string;
}

export interface Teacher {
  slug: string;
  name: string;
  honorific: string;
  role: string;
  subjects: string[];
  credentials: string[];
  bio: string[];
  photo: string | null;
  source: string;
  lead?: boolean;
  timeline?: TimelineEntry[];
  philosophy?: string[];
  message?: string;
  /** Shown until the owner supplies a personal message. Attributed, public-domain quotation. */
  quote?: { text: string; author: string; source: string };
}

export const faculty: Teacher[] = [
  {
    slug: "ashfaque-anasdeen",
    name: "Ashfaque Anasdeen",
    honorific: "Mr.",
    role: "Director and lead lecturer",
    subjects: ["Biology", "Chemistry", "Physics", "Mathematics", "Psychology", "O/L Science"],
    credentials: [
      "BSc in Psychology",
      "Diploma in Counselling",
      "8+ years of teaching experience (as stated in 2024)",
      "Former Sectional Head (Boys), Mount Hira International School (as stated in 2023)",
    ],
    bio: [
      "Ashfaque Anasdeen founded and directs Tower Hill Educational Institute in Keselwatta, Panadura. He teaches science, maths and psychology to students following the Cambridge, Pearson Edexcel and AQA syllabuses, and English-medium science for the Sri Lankan O/L.",
      "His degree in psychology and diploma in counselling shape the way he teaches. Alongside subject content, his seminars cover study planning, motivation and practical ways to manage exam anxiety.",
    ],
    photo: "/images/ashfaque-portrait-tall.webp",
    source: "Institute posters, 2023–2025",
    lead: true,
    timeline: [
      { year: "2017", title: "First Tower Hill students", detail: "The earliest cohort the institute still invites back to its annual Ifthar." },
      { year: "2023", title: "Sectional Head (Boys), Mount Hira International School", detail: "Held alongside directing Tower Hill, as listed on 2023 seminar posters." },
      { year: "2023", title: "Final science seminars for the O/L 2022 batch", detail: "Two-day English-medium seminar with model questions, past-paper analysis and study methods." },
      { year: "2023", title: "Exam preparation seminar, Grades 8–11", detail: "Study planning, motivation and identifying and reducing exam anxiety." },
      { year: "2024", title: "Free science seminar with tuition scholarships", detail: "A one-hour exam awarded fee discounts to students scoring 50, 75 and 90+." },
      { year: "2024", title: "Final Seminar Series with a five-teacher panel", detail: "Five days across science, maths, Sinhala, history, Islam and psychology." },
      { year: "2024", title: "Online Edexcel GCSE and AS/A2 classes", detail: "International-syllabus classes opened to students anywhere." },
    ],
    philosophy: [
      "Understand the idea before memorising the answer.",
      "Teach to the specification and the mark scheme, so effort turns into marks.",
      "Look after the student, not only the syllabus: planning, motivation and calm under pressure are taught too.",
    ],
    // TODO: add the owner's own two or three sentences as `message`; the quote below is shown until then.
    quote: {
      text: "A teacher affects eternity; he can never tell where his influence stops.",
      author: "Henry Adams",
      source: "The Education of Henry Adams, 1907",
    },
  },
  {
    slug: "nadeeka",
    name: "Nadeeka",
    honorific: "Ms.",
    role: "Seminar faculty, History",
    subjects: ["History"],
    credentials: ["BA (English), University of Jayawardhanapura", "Former teacher at St. Thomas"],
    bio: ["Taught history on the institute's 2024 Final Seminar Series for English-medium O/L students."],
    photo: null,
    source: "Final Seminar Series poster, April 2024",
  },
  {
    slug: "thuresha",
    name: "Thuresha",
    honorific: "Ms.",
    role: "Seminar faculty, Sinhala",
    subjects: ["Sinhala"],
    credentials: ["Teacher at Mount Hira International School"],
    bio: ["Taught Sinhala on the institute's 2024 Final Seminar Series for English-medium O/L students."],
    photo: null,
    source: "Final Seminar Series poster, April 2024",
  },
  {
    slug: "amna",
    name: "Amna",
    honorific: "Ms.",
    role: "Seminar faculty, Islam",
    subjects: ["Islam"],
    credentials: ["HND in Business Management", "Diploma in Teacher Training", "Former teacher at Ahaddiya"],
    bio: ["Taught Islam on the institute's 2024 Final Seminar Series for English-medium O/L students."],
    photo: null,
    source: "Final Seminar Series poster, April 2024",
  },
  {
    slug: "nuha-nihar",
    name: "Nuha Nihar",
    honorific: "Ms.",
    role: "Seminar faculty, Mathematics",
    subjects: ["Mathematics"],
    credentials: ["B.Ed (ICBM)", "Teacher at Mount Hira International School"],
    bio: ["Taught mathematics on the institute's 2024 Final Seminar Series for English-medium O/L students."],
    photo: null,
    source: "Final Seminar Series poster, April 2024",
  },
];

export function getTeacher(slug: string) {
  return faculty.find((t) => t.slug === slug);
}
export const lead = faculty[0];
