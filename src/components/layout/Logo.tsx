import Link from "next/link";
import { siteConfig } from "@/config/site";

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#B85C70" />
      <circle cx="44" cy="20" r="9" fill="#F5DDE2" opacity="0.9" />
      <text x="30" y="45" textAnchor="middle" fontSize="30" fontWeight="700" fill="#FFFDF8" style={{ fontFamily: "var(--font-noto-jp)" }}>
        文
      </text>
    </svg>
  );
}

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${siteConfig.name} – Trang chủ`}>
      <LogoMark className="h-10 w-10 shrink-0 transition-transform group-hover:-rotate-6" />
      <span className="leading-tight whitespace-nowrap">
        <span className={`block text-[11px] font-medium tracking-[0.18em] uppercase ${light ? "text-white/70" : "text-ink-soft"}`}>
          Học tiếng Nhật cùng
        </span>
        <span className={`block text-lg font-bold ${light ? "text-white" : "text-ink"}`}>
          Fumie <span className="jp text-sm font-medium text-rose">ふみえ</span>
        </span>
      </span>
    </Link>
  );
}
