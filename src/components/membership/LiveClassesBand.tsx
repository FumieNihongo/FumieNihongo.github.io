import Link from "next/link";
import { courses } from "@/data/courses";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

/** Giới thiệu các lớp học trực tiếp qua Zoom (1-1 & nhóm nhỏ) */
export function LiveClassesBand() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <Reveal className="grid items-center gap-8 rounded-3xl bg-seigaiha p-1.5 lg:grid-cols-1">
          <div className="grid items-center gap-8 rounded-[1.4rem] bg-cream/95 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="jp mb-2 text-sm tracking-[0.3em] text-rose">オンラインレッスン</p>
              <h2 className="text-2xl leading-snug font-bold sm:text-3xl">Muốn được kèm trực tiếp?</h2>
              <p className="mt-3 leading-7 text-ink-soft">
                Ngoài khóa học video, Fumie dạy lớp 1-1 và nhóm nhỏ qua Zoom, với lộ trình cá nhân hóa theo trình độ và mục tiêu của bạn.
              </p>
              <Button href="/lop-hoc-truc-tiep/" arrow className="mt-6">Xem lớp học trực tiếp</Button>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {courses.map((c) => (
                <li key={c.slug}>
                  <Link href={`/khoa-hoc/${c.slug}/`} className="group flex h-full items-center gap-3 rounded-2xl bg-white p-4 shadow-soft transition hover:-translate-y-0.5">
                    <span lang="ja" className="jp grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sakura-50 font-bold text-rose">{c.cover.kanji}</span>
                    <span className="flex-1 text-sm font-semibold group-hover:text-rose">{c.title}</span>
                    <Icon name="chevronRight" className="h-4 w-4 text-rose/60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
