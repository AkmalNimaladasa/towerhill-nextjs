"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Copy, Pencil, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Field, CrescentProgress } from "./Field";
import { programmes, subjects } from "@/content/programmes";
import { registrationLink, registrationMessage } from "@/lib/whatsapp";
import { track } from "@/lib/analytics";
import { sfx } from "@/lib/sound";
import { WhatsAppIcon } from "../WhatsAppLink";

const phone = z
  .string()
  .trim()
  .min(1, "Enter a phone number so the institute can reply.")
  .refine((v) => /^\+?[\d\s-]{9,16}$/.test(v) && v.replace(/\D/g, "").length >= 9, "Enter a valid number, e.g. 077 123 4567 or +94 77 123 4567.");

const schema = z
  .object({
    filledBy: z.enum(["student", "parent"]),
    studentName: z.string().trim().min(2, "Enter the student's name.").max(80, "Keep the name under 80 characters."),
    guardianName: z.string().trim().max(80, "Keep the name under 80 characters.").optional(),
    contactNumber: phone,
    grade: z.string().min(1, "Choose the student's grade or year."),
    school: z.string().trim().max(100).optional(),
    subject: z.string().min(1, "Choose a subject."),
    programme: z.string().min(1, "Choose a class, or pick 'Not sure yet'."),
    format: z.string().min(1, "Choose how you'd like to attend."),
    message: z.string().trim().max(500, "Keep the message under 500 characters.").optional(),
    consent: z.boolean().refine((v) => v, "Please confirm to continue."),
    website: z.string().max(0).optional(), // honeypot
  })
  .superRefine((d, ctx) => {
    if (d.filledBy === "parent" && !d.guardianName?.trim())
      ctx.addIssue({ code: "custom", path: ["guardianName"], message: "Enter your name as the parent or guardian." });
  });

type Values = z.infer<typeof schema>;

const grades = ["Grade 8", "Grade 9", "Grade 10", "Grade 11 / O/L year", "IGCSE / GCSE Year 10", "IGCSE / GCSE Year 11", "AS Level", "A2 / A-Level", "Other"];
const formats = [
  { v: "Online, small group", d: "Live classes with a few other students" },
  { v: "Online, one-to-one", d: "Individual lessons at a time that suits you" },
  { v: "In person, Panadura", d: "Seminars and revision courses at the institute" },
  { v: "Not sure yet", d: "We'll suggest the best option after the trial" },
];

const STEPS = ["About the student", "What to study", "How to attend", "Review and send"];
const STEP_FIELDS: FieldPath<Values>[][] = [
  ["filledBy", "studentName", "guardianName", "contactNumber"],
  ["grade", "school", "subject", "programme"],
  ["format", "message"],
  ["consent"],
];

