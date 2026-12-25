import Link from "next/link";
import { mainNav, siteConfig } from "@/config/site";
import { courses } from "@/data/courses";
import { Icon, SocialIcon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

export function SocialLinks({ className = "" }: { className?: string }) {
  const items = [
    { name: "facebook", href: siteConfig.social.facebook, label: "Facebook" },
    { name: "tiktok", href: siteConfig.social.tiktok, label: "TikTok" },
    { name: "zalo", href: siteConfig.social.zalo, label: "Zalo" },
  ] as const;
  return (
    <div className={`flex gap-3 ${className}`}>
      {items.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-rose"
        >
          <SocialIcon name={s.name} className={s.name === "zalo" ? "h-6 w-6 text-[#0068ff]" : "h-5 w-5"} />
        </a>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#2f2a29] text-white/80">
      <span aria-hidden className="jp pointer-events-none absolute -right-6 -bottom-10 text-[11rem] leading-none font-bold text-white/[0.03] select-none">
        日本語
      </span>
      <div className="container-x relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-5 text-sm leading-7">{siteConfig.message}</p>
          <SocialLinks className="mt-6" />
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-widest text-white uppercase">Khám phá</h2>
          <ul className="space-y-2.5 text-sm">
            {[...mainNav.slice(1), { label: "Lộ trình học", href: "/lo-trinh-hoc/" }, { label: "Tài liệu học tập", href: "/tai-lieu/" }].map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-sakura">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-widest text-white uppercase">Khóa học</h2>
          <ul className="space-y-2.5 text-sm">
            {courses.map((c) => (
              <li key={c.slug}><Link href={`/khoa-hoc/${c.slug}/`} className="hover:text-sakura">{c.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-widest text-white uppercase">Liên hệ</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><Icon name="phone" className="h-5 w-5 shrink-0 text-sakura" />Zalo: {siteConfig.contact.phone}</li>
            <li className="flex gap-3"><Icon name="mail" className="h-5 w-5 shrink-0 text-sakura" /><a href={`mailto:${siteConfig.contact.email}`} className="break-all hover:text-sakura">{siteConfig.contact.email}</a></li>
            <li className="flex gap-3"><Icon name="clock" className="h-5 w-5 shrink-0 text-sakura" />{siteConfig.contact.workingHours}</li>
            <li className="flex gap-3"><Icon name="video" className="h-5 w-5 shrink-0 text-sakura" />Học online qua Zoom</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="jp">{siteConfig.jpSlogan}</p>
        </div>
      </div>
    </footer>
  );
}
