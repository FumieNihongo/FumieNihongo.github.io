import Link from "next/link";
import type { Course } from "@/types";
import { CoverArt } from "@/components/illustrations/CoverArt";
import { Icon } from "./Icon";
import { Button } from "./Button";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link href={`/khoa-hoc/${course.slug}/`} className="relative block" tabIndex={-1} aria-hidden>
        <CoverArt cover={course.cover} className="aspect-[16/9] transition duration-500 group-hover:scale-[1.03]" />
        <span className="jp absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-rose shadow-sm">{course.jpTitle}</span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">
          <Link href={`/khoa-hoc/${course.slug}/`} className="hover:text-rose">{course.title}</Link>
        </h3>
        <p className="mt-2 text-sm text-ink-soft">{course.tagline}</p>

        <div className="mt-5 rounded-xl bg-sakura-50 p-4">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-rose uppercase">
            <Icon name="user" className="h-4 w-4" />Phù hợp với
          </p>
          <p className="mt-1.5 text-sm">{course.audience.join(" · ")}</p>
        </div>

        <p className="mt-5 text-xs font-semibold tracking-wider text-ink-soft uppercase">Nội dung chính</p>
        <ul className="mt-2 space-y-2">
          {course.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm leading-6">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex gap-2.5 border-t border-dashed border-beige-dark pt-4 text-sm">
          <Icon name="target" className="mt-0.5 h-4 w-4 shrink-0 text-matcha" />
          <p><span className="font-semibold">Mục tiêu đầu ra: </span>{course.outcomes[0]}; {course.outcomes[1].charAt(0).toLowerCase() + course.outcomes[1].slice(1)}.</p>
        </div>

        <div className="mt-auto grid grid-cols-1 gap-3 pt-6 min-[420px]:grid-cols-2 lg:grid-cols-1">
          <Button href={`/khoa-hoc/${course.slug}/`} variant="outline" className="px-3 text-xs sm:text-sm">XEM CHI TIẾT</Button>
          <Button href={`/lien-he/?khoa-hoc=${course.slug}#dang-ky`} className="px-3 text-xs sm:text-sm">ĐĂNG KÝ TƯ VẤN</Button>
        </div>
      </div>
    </article>
  );
}
