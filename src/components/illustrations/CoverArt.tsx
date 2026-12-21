import Image from "next/image";
import type { ArtTheme, Cover } from "@/types";
import { cn } from "@/lib/utils";

const themes: Record<ArtTheme, { from: string; to: string; ink: string; sun: string }> = {
  sakura: { from: "#FBEFF2", to: "#F5DDE2", ink: "#B85C70", sun: "#E9AFBD" },
  matcha: { from: "#F4F3E8", to: "#E3E7D2", ink: "#6F7F52", sun: "#C5CFA8" },
  sora: { from: "#F1F4F7", to: "#DCE5EE", ink: "#5B7894", sun: "#B4C7D8" },
  kin: { from: "#FBF6EC", to: "#F2E4C9", ink: "#A57A3C", sun: "#E2C796" },
};

/**
 * Ảnh bìa cho khóa học / bài viết.
 * - Có `cover.src` → hiển thị ảnh thật (tối ưu bằng next/image).
 * - Chưa có ảnh → tự tạo ảnh minh họa phong cách Nhật từ chữ Kanji.
 */
export function CoverArt({ cover, className, priority }: { cover: Cover; className?: string; priority?: boolean }) {
  if (cover.src) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image src={cover.src} alt={cover.alt} fill sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" priority={priority} />
      </div>
    );
  }
  const t = themes[cover.theme];
  const id = `g-${cover.theme}-${cover.kanji.charCodeAt(0)}`;
  return (
    <div className={cn("relative overflow-hidden", className)} role="img" aria-label={cover.alt}>
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={t.from} />
            <stop offset="1" stopColor={t.to} />
          </linearGradient>
          <pattern id={`${id}-w`} width="40" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 20a20 20 0 0 1 40 0M8 20a12 12 0 0 1 24 0M15 20a5 5 0 0 1 10 0" fill="none" stroke={t.ink} strokeOpacity="0.12" strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width="400" height="240" fill={`url(#${id})`} />
        <rect y="170" width="400" height="70" fill={`url(#${id}-w)`} />
        <circle cx="300" cy="96" r="62" fill={t.sun} opacity="0.55" />
        <path d="M0 175 Q 100 150 200 172 T 400 168" fill="none" stroke={t.ink} strokeOpacity="0.25" strokeWidth="1.5" />
        <g fill={t.ink} opacity="0.35">
          <circle cx="58" cy="44" r="3" />
          <circle cx="82" cy="62" r="2" />
          <circle cx="40" cy="80" r="2.5" />
        </g>
      </svg>
      <span
        aria-hidden
        className="jp absolute top-1/2 right-[16%] -translate-y-[58%] text-7xl font-bold sm:text-8xl"
        style={{ color: t.ink, textShadow: "0 2px 0 rgba(255,255,255,.6)" }}
      >
        {cover.kanji}
      </span>
    </div>
  );
}
