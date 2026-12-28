import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Ảnh logo thương hiệu "Học tiếng Nhật cùng Fumie" (hình tròn).
 * Đổi ảnh: thay file /public/images/logo-fumie.jpg hoặc sửa `brandImage` trong src/config/site.ts.
 */
export function TeacherPortrait({ className, priority, sizes = "(min-width: 1024px) 440px, 80vw" }: { className?: string; priority?: boolean; sizes?: string }) {
  return (
    <div className={cn("relative aspect-square overflow-hidden rounded-full bg-sakura ring-4 ring-white", className)}>
      <Image src={siteConfig.brandImage} alt="Học tiếng Nhật cùng Fumie – 風恵と日本語を学ぼう" fill sizes={sizes} className="object-cover" priority={priority} />
    </div>
  );
}
