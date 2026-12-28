import { courses } from "@/data/courses";
import { CourseCard } from "@/components/ui/CourseCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Courses({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <section id="khoa-hoc" className="section">
      <div className="container-x">
        {withHeading && (
          <SectionHeading
            jp="コース紹介"
            title="CHỌN KHÓA HỌC PHÙ HỢP VỚI BẠN"
            description="Từ người mới bắt đầu đến người chuẩn bị phỏng vấn — mỗi khóa học được thiết kế cho một mục tiêu rõ ràng."
          />
        )}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {courses.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 120}>
              <CourseCard course={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
