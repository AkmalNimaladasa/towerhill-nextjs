/**
 * The institute's public record, taken from its own Instagram posts and posters.
 * Nothing here is estimated. Exam results and testimonials are empty until the owner
 * supplies verified results with student/parent consent.
 */

export interface Milestone {
  date: string;
  iso: string;
  title: string;
  detail: string;
  image?: string;
}

export const milestones: Milestone[] = [
  { date: "2017", iso: "2017", title: "The first Tower Hill students", detail: "Every year since, past students from 2017 onwards are invited back to the institute's Ifthar." },
  { date: "April 2023", iso: "2023-04", title: "100+ students at the Ifthar programme", detail: "Present and past students came together, with students contributing to the meal themselves.", image: "/images/ifthar-2023-board.webp" },
  { date: "May 2023", iso: "2023-05-05", title: "Final Science Seminar, O/L 2022 batch", detail: "Two days of model questions, past-paper analysis, revision of key sections and study methods for the last weeks.", image: "/images/seminar-class-2.webp" },
  { date: "May 2023", iso: "2023-05-23", title: "Batch of '22 farewell", detail: "Certificates of excellence for committed students, and a thumbprint heart from the whole batch.", image: "/images/batch22-frame.webp" },
  { date: "June 2023", iso: "2023-06", title: "Grade 10 rapid science revision", detail: "The first five chapters of the first-term syllabus covered in one month, in English medium." },
  { date: "October 2023", iso: "2023-10-28", title: "Exam preparation seminar, Grades 8–11", detail: "How to prepare for third-term exams, plan study time and identify and reduce anxiety." },
  { date: "March 2024", iso: "2024-03-02", title: "Free science seminar with scholarships", detail: "A one-hour exam turned effort into fee discounts: 50% off for 50+, one month free for 75+, two months free for 90+." },
  { date: "April 2024", iso: "2024-04-22", title: "Final Seminar Series", detail: "Five days, six subjects and a five-teacher panel for English-medium O/L candidates." },
  { date: "October 2024", iso: "2024-10-28", title: "Online Edexcel GCSE and AS/A2 classes", detail: "International-syllabus classes open to students anywhere in Sri Lanka and beyond." },
  { date: "March 2025", iso: "2025-03-28", title: "Annual Ifthar for past and present students", detail: "Free of charge, open to every student since 2017." },
];

/** Verified facts used for counters. Every number must trace back to a source. */
export const verifiedFacts = [
  { value: 2017, suffix: "", label: "The year Tower Hill welcomed its first students", source: "Ifthar 2025 poster" },
  { value: 8, suffix: "+", label: "Years of teaching experience", source: "2024 posters" },
  { value: 100, suffix: "+", label: "Students at the 2023 Ifthar", source: "Instagram, April 2023" },
  { value: 3, suffix: "", label: "Exam boards taught: Cambridge, Edexcel, AQA", source: "Online classes poster" },
];

/** TODO: add verified exam results, e.g. { year: "2024", exam: "O/L", subject: "Science", result: "A", student: "Initials only, with consent" } */
export const examResults: { year: string; exam: string; subject: string; result: string; student: string }[] = [];

/** TODO: add testimonials only with written consent. Use first names or initials for students under 18. */
export const testimonials: { quote: string; name: string; relation: string }[] = [];
