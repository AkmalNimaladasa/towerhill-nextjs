import { cloneElement, isValidElement, useId } from "react";

/** Accessible label + control + hint + error wiring. */
export function Field({
  label,
  hint,
  error,
  optional,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: React.ReactElement<Record<string, unknown>>;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const control = isValidElement(children)
    ? cloneElement(children, {
        id,
        "aria-invalid": error ? "true" : undefined,
        "aria-describedby": [hintId, errId].filter(Boolean).join(" ") || undefined,
      })
    : children;
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {optional && <span className="font-normal text-slate">(optional)</span>}
      </label>
      {control}
      {hint && !error && <p id={hintId} className="field-hint">{hint}</p>}
      {error && (
        <p id={errId} role="alert" className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** The crescent progress ring: the logo's orange arc fills as steps are completed. */
export function CrescentProgress({ step, total, labels }: { step: number; total: number; labels: string[] }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const p = (step + 1) / total;
  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" role="img" aria-label={`Step ${step + 1} of ${total}`}>
        <circle cx="32" cy="32" r={r} fill="none" stroke="currentColor" strokeOpacity=".14" strokeWidth="6" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke="#f26a1b"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - p)}
          style={{ transition: "stroke-dashoffset .8s cubic-bezier(0.16,1,0.3,1)" }}
        />
      </svg>
      <div>
        <p className="num text-sm text-slate">
          Step {step + 1} of {total}
        </p>
        <p className="font-display text-xl font-semibold text-midnight">{labels[step]}</p>
      </div>
    </div>
  );
}
