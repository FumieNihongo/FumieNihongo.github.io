/** Cành hoa anh đào trang trí */
export function Sakura({ className }: { className?: string }) {
  const flower = (cx: number, cy: number, r: number, rot = 0) => (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d={`M0 0 C ${-r * 0.55} ${-r * 0.45}, ${-r * 0.45} ${-r * 1.05}, ${-r * 0.12} ${-r * 1.08} L 0 ${-r * 0.9} L ${r * 0.12} ${-r * 1.08} C ${r * 0.45} ${-r * 1.05}, ${r * 0.55} ${-r * 0.45}, 0 0Z`}
          fill="#F5DDE2"
          stroke="#E9B9C4"
          strokeWidth="0.8"
        />
      ))}
      <circle r={r * 0.18} fill="#B85C70" />
    </g>
  );
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path d="M200 20 C 150 40, 120 70, 90 110 S 40 170, 10 190" stroke="#8b6b5c" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.55" />
      <path d="M130 62 C 120 40, 100 30, 80 28" stroke="#8b6b5c" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
      {flower(150, 42, 18, 10)}
      {flower(96, 104, 22, -15)}
      {flower(80, 30, 13, 30)}
      {flower(50, 150, 15, 5)}
      {flower(118, 78, 10, 40)}
    </svg>
  );
}

/** Cánh hoa rơi (dùng ở Hero) */
export function FallingPetals({ count = 9 }: { count?: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="petal"
          style={{
            left: `${(i * 37) % 100}%`,
            width: 10 + ((i * 7) % 10),
            animationDuration: `${12 + ((i * 5) % 10)}s`,
            animationDelay: `${(i * 1.7) % 12}s`,
          }}
        >
          <path d="M10 1 C 15 5, 17 12, 10 19 C 3 12, 5 5, 10 1Z" fill="#F0C9D2" />
        </svg>
      ))}
    </div>
  );
}

/** Con dấu Hanko */
export function Hanko({ text = "文", className }: { text?: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`jp inline-grid aspect-square place-items-center rounded-md border-2 border-rose bg-white/80 font-bold text-rose ${className ?? ""}`}
    >
      {text}
    </span>
  );
}
