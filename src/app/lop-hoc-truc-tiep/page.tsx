import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { CoreValues } from "@/components/sections/CoreValues";
import { Courses } from "@/components/sections/Courses";
import { Roadmap } from "@/components/sections/Roadmap";
import { Method } from "@/components/sections/Method";
import { Teacher } from "@/components/sections/Teacher";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

export const metadata = pageMetadata({
  title: "Lớp học tiếng Nhật trực tiếp qua Zoom: N5, N4, Kaiwa 1-1, Phỏng vấn",
  description: "Lớp tiếng Nhật 1-1 và nhóm nhỏ qua Zoom cùng giáo viên Fumie: Sơ cấp N5, N4, Kaiwa giao tiếp và luyện phỏng vấn. Lộ trình cá nhân hóa theo trình độ và mục tiêu.",
  path: "/lop-hoc-truc-tiep/",
});

export default function LiveClassesPage() {
  return (
    <>
      <Hero />
      <CoreValues />
      <Courses />
      <Roadmap />
      <Method />
      <Teacher />
      <Pricing />
      <Testimonials />
      <BlogPreview />
      <Faq />
      <Contact />
    </>
  );
}
