import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { SocialIcon } from "./Icon";

/** Thẻ liên hệ Zalo: mã QR (quét bằng điện thoại) + nút mở Zalo */
export function ZaloCard({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <div className={cn("flex items-center gap-5 rounded-3xl bg-white p-5 shadow-soft", compact && "gap-4 p-4", className)}>
      <Image
        src={siteConfig.zalo.qrImage}
        alt="Mã QR Zalo của Fumie"
        width={compact ? 96 : 148}
        height={compact ? 97 : 149}
        className="shrink-0 rounded-xl border border-beige-dark bg-white p-1"
      />
      <div className="min-w-0">
        <p className="flex items-center gap-2 font-bold text-ink">
          <SocialIcon name="zalo" className="h-7 w-7 shrink-0 text-[#0068ff]" />
          Liên hệ qua Zalo
        </p>
        <p className="mt-1.5 text-sm leading-6 text-ink-soft">Mở Zalo, quét mã QR để nhắn tin trực tiếp với Fumie.</p>
        <a
          href={siteConfig.zalo.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex rounded-full bg-[#0068ff] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0055d4]"
        >
          Mở Zalo
        </a>
      </div>
    </div>
  );
}
