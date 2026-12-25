import { siteConfig } from "@/config/site";
import { membershipFaqs } from "@/data/membership";
import { MemberHero } from "@/components/membership/MemberHero";
import { Greeting } from "@/components/membership/Greeting";
import { Services } from "@/components/membership/Services";
import { Programs } from "@/components/membership/Programs";
import { Challenge } from "@/components/membership/Challenge";
import { Plans } from "@/components/membership/Plans";
import { Enroll } from "@/components/membership/Enroll";
import { LiveClassesBand } from "@/components/membership/LiveClassesBand";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Faq } from "@/components/sections/Faq";

export const metadata = {
  title: { absolute: `${siteConfig.name} – Khóa học online qua video: phát âm, nghe, nói` },
  description:
    "Khóa học tiếng Nhật online qua video cùng Fumie: luyện phát âm, nhịp, trọng âm, ngữ điệu, luyện nghe và luyện nói. Thử thách phát âm hằng tháng và nhận xét riêng. Thanh toán chuyển khoản / QR.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <MemberHero />
      <Greeting />
      <Services />
      <Programs />
      <Challenge />
      <Testimonials />
      <Plans />
      <Enroll />
      <Faq faqs={membershipFaqs} description="Chưa thấy câu hỏi của bạn? Nhắn tin cho Fumie qua Zalo hoặc Facebook nhé." />
      <LiveClassesBand />
      <BlogPreview />
    </>
  );
}
