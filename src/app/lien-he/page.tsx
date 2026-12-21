import { pageMetadata } from "@/lib/seo";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";

export const metadata = pageMetadata({
  title: "Liên hệ & Đăng ký tư vấn",
  description: "Đăng ký tư vấn lộ trình học tiếng Nhật miễn phí cùng Fumie. Liên hệ qua Zalo, Facebook, TikTok hoặc Email.",
  path: "/lien-he/",
});

export default function ContactPage() {
  return (
    <div className="pt-[4.5rem]">
      <Contact headingLevel="h1" />
      <Faq />
    </div>
  );
}
