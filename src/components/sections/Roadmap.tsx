import Link from "next/link";
import { learningSteps, roadmapLevels } from "@/data/roadmap";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Roadmap({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <section id="lo-trinh" className="section relative bg-white">
      <div className="container-x">
        {withHeading && (
          <SectionHeading
            jp="学習ロードマップ"
            title="MỖI HỌC VIÊN – MỘT LỘ TRÌNH PHÙ HỢP"
            description="Bắt đầu từ đúng trình độ của bạn và đi từng bước tới mục tiêu: từ nền tảng N5 đến sử dụng tiếng Nhật trong công việc."
          />
        )}

        {/* Lộ trình cấp độ */}
        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <span aria-hidden className="absolute top-10 right-[10%] left-[10%] hidden h-0.5 bg-gradient-to-r from-sakura via-rose/50 to-kin/60 lg:block" />
          {roadmapLevels.map((l, i) => (
            <Reveal as="li" key={l.level} delay={i * 110} className="relative">
              <Link href={l.href} className="group block h-full text-center">
                <span className="relative z-10 mx-auto grid h-20 w-20 place-items-center rounded-full border-4 border-white bg-sakura shadow-soft transition group-hover:bg-rose">
                  <span className="jp text-xl font-bold text-rose transition group-hover:text-white">{l.jp}</span>
                </span>
                <span className="mt-4 inline-block rounded-full bg-rose/10 px-3 py-0.5 text-xs font-bold tracking-wider text-rose">
                  {String(i + 1).padStart(2, "0")} · {l.level}
                </span>
                <h3 className="mt-2 font-bold">{l.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-ink-soft">{l.text}</p>
              </Link>
            </Reveal>
          ))}
        </ol>

        {/* Quy trình học */}
        <div className="mt-16 rounded-3xl bg-seigaiha p-1.5 sm:mt-20">
          <div className="rounded-[1.4rem] bg-cream/95 p-6 sm:p-10">
            <h3 className="text-center text-xl font-bold sm:text-2xl">
              Quy trình học <span className="jp text-base font-medium text-rose">（学習の流れ）</span>
            </h3>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {learningSteps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 90} className="relative rounded-2xl bg-white p-5 shadow-soft">
                  <span className="text-xs font-bold tracking-widest text-rose">BƯỚC {i + 1}</span>
                  <h4 className="mt-2 leading-snug font-bold">{s.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{s.text}</p>
                  {i < learningSteps.length - 1 && (
                    <Icon name="chevronRight" className="absolute top-1/2 -right-4 z-10 hidden h-6 w-6 -translate-y-1/2 rounded-full bg-rose p-1 text-white lg:block" />
                  )}
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
