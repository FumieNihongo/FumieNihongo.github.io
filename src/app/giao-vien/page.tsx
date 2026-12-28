import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Teacher } from "@/components/sections/Teacher";
import { Method } from "@/components/sections/Method";
import { Testimonials } from "@/components/sections/Testimonials";
import { siteConfig } from "@/config/site";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = pageMetadata({
  title: "Về giáo viên Fumie",
  description: "Giáo viên Fumie: tốt nghiệp loại Giỏi ngành Ngôn ngữ Nhật – Đại học Hà Nội, JLPT N1, từng học tập tại Đại học Utsunomiya, 8 năm làm việc tại doanh nghiệp Nhật Bản.",
  path: "/giao-vien/",
});

export default function TeacherPage() {
  return (
    <>
      <PageHeader
        jp="講師紹介"
        title="Gặp gỡ giáo viên Fumie"
        description="Kiến thức chuyên môn vững vàng cùng trải nghiệm thực tế tại Nhật Bản và trong doanh nghiệp Nhật."
        crumbs={[{ label: "Về giáo viên" }]}
      />
      <Teacher full />
      <Method />
      {siteConfig.show.testimonials && <Testimonials />}
      <CtaBand title="Học cùng Fumie – bắt đầu từ một buổi trao đổi" />
    </>
  );
}
