import { siteConfig } from "@/config/site";
import { SocialIcon } from "@/components/ui/Icon";

/** Nút liên hệ nhanh Zalo cố định góc màn hình */
export function FloatingContact() {
  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <a
        href={siteConfig.zalo.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn tin Zalo"
        className="group relative grid h-12 w-12 place-items-center rounded-full bg-[#0068ff] text-[#0068ff] shadow-lg transition hover:scale-105"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#0068ff]/30 [animation-duration:2.5s]" />
        <SocialIcon name="zalo" className="relative h-12 w-12" />
        <span className="pointer-events-none absolute right-14 rounded-full bg-ink px-3 py-1 text-xs whitespace-nowrap text-white opacity-0 transition group-hover:opacity-100">Chat Zalo</span>
      </a>
    </div>
  );
}
