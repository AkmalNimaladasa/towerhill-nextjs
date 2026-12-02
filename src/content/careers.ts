/**
 * Advertised teaching vacancies. Each one is listed on /careers/ and published as
 * JobPosting structured data for Google Jobs. Remove an entry when the role is filled.
 */

export interface Opening {
  slug: string;
  title: string;
  subject: string;
  level: string;
  board: string;
  format: string;
  type: "PART_TIME" | "FULL_TIME" | "CONTRACTOR";
  typeLabel: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  posted: string; // ISO date
  validThrough?: string; // ISO date
}

export const openings: Opening[] = [
  {
    slug: "edexcel-igcse-chemistry-tutor",
    title: "Edexcel IGCSE Chemistry Tutor",
    subject: "Chemistry",
    level: "IGCSE",
    board: "Pearson Edexcel",
    format: "Online, or in person in Panadura",
    type: "PART_TIME",
    typeLabel: "Part-time",
    summary:
      "Tower Hill is looking for a chemistry tutor to teach Pearson Edexcel International GCSE Chemistry to small groups and one-to-one students.",
    responsibilities: [
      "Teach the Edexcel IGCSE Chemistry specification in small groups and one-to-one lessons",
      "Prepare students for Paper 1 and Paper 2 with past papers and mark-scheme feedback",
      "Run practical-skills and calculation revision before mocks and final exams",
      "Keep parents informed of progress through the institute",
    ],
    requirements: [
      "A degree in chemistry or a closely related subject",
      "Experience teaching IGCSE or GCSE Chemistry, ideally the Edexcel specification",
      "Clear, confident teaching in English",
      "Availability for weekday evening or weekend sessions",
    ],
    posted: "2026-12-02",
  },
];

export const getOpening = (slug: string) => openings.find((o) => o.slug === slug);
