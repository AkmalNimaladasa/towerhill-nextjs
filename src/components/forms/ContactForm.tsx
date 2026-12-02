"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Field } from "./Field";
import { contactMessage, registrationLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { sfx } from "@/lib/sound";
import { WhatsAppIcon } from "../WhatsAppLink";
import { site } from "@/content/site";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  topic: z.string().min(1, "Choose a topic."),
  message: z.string().trim().min(5, "Write a short message.").max(600, "Keep it under 600 characters."),
  website: z.string().max(0).optional(),
});
type Values = z.infer<typeof schema>;

export function ContactForm() {
  const t0 = useRef(0);
  useEffect(() => {
    t0.current = Date.now();
  }, []);
  const [sent, setSent] = useState(false);
  const { register, control, trigger, getValues, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), mode: "onTouched", defaultValues: { topic: "" } });
  useWatch({ control });
  const v = getValues();
  const msg = contactMessage({ name: v.name ?? "", topic: v.topic ?? "", message: v.message ?? "" });
  const valid = schema.safeParse(v).success;

  return (
    <form noValidate onSubmit={(e) => e.preventDefault()} className="space-y-6">
      <div aria-hidden="true" className="absolute -left-[9999px]"><input tabIndex={-1} autoComplete="off" {...register("website")} /></div>
      <Field label="Your name" error={errors.name?.message}><input className="input" autoComplete="name" {...register("name")} /></Field>
      <Field label="Topic" error={errors.topic?.message}>
        <select className="input" {...register("topic")}>
          <option value="">Choose…</option>
          {["Class enquiry", "Fees and schedules", "Seminar dates", "Sharing an exam result", "Something else"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="Message" error={errors.message?.message}><textarea className="input min-h-32" maxLength={600} {...register("message")} /></Field>
      <div className="flex flex-wrap gap-3">
        <a
          href={registrationLink(msg)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            if (!valid || getValues("website") || Date.now() - t0.current < 2500) {
              e.preventDefault();
              void trigger(undefined, { shouldFocus: true });
              return;
            }
            track("contact_interaction", { method: "whatsapp_form" });
            sfx.chime();
            setSent(true);
          }}
        >
          <WhatsAppIcon /> Send on WhatsApp
        </a>
        <a
          href={`mailto:${site.contact.email}?subject=${encodeURIComponent(v.topic || "Enquiry")}&body=${encodeURIComponent(msg)}`}
          className="btn btn-ghost-light"
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            if (!valid) {
              e.preventDefault();
              void trigger(undefined, { shouldFocus: true });
              return;
            }
            track("contact_interaction", { method: "email_form" });
          }}
        >
          Send by email instead
        </a>
      </div>
      {sent && <p role="status" className="text-sm font-medium text-success">WhatsApp opened with your message. Press send there to reach the institute.</p>}
    </form>
  );
}
