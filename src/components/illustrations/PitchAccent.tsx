/**
 * Minh họa trọng âm cao độ: はし (箸 – đũa: cao→thấp) và はし (橋 – cầu: thấp→cao).
 */
function Word({ kanji, meaning, pattern }: { kanji: string; meaning: string; pattern: [number, number] }) {
  const y = (v: number) => (v ? 14 : 46);
  const xs = [30, 90];
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 120 92" className="h-[72px] w-[94px] shrink-0" aria-hidden>
        <polyline points={`${xs[0]},${y(pattern[0])} ${xs[1]},${y(pattern[1])}`} fill="none" stroke="#B85C70" strokeWidth="3" strokeLinecap="round" />
        {xs.map((x, i) => (
          <circle key={x} cx={x} cy={y(pattern[i])} r="6" fill={pattern[i] ? "#B85C70" : "#fff"} stroke="#B85C70" strokeWidth="2.5" />
        ))}
        <text x="30" y="84" textAnchor="middle" fontSize="22" fill="#343434" style={{ fontFamily: "var(--font-noto-jp)" }}>は</text>
        <text x="90" y="84" textAnchor="middle" fontSize="22" fill="#343434" style={{ fontFamily: "var(--font-noto-jp)" }}>し</text>
      </svg>
      <div>
        <p lang="ja" className="jp text-2xl font-bold text-ink">{kanji}</p>
        <p className="text-xs text-ink-soft">{meaning}</p>
      </div>
    </div>
  );
}

export function PitchAccentCard({ className = "" }: { className?: string }) {
  return (
    <figure className={`rounded-2xl bg-white/95 p-4 shadow-lift backdrop-blur ${className}`}>
      <figcaption className="mb-2 text-xs font-semibold text-rose">Cùng là “はし”, khác trọng âm</figcaption>
      <div className="space-y-1">
        <Word kanji="箸" meaning="đôi đũa · cao → thấp" pattern={[1, 0]} />
        <Word kanji="橋" meaning="cây cầu · thấp → cao" pattern={[0, 1]} />
      </div>
    </figure>
  );
}
