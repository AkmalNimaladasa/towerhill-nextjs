/**
 * Privacy-conscious event tracking.
 * - Events go to window.dataLayer (GTM) and gtag (GA4) only after consent.
 * - Only whitelisted, non-identifying parameters are ever sent. Names, phone numbers,
 *   schools and messages typed into forms never leave the browser except inside the
 *   user's own WhatsApp message.
 * - A WhatsApp handoff is an enquiry, never a confirmed enrolment.
 */

export type EventName =
  | "programme_view"
  | "programme_filter"
  | "registration_start"
  | "registration_step_complete"
  | "registration_whatsapp_handoff"
  | "teacher_application_start"
  | "teacher_application_whatsapp_handoff"
  | "whatsapp_cta_click"
  | "directions_click"
  | "contact_interaction"
  | "map_load"
  | "resource_view";

type SafeParams = Partial<{
  programme: string;
  subject: string;
  level: string;
  step: number;
  location: string;
  method: string;
  article: string;
}>;

const ALLOWED = new Set(["programme", "subject", "level", "step", "location", "method", "article"]);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const CONSENT_KEY = "th-consent";

export function hasConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}

export function track(event: EventName, params: SafeParams = {}) {
  if (typeof window === "undefined") return;
  const safe: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(params)) {
    if (ALLOWED.has(k) && (typeof v === "string" || typeof v === "number")) safe[k] = v;
  }
  if (process.env.NODE_ENV === "development") console.debug("[track]", event, safe);
  if (!hasConsent()) return;
  window.dataLayer?.push({ event, ...safe });
  window.gtag?.("event", event, safe);
  if (event === "registration_whatsapp_handoff") window.fbq?.("track", "Lead");
  if (event === "teacher_application_whatsapp_handoff") window.fbq?.("track", "SubmitApplication");
}
