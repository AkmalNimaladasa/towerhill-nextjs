export function Monogram({ name, size = "h-20 w-20 text-2xl" }: { name: string; size?: string }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-tower font-display font-bold text-chalk ring-2 ring-crescent/70 ${size}`}>
      {initials}
    </span>
  );
}

