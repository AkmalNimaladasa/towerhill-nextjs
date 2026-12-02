import { site } from "./site";

export interface Faq {
  q: string;
  a: string;
  group: "Students & parents" | "Registration" | "Teachers";
}

export const faqs: Faq[] = [
  { group: "Students & parents", q: "Which syllabuses do you teach?", a: "Cambridge, Pearson Edexcel and AQA for IGCSE/GCSE and AS/A-Level, plus the Sri Lankan G.C.E. O/L science syllabus in English medium." },
  { group: "Students & parents", q: "Which subjects are available?", a: "At IGCSE/GCSE: Biology, Chemistry, Physics, Mathematics and Psychology. At AS/A-Level: Biology and Psychology. Locally: O/L Science seminars and revision courses, and exam-preparation seminars for Grades 8–11." },
  { group: "Students & parents", q: "Can I try a class before enrolling?", a: "Yes. A free 30-minute online trial session lets you see whether the teaching style suits you before you commit." },
  { group: "Students & parents", q: "Are classes online or in person?", a: "International-syllabus classes run online in small groups or one-to-one. Local O/L seminars and revision courses take place in Panadura." },
  { group: "Students & parents", q: "What language are classes taught in?", a: "English." },
  { group: "Students & parents", q: "Where is the institute?", a: `${site.locations.main.street}, ${site.locations.main.area}, ${site.locations.main.city}. Some seminars are held at ${site.locations.seminarVenue.name}, ${site.locations.seminarVenue.street}, ${site.locations.seminarVenue.area}.` },
  { group: "Registration", q: "How much are the fees?", a: "Fees depend on the programme and on group or one-to-one format. They are shared when you enquire on WhatsApp, with no hidden charges." },
  { group: "Registration", q: "How do I register?", a: "Fill in the short registration form. It prepares a WhatsApp message with your details; send it, and the institute replies with schedules, fees and next steps. Your enquiry is only received once you press send in WhatsApp." },
  { group: "Registration", q: "Do I need to create an account?", a: "No. Nothing you type is stored on this website; it goes directly into your WhatsApp message." },
  { group: "Registration", q: "Can a parent register on behalf of a student?", a: "Yes, and we recommend it for students under 18. The form asks for a parent or guardian's name and contact number." },
  { group: "Teachers", q: "Is the institute hiring?", a: "Tower Hill welcomes applications from qualified teachers at any time. Use the Careers page to send a short application on WhatsApp." },
];
