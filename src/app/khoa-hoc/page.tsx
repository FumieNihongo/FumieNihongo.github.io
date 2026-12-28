import { targetLearners } from "@/data/roadmap";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Courses } from "@/components/sections/Courses";
import { Pricing } from "@/components/sections/Pricing";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = pageMetadata({
  title: "Khóa học tiếng Nhật online: N5, N4, N3, Kaiwa, Luyện phỏng vấn",
  description: "Danh sách khóa học tiếng Nhật online cùng Fumie: Sơ cấp N5, Sơ cấp N4, Trung cấp N3, Kaiwa giao tiếp 1-1/nhóm nhỏ và luyện phỏng vấn công ty Nhật.",
  path: "/khoa-hoc/",
});

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        jp="コース一覧"
        title="Khóa học tiếng Nhật cùng Fumie"
        description="Năm khóa học cho năm mục tiêu – từ người mới bắt đầu đến người chuẩn bị bước vào môi trường doanh nghiệp Nhật."
        crumbs={[{ label: "Khóa học" }]}
      />
      <section className="pt-14 sm:pt-16">
        <div className="container-x">
          <Reveal className="rounded-3xl bg-beige p-6 sm:p-8">
            <h2 className="font-bold">Các khóa học phù hợp với:</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {targetLearners.map((t) => (
                <li key={t} className="flex gap-2.5 text-sm leading-6">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-rose" />{t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <Courses withHeading={false} />
      <Pricing />
      <CtaBand />
    </>
  );
}