export function RegistrationForm() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [handedOff, setHandedOff] = useState(false);
  const [copied, setCopied] = useState(false);
  const started = useRef(false);
  const startedAt = useRef(0);
  const headingRef = useRef<HTMLDivElement>(null);

  const { register, control, trigger, setValue, getValues, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { filledBy: "parent", subject: "", programme: "", format: "", grade: "", consent: false, website: "" },
  });

  const v = useWatch({ control });

  // Prefill from ?programme=slug
  useEffect(() => {
    startedAt.current = Date.now();
    const slug = new URLSearchParams(window.location.search).get("programme");
    const p = programmes.find((x) => x.slug === slug);
    if (p) {
      setValue("subject", p.subject);
      setValue("programme", p.title);
    }
  }, [setValue]);

  const programmeOptions = useMemo(() => programmes.filter((p) => !v.subject || p.subject === v.subject), [v.subject]);

  const markStart = () => {
    if (started.current) return;
    started.current = true;
    track("registration_start");
  };

  const go = async (to: number) => {
    if (to > step) {
      const ok = await trigger(STEP_FIELDS[step], { shouldFocus: true });
      if (!ok) return;
      track("registration_step_complete", { step: step + 1 });
      sfx.step();
    } else sfx.tick();
    setDir(to > step ? 1 : -1);
    setStep(to);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const data = getValues();
  const message = registrationMessage({
    studentName: data.studentName,
    guardianName: data.filledBy === "parent" ? data.guardianName : data.guardianName || undefined,
    contactNumber: data.contactNumber,
    grade: data.grade,
    school: data.school,
    subject: subjects.find((s) => s.key === data.subject)?.label ?? data.subject,
    programme: data.programme,
    format: data.format,
    message: data.message,
  });
  const link = registrationLink(message);

  const send = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Must decide synchronously: the link only opens WhatsApp if we don't prevent it here.
    const bot = Boolean(getValues("website")) || Date.now() - startedAt.current < 3000;
    if (!getValues("consent") || bot) {
      e.preventDefault();
      void trigger("consent", { shouldFocus: true });
      return;
    }
    track("registration_whatsapp_handoff");
    sfx.chime();
    setTimeout(() => setHandedOff(true), 400);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  if (handedOff) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="rounded-[2rem] bg-white p-8 shadow-[0_30px_60px_-30px_rgb(12_26_58/0.35)] sm:p-12" role="status">
        <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
          <circle cx="32" cy="32" r="26" fill="none" stroke="#f26a1b" strokeWidth="6" />
          <path d="M21 33l7 7 15-16" fill="none" stroke="#0c1a3a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h2 className="mt-6 text-[length:var(--text-title)] font-semibold text-midnight">One last step: press send in WhatsApp</h2>
        <p className="text-quiet measure mt-4 text-lg leading-relaxed">
          Your message to Tower Hill is ready in WhatsApp. The institute receives your enquiry only when you send it, then replies with the trial time, schedule and fees.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" onClick={() => track("registration_whatsapp_handoff", { method: "reopen" })}>
            <WhatsAppIcon /> Open WhatsApp again
          </a>
          <button type="button" className="btn btn-ghost-light" onClick={copy}>
            <Copy className="h-4 w-4" aria-hidden="true" /> {copied ? "Message copied" : "Copy the message"}
          </button>
        </div>
        <p className="text-quiet mt-6 text-sm">No WhatsApp? Call 075 714 7018 and read the copied message.</p>
        <button type="button" className="mt-8 text-sm font-semibold text-tower underline" onClick={() => { setHandedOff(false); setStep(3); }}>
          Edit my details
        </button>
      </motion.div>
    );
  }

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -40 }),
  };

  const review: [string, string | undefined, number][] = [
    ["Student", data.studentName, 0],
    ["Parent / guardian", data.guardianName, 0],
    ["Contact number", data.contactNumber, 0],
    ["Grade", data.grade, 1],
    ["School", data.school, 1],
    ["Subject", subjects.find((s) => s.key === data.subject)?.label, 1],
    ["Class", data.programme, 1],
    ["Format", data.format, 2],
    ["Message", data.message, 2],
  ];

  return (
    <form noValidate onSubmit={(e) => e.preventDefault()} onFocusCapture={markStart} className="rounded-[2rem] bg-white p-6 shadow-[0_30px_60px_-30px_rgb(12_26_58/0.35)] sm:p-10">
      <div ref={headingRef} tabIndex={-1} className="outline-none">
        <CrescentProgress step={step} total={STEPS.length} labels={STEPS} />
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>Leave this empty <input tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      </div>

      <div className="relative mt-8 min-h-[22rem]">
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.fieldset
            key={step}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <legend className="sr-only">{STEPS[step]}</legend>

            {step === 0 && (
              <>
                <div role="radiogroup" aria-label="Who is filling in this form?" className="grid gap-3 sm:grid-cols-2">
                  {([["parent", "I'm a parent or guardian"], ["student", "I'm the student"]] as const).map(([val, lab]) => (
                    <label key={val} className="choice">
                      <input type="radio" value={val} className="h-4 w-4 accent-[#1e3f86]" {...register("filledBy", { onChange: () => sfx.select() })} />
                      <span className="font-medium">{lab}</span>
                    </label>
                  ))}
                </div>
                <Field label="Student's full name" error={errors.studentName?.message}>
                  <input className="input" autoComplete="name" {...register("studentName")} />
                </Field>
                <Field
                  label="Parent or guardian's name"
                  optional={v.filledBy === "student"}
                  hint={v.filledBy === "student" ? "Recommended for students under 18." : undefined}
                  error={errors.guardianName?.message}
                >
                  <input className="input" autoComplete={v.filledBy === "parent" ? "name" : "off"} {...register("guardianName")} />
                </Field>
                <Field label="Contact number" hint="The institute will reply to this number on WhatsApp." error={errors.contactNumber?.message}>
                  <input className="input num" type="tel" inputMode="tel" autoComplete="tel" placeholder="077 123 4567" {...register("contactNumber")} />
                </Field>
              </>
            )}

            {step === 1 && (
              <>
                <Field label="Grade or year" error={errors.grade?.message}>
                  <select className="input" {...register("grade")}>
                    <option value="">Choose…</option>
                    {grades.map((g) => <option key={g}>{g}</option>)}
                  </select>
                </Field>
                <Field label="School" optional hint="Helps us match the syllabus your school follows." error={errors.school?.message}>
                  <input className="input" autoComplete="organization" {...register("school")} />
                </Field>
                <Field label="Subject" error={errors.subject?.message}>
                  <select
                    className="input"
                    {...register("subject", {
                      onChange: () => {
                        setValue("programme", "");
                        sfx.select();
                      },
                    })}
                  >
                    <option value="">Choose…</option>
                    {subjects.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                  </select>
                </Field>
                <Field label="Class or programme" error={errors.programme?.message}>
                  <select className="input" {...register("programme", { onChange: () => sfx.select() })}>
                    <option value="">Choose…</option>
                    {programmeOptions.map((p) => <option key={p.slug} value={p.title}>{p.title}</option>)}
                    <option value="Not sure yet: please advise">Not sure yet: please advise</option>
                  </select>
                </Field>
              </>
            )}

            {step === 2 && (
              <>
                <div role="radiogroup" aria-label="Preferred class format" aria-describedby={errors.format ? "format-err" : undefined} className="grid gap-3 sm:grid-cols-2">
                  {formats.map((f) => (
                    <label key={f.v} className="choice !items-start">
                      <input type="radio" value={f.v} className="mt-1 h-4 w-4 accent-[#1e3f86]" {...register("format", { onChange: () => sfx.select() })} />
                      <span>
                        <span className="block font-medium">{f.v}</span>
                        <span className="block text-sm text-slate">{f.d}</span>
                      </span>
                    </label>
                  ))}
                </div>
                {errors.format && <p id="format-err" role="alert" className="field-error">{errors.format.message}</p>}
                <Field label="Anything else we should know?" optional hint="Exam date, topics you find hard, preferred days or times." error={errors.message?.message}>
                  <textarea className="input min-h-32 resize-y" maxLength={500} {...register("message")} />
                </Field>
              </>
            )}

            {step === 3 && (
              <>
                <dl className="divide-y divide-graphite/10 rounded-2xl bg-chalk/70 px-5">
                  {review.map(([k, val, s]) => (
                    <div key={k} className="grid grid-cols-[1fr_auto] items-start gap-3 py-3 sm:grid-cols-[10rem_1fr_auto]">
                      <dt className="text-sm text-slate">{k}</dt>
                      <dd className="order-3 col-span-2 font-medium sm:order-none sm:col-span-1">{val?.trim() ? val : <span className="text-slate">Not provided</span>}</dd>
                      <button type="button" onClick={() => go(s)} className="inline-flex items-center gap-1 text-sm font-semibold text-tower hover:underline" aria-label={`Edit ${k}`}>
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Edit
                      </button>
                    </div>
                  ))}
                </dl>
                <label className="flex gap-3 text-[0.95rem] leading-relaxed">
                  <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#1e3f86]" {...register("consent", { onChange: () => void trigger("consent") })} aria-invalid={errors.consent ? "true" : undefined} />
                  <span>
                    I am the student&rsquo;s parent or guardian, or I am the student and my parent or guardian knows I am enquiring. I understand these details are sent to Tower Hill through my own WhatsApp message and are not stored on this website. <Link href="/privacy/" className="underline">Privacy notice</Link>
                  </span>
                </label>
                {errors.consent && <p role="alert" className="field-error">{errors.consent.message}</p>}
                <p className="flex gap-2 text-sm text-slate">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  Sending opens WhatsApp with your message. Your enquiry is complete once you press send there.
                </p>
              </>
            )}
          </motion.fieldset>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" className="btn btn-ghost-light" onMouseDown={(e) => e.preventDefault()} onClick={() => go(step - 1)}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
          </button>
        ) : (
          <span />
        )}
        {step < STEPS.length - 1 ? (
          <button type="button" className="btn btn-primary !px-7" onMouseDown={(e) => e.preventDefault()} onClick={() => go(step + 1)}>
            Continue <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <a href={link} target="_blank" rel="noopener noreferrer" onMouseDown={(e) => e.preventDefault()} onClick={send} className="btn btn-whatsapp !px-7">
            <WhatsAppIcon /> Send on WhatsApp
          </a>
        )}
      </div>
      {step === STEPS.length - 1 && (
        <p className="mt-4 flex items-center gap-2 text-sm text-slate">
          <Check className="h-4 w-4 text-success" aria-hidden="true" /> No account needed. Takes about a minute.
        </p>
      )}
    </form>
  );
}
