import { site } from "@/content/site";

/** Build a wa.me link with a properly URL-encoded message. */
export function waLink(number: string, message?: string) {
  const digits = number.replace(/\D/g, "");
  return message ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : `https://wa.me/${digits}`;
}

export function registrationLink(message?: string) {
  return waLink(site.contact.whatsappRegistration, message);
}

export function recruitmentLink(message?: string) {
  return waLink(site.contact.whatsappRecruitment, message);
}

/** Prefilled message for a specific programme CTA. */
export function programmeEnquiry(title: string) {
  return `Hello! I'd like to know more about ${title} at ${site.name}. Could you share the schedule, fees and how to book the free trial session?`;
}

const clean = (v?: string) => (v && v.trim() ? v.trim() : "Not provided");

export interface RegistrationData {
  studentName: string;
  guardianName?: string;
  contactNumber: string;
  grade: string;
  school?: string;
  subject: string;
  programme: string;
  format: string;
  message?: string;
}

export function registrationMessage(d: RegistrationData) {
  return [
    "Hello! I would like to register for a class at your institute.",
    "",
    `Student Name: ${clean(d.studentName)}`,
    `Parent/Guardian: ${clean(d.guardianName)}`,
    `Contact Number: ${clean(d.contactNumber)}`,
    `Grade: ${clean(d.grade)}`,
    ...(d.school?.trim() ? [`School: ${d.school.trim()}`] : []),
    `Subject: ${clean(d.subject)}`,
    `Preferred Programme: ${clean(d.programme)}`,
    `Class Format: ${clean(d.format)}`,
    `Additional Information: ${clean(d.message)}`,
    "",
    "Please provide further registration details.",
  ].join("\n");
}

export interface ApplicationData {
  fullName: string;
  contactNumber: string;
  email: string;
  subject: string;
  qualifications: string;
  experience: string;
  format: string;
  availability: string;
  portfolio?: string;
  introduction: string;
}

export function applicationMessage(d: ApplicationData) {
  return [
    `Hello! I would like to apply to teach at ${site.name}.`,
    "",
    `Full Name: ${clean(d.fullName)}`,
    `Contact Number: ${clean(d.contactNumber)}`,
    `Email: ${clean(d.email)}`,
    `Subject Specialisation: ${clean(d.subject)}`,
    `Qualifications: ${clean(d.qualifications)}`,
    `Teaching Experience: ${clean(d.experience)}`,
    `Preferred Format: ${clean(d.format)}`,
    `Availability: ${clean(d.availability)}`,
    `CV / Portfolio: ${clean(d.portfolio)}`,
    "",
    `About me: ${clean(d.introduction)}`,
  ].join("\n");
}

export function contactMessage(d: { name: string; topic: string; message: string }) {
  return [`Hello! My name is ${clean(d.name)}.`, `Topic: ${clean(d.topic)}`, "", clean(d.message)].join("\n");
}
