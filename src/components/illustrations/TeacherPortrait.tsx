import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Ảnh chân dung giáo viên.
 * Điền `teacherPhoto` trong src/config/site.ts (ví dụ "/images/fumie.jpg") để dùng ảnh thật.
 * Khi chưa có ảnh, hiển thị ảnh minh họa có nhãn "Ảnh minh họa".
 */
export function TeacherPortrait({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden rounded-t-[999px] rounded-b-3xl bg-sakura", className)}>
      {siteConfig.teacherPhoto ? (
        <Image
          src={siteConfig.teacherPhoto}
          alt="Giáo viên tiếng Nhật Fumie"
          fill
          sizes="(min-width: 1024px) 420px, 80vw"
          className="object-cover"
          priority={priority}
        />
      ) : (
        <>
          <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" role="img" aria-label="Ảnh minh họa giáo viên Fumie">
            <defs>
              <linearGradient id="tp-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#F9E7EB" />
                <stop offset="1" stopColor="#F2D3DA" />
              </linearGradient>
            </defs>
            <rect width="400" height="500" fill="url(#tp-bg)" />
            <circle cx="200" cy="190" r="128" fill="#fff" opacity="0.55" />
            {/* tóc phía sau */}
            <path d="M118 210 C 110 120, 160 82, 205 84 C 262 86, 296 130, 286 214 L 290 300 L 112 300 Z" fill="#3b2f2f" />
            {/* cổ & thân */}
            <path d="M182 250 h36 v40 h-36z" fill="#f1c9b3" />
            <path d="M88 500 C 92 380, 140 300, 200 296 C 260 300, 308 380, 312 500 Z" fill="#fffdf8" />
            <path d="M200 296 L 170 300 L 200 360 L 230 300 Z" fill="#f1c9b3" />
            <path d="M88 500 C 92 380, 140 300, 170 300 L 200 380 L 230 300 C 260 300, 308 380, 312 500 Z" fill="#B85C70" opacity="0.92" />
            {/* mặt */}
            <ellipse cx="202" cy="196" rx="62" ry="72" fill="#f6d5c1" />
            {/* tóc mái */}
            <path d="M138 196 C 136 130, 176 108, 214 112 C 254 116, 272 150, 266 192 C 240 170, 214 150, 196 128 C 186 160, 162 182, 138 196 Z" fill="#3b2f2f" />
            {/* mắt, má, miệng */}
            <path d="M172 206 q 8 -7 16 0" stroke="#3b2f2f" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M216 206 q 8 -7 16 0" stroke="#3b2f2f" strokeWidth="3" fill="none" strokeLinecap="round" />
            <ellipse cx="168" cy="228" rx="11" ry="6" fill="#ecaab4" opacity="0.6" />
            <ellipse cx="238" cy="228" rx="11" ry="6" fill="#ecaab4" opacity="0.6" />
            <path d="M190 240 q 12 10 24 0" stroke="#b85c70" strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* sách */}
            <g transform="translate(150 392) rotate(-6)">
              <rect width="110" height="76" rx="6" fill="#F2EBDD" stroke="#e5dac4" strokeWidth="2" />
              <path d="M55 4 v68" stroke="#d6c7a8" strokeWidth="2" />
              <text x="27" y="48" fontSize="26" textAnchor="middle" fill="#B85C70" style={{ fontFamily: "var(--font-noto-jp)" }}>日</text>
              <text x="83" y="48" fontSize="26" textAnchor="middle" fill="#343434" style={{ fontFamily: "var(--font-noto-jp)" }}>本</text>
            </g>
            <path d="M120 432 C 140 410, 170 404, 180 420 L 168 452 Z" fill="#f6d5c1" />
            <path d="M282 430 C 262 408, 232 404, 222 420 L 234 452 Z" fill="#f6d5c1" />
          </svg>
          <span className="absolute top-[13%] left-1/2 -translate-x-1/2 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium whitespace-nowrap text-ink-soft backdrop-blur">
            Ảnh minh họa – thay bằng ảnh thật
          </span>
        </>
      )}
    </div>
  );
}
