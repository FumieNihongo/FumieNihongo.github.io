"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { headerCta, mainNav, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Trang chủ có video nền: giữ nền sáng cho thanh menu để chữ luôn dễ đọc
  const overVideo = pathname === "/" && Boolean(siteConfig.heroVideo.src);

  const isActive = (href: string) =>
    href.includes("#") ? false : href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, ""));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-beige-dark/60 bg-cream/90 shadow-[0_4px_20px_-12px_rgba(52,52,52,.25)] backdrop-blur-md"
          : overVideo
            ? "bg-cream/80 backdrop-blur-md"
            : "bg-transparent",
      )}
    >
      <div className="container-x flex h-[4.5rem] max-w-7xl! items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Điều hướng chính" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3 py-2 text-[0.9rem] font-medium whitespace-nowrap transition-colors hover:text-rose",
                    isActive(item.href) ? "text-rose" : "text-ink",
                  )}
                >
                  {item.label}
                  {isActive(item.href) && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-rose" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={headerCta.href}
            className="hidden rounded-full bg-rose px-5 py-2.5 text-sm font-semibold tracking-wide whitespace-nowrap text-white shadow-[0_8px_20px_-8px_rgb(184_92_112/0.7)] transition hover:bg-rose-dark sm:inline-flex"
          >
            {headerCta.label}
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-sakura-50 xl:hidden"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Menu điện thoại */}
      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden transition-[max-height,opacity] duration-300 xl:hidden",
          open ? "max-h-[calc(100dvh-4.5rem)] opacity-100" : "pointer-events-none max-h-0 opacity-0",
        )}
      >
        <nav aria-label="Điều hướng di động" className="container-x h-[calc(100dvh-4.5rem)] overflow-y-auto pt-2 pb-10">
          <ul className="divide-y divide-beige-dark/60">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn("flex items-center justify-between py-4 text-lg font-medium", isActive(item.href) ? "text-rose" : "text-ink")}
                >
                  {item.label}
                  <Icon name="chevronRight" className="h-5 w-5 text-rose/60" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href={headerCta.href} onClick={() => setOpen(false)} className="mt-6 flex w-full justify-center rounded-full bg-rose py-4 font-semibold text-white">
            {headerCta.label}
          </Link>
          <p className="jp mt-8 text-center text-sm text-rose/70">日本語を一緒に勉強しましょう！</p>
        </nav>
      </div>
    </header>
  );
}
