"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import { Copy } from "lucide-react";
import Link from "next/link";
import { Field } from "./Field";
import { applicationMessage, recruitmentLink } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { sfx } from "@/lib/sound";
import { WhatsAppIcon } from "../WhatsAppLink";

const schema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(80),
  contactNumber: z.string().trim().refine((v) => /^\+?[\d\s-]{9,16}$/.test(v), "Enter a valid phone number."),
  email: z.email("Enter a valid email address."),
  subject: z.string().trim().min(2, "Enter the subject(s) you teach.").max(100),
  qualifications: z.string().trim().min(2, "List your main qualifications.").max(200),
  experience: z.string().min(1, "Choose your teaching experience."),
  format: z.string().min(1, "Choose a format."),
  availability: z.string().trim().min(2, "Tell us when you're available.").max(120),
  portfolio: z.union([z.literal(""), z.url("Enter a full link starting with https://")]).optional(),
  introduction: z.string().trim().min(20, "Write at least a sentence or two about yourself.").max(600, "Keep it under 600 characters."),
  consent: z.boolean().refine((v) => v, "Please confirm to continue."),
  website: z.string().max(0).optional(),
});
type Values = z.infer<typeof schema>;

export function TeacherApplicationForm({ defaultSubject = "" }: { defaultSubject?: string }) {
  const [done, setDone] = useState(false);
  const [ready, setReady] = useState(false);
  const started = useRef(false);
  const t0 = useRef(0);
  useEffect(() => {
    t0.current = Date.now();
  }, []);
  const { register, control, handleSubmit, getValues, setValue, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { subject: defaultSubject, experience: "", format: "", consent: false, portfolio: "", website: "" },
  });
  useWatch({ control });

  // Pre-fill the subject when a visitor clicks "Apply for this role" or lands with ?role=
  useEffect(() => {
    const apply = (role: string) => setValue("subject", role, { shouldValidate: false });
    const fromUrl = new URLSearchParams(window.location.search).get("role");
    if (fromUrl) apply(fromUrl);
    const onRole = (e: Event) => apply((e as CustomEvent<string>).detail);
    window.addEventListener("th-apply-role", onRole);
    return () => window.removeEventListener("th-apply-role", onRole);
  }, [setValue]);

  function onValid() {
    if (getValues("website") || Date.now() - t0.current < 3000) return;
    setReady(true);
    sfx.step();
  }
  const link = recruitmentLink(applicationMessage(getValues()));

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-white p-8 sm:p-12" role="status">
        <h3 className="text-title font-semibold text-midnight">Press send in WhatsApp to submit your application</h3>
        <p className="text-quiet mt-4 leading-relaxed">Your application is ready in WhatsApp. The institute receives it only when you send it.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp"><WhatsAppIcon /> Open WhatsApp again</a>
          <button type="button" className="btn btn-ghost-light" onClick={() => navigator.clipboard?.writeText(applicationMessage(getValues()))}>
            <Copy className="h-4 w-4" aria-hidden="true" /> Copy the message
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      noValidate
      onFocusCapture={() => {
        if (!started.current) {
          started.current = true;
          track("teacher_application_start");
        }
      }}
      onSubmit={(e) => void handleSubmit(onValid)(e)}
      className="space-y-6 rounded-[2rem] bg-white p-6 text-graphite shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)] sm:p-10"
    >
      <div aria-hidden="true" className="absolute -left-[9999px]"><input tabIndex={-1} autoComplete="off" {...register("website")} /></div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" error={errors.fullName?.message}><input className="input" autoComplete="name" {...register("fullName")} /></Field>
        <Field label="Contact number" error={errors.contactNumber?.message}><input className="input num" type="tel" autoComplete="tel" inputMode="tel" {...register("contactNumber")} /></Field>
        <Field label="Email" error={errors.email?.message}><input className="input" type="email" autoComplete="email" {...register("email")} /></Field>
        <Field label="Subject specialisation" error={errors.subject?.message}><input className="input" placeholder="e.g. A-Level Chemistry" {...register("subject")} /></Field>
      </div>
      <Field label="Academic qualifications" error={errors.qualifications?.message}><input className="input" placeholder="e.g. BSc Chemistry, PGDE" {...register("qualifications")} /></Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Teaching experience" error={errors.experience?.message}>
          <select className="input" {...register("experience")}>
            <option value="">Choose…</option>
            {["Less than 1 year", "1–3 years", "3–5 years", "5–10 years", "More than 10 years"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
        <Field label="Preferred teaching format" error={errors.format?.message}>
          <select className="input" {...register("format")}>
            <option value="">Choose…</option>
            {["Online", "In person, Panadura", "Either"].map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
      </div>
      <Field label="Availability" hint="Days and times you could teach." error={errors.availability?.message}><input className="input" placeholder="e.g. Weekday evenings, Saturdays" {...register("availability")} /></Field>
      <Field label="CV or portfolio link" optional hint="A Google Drive, LinkedIn or website link. Make sure it can be opened by anyone with the link." error={errors.portfolio?.message}>
        <input className="input" type="url" inputMode="url" placeholder="https://" {...register("portfolio")} />
      </Field>
      <Field label="A short introduction" error={errors.introduction?.message}><textarea className="input min-h-32" maxLength={600} {...register("introduction")} /></Field>
      <label className="flex gap-3 text-[0.95rem] leading-relaxed">
        <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#1e3f86]" {...register("consent")} />
        <span>I agree to share these details with Tower Hill through my own WhatsApp message for recruitment purposes. <Link href="/privacy/" className="underline">Privacy notice</Link></span>
      </label>
      {errors.consent && <p role="alert" className="field-error">{errors.consent.message}</p>}

      {!ready ? (
        <button type="submit" className="btn btn-primary" onMouseDown={(e) => e.preventDefault()}>Review application</button>
      ) : (
        <div className="rounded-2xl bg-chalk p-5">
          <p className="font-semibold text-midnight">Everything looks good.</p>
          <p className="text-quiet mt-1 text-sm">Sending opens WhatsApp with your application. It is submitted once you press send there.</p>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp mt-4"
            onClick={() => {
              track("teacher_application_whatsapp_handoff");
              sfx.chime();
              setTimeout(() => setDone(true), 400);
            }}
          >
            <WhatsAppIcon /> Send application on WhatsApp
          </a>
        </div>
      )}
    </form>
  );
}
