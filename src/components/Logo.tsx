/**
 * Vector rendition of the THE monogram (navy ring, orange crescent).
 * TODO: replace with the institute's original vector logo file when supplied.
 */
export function LogoMark({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const ink = tone === "dark" ? "#eef2f7" : "#1e3f86";
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <path d="M78 22 A40 40 0 1 0 82 72" fill="none" stroke={tone === "dark" ? "#2c55aa" : "#1e3f86"} strokeWidth="8" strokeLinecap="round" />
      <path d="M58 16 A36 36 0 0 1 74 80" fill="none" stroke="#f26a1b" strokeWidth="7" strokeLinecap="round" />
      <text x="47" y="60" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="800" fontSize="29" letterSpacing="-1" fill={ink}>
        THE
      </text>
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark className="h-10 w-10 shrink-0" tone={tone} />
      <span className="whitespace-nowrap leading-none">
        <span className={`block font-display text-[1.05rem] font-bold tracking-[-0.02em] ${tone === "dark" ? "text-chalk" : "text-midnight"}`}>Tower Hill</span>
        <span className={`block text-[0.72rem] font-medium ${tone === "dark" ? "text-mist" : "text-slate"}`}>Educational Institute</span>
      </span>
    </span>
  );
}
