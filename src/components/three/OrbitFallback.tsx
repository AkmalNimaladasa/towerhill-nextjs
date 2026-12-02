/** Static/low-power version of the hero orbit. Pure SVG, ~2 KB. */
export function OrbitFallback() {
  const R = 210;
  const items = [
    { a: 100, d: "M-14 -18 C 6 -8, -6 8, 14 18 M14 -18 C -6 -8, 6 8, -14 18 M-9 -10 H9 M-9 10 H9 M-12 0 H12" }, // DNA
    { a: 165, d: "M0 -18 L15.6 -9 L15.6 9 L0 18 L-15.6 9 L-15.6 -9 Z M0 -10 L8.7 -5 L8.7 5 L0 10 L-8.7 5 L-8.7 -5 Z" }, // benzene
    { a: 228, d: "M-20 0 A20 7 0 1 0 20 0 A20 7 0 1 0 -20 0 M-10 -17 A20 7 60 1 0 10 17 A20 7 60 1 0 -10 -17" }, // atom
    { a: 292, d: "M0 -19 L18 -6 L11 16 L-11 16 L-18 -6 Z M0 -19 L0 2 M18 -6 L0 2 M11 16 L0 2 M-11 16 L0 2 M-18 -6 L0 2" }, // polyhedron
    { a: 350, d: "M-14 -8 L0 -16 L14 -6 L10 12 L-8 14 Z M-14 -8 L10 12 M0 -16 L-8 14 M14 -6 L-8 14" }, // network
  ];
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg viewBox="-300 -300 600 600" className="absolute left-1/2 top-[5rem] h-[min(72vw,26rem)] w-[min(72vw,26rem)] -translate-x-1/2 xl:left-auto xl:right-[2%] xl:top-1/2 xl:h-[min(52vw,44rem)] xl:w-[min(52vw,44rem)] xl:-translate-y-1/2 xl:translate-x-0">
        <defs>
          <radialGradient id="of-glow">
            <stop offset="0" stopColor="#2c55aa" stopOpacity=".45" />
            <stop offset="1" stopColor="#0c1a3a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle r="290" fill="url(#of-glow)" />
        <path d="M150 -110 A170 170 0 1 0 160 95" fill="none" stroke="#1e3f86" strokeWidth="26" strokeLinecap="round" />
        <path d="M40 -150 A150 150 0 0 1 120 125" fill="none" stroke="#f26a1b" strokeWidth="9" strokeLinecap="round" />
        <circle r={R} fill="none" stroke="#5a78b8" strokeOpacity=".4" strokeWidth="1" />
        <g style={{ transformOrigin: "0 0", animation: "orbit-spin 140s linear infinite" }}>
          {items.map((it, i) => {
            const rad = (it.a * Math.PI) / 180;
            return (
              <g key={i} transform={`translate(${Math.cos(rad) * R} ${-Math.sin(rad) * R})`}>
                <circle r="30" fill="#0c1a3a" stroke="#2c55aa" />
                <path d={it.d} fill="none" stroke={i % 2 ? "#e8eef8" : "#ffb27a"} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
