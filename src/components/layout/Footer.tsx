import Link from "next/link";
import { mainNav, siteConfig } from "@/config/site";
import { courses } from "@/data/courses";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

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
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-widest text-white uppercase">Khám phá</h2>
          <ul className="space-y-2.5 text-sm">
            {mainNav.slice(1).map((n) => (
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
            <li className="flex gap-3"><Icon name="video" className="h-5 w-5 shrink-0 text-sakura" />Học online qua Zoom</li>
          </ul>
          <a href={siteConfig.zalo.link} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center gap-3 rounded-2xl bg-white/5 p-3 transition hover:bg-white/10">
            <Image src={siteConfig.zalo.qrImage} alt="Mã QR Zalo của Fumie" width={72} height={73} className="shrink-0 rounded-lg bg-white p-1" />
            <span className="text-sm leading-6">Quét mã QR hoặc bấm để <strong className="text-white">nhắn Zalo</strong></span>
          </a>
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
