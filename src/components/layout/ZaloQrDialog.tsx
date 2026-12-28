"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";
import { SocialIcon } from "@/components/ui/Icon";
import { ZALO_QR_EVENT } from "@/components/ui/ZaloLink";

/** Cửa sổ mã QR Zalo — hiện khi bấm liên hệ Zalo trên máy tính */
export function ZaloQrDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => ref.current?.showModal();
    window.addEventListener(ZALO_QR_EVENT, open);
    return () => window.removeEventListener(ZALO_QR_EVENT, open);
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="zalo-qr-title"
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="m-auto w-[min(92vw,400px)] rounded-3xl bg-white p-0 text-ink shadow-lift backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-7 text-center">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Đóng"
          className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full text-xl text-ink-soft transition hover:bg-sakura-50 hover:text-rose"
        >
          ×
        </button>
        <p id="zalo-qr-title" className="flex items-center justify-center gap-2 text-lg font-bold">
          <SocialIcon name="zalo" className="h-8 w-8 text-[#0068ff]" />
          Nhắn tin Zalo với Fumie
        </p>
        <Image
          src={siteConfig.zalo.qrImage}
          alt="Mã QR Zalo của Fumie"
          width={240}
          height={242}
          className="mx-auto mt-5 rounded-2xl border border-beige-dark bg-white p-2"
        />
        <ol className="mx-auto mt-5 max-w-xs space-y-1.5 text-left text-sm leading-6 text-ink-soft">
          <li><strong className="text-ink">1.</strong> Mở ứng dụng Zalo trên điện thoại</li>
          <li><strong className="text-ink">2.</strong> Bấm biểu tượng quét mã QR</li>
          <li><strong className="text-ink">3.</strong> Quét mã trên để nhắn tin cho Fumie</li>
        </ol>
        <a
          href={siteConfig.zalo.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-block text-sm font-semibold text-[#0068ff] underline-offset-4 hover:underline"
        >
          Hoặc mở bằng liên kết Zalo →
        </a>
      </div>
    </dialog>
  );
}
