"use client";

import type { MouseEvent, ReactNode } from "react";
import { siteConfig } from "@/config/site";

export const ZALO_QR_EVENT = "fumie:zalo-qr";

/** Điện thoại / máy tính bảng: có app Zalo → mở link trực tiếp. */
function isMobileDevice() {
  const ua = navigator.userAgent;
  return /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

/**
 * Liên kết Zalo dùng cho cả web và điện thoại:
 * - Điện thoại: mở thẳng Zalo của Fumie.
 * - Máy tính: hiện cửa sổ mã QR để quét bằng Zalo trên điện thoại.
 */
export function ZaloLink({ children, className, ariaLabel }: { children: ReactNode; className?: string; ariaLabel?: string }) {
  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (isMobileDevice()) return;
    e.preventDefault();
    window.dispatchEvent(new Event(ZALO_QR_EVENT));
  }
  return (
    <a href={siteConfig.zalo.link} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
