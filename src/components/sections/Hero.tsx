import { siteConfig } from "@/config/site";
import { teacher } from "@/data/teacher";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { FallingPetals, Hanko, Sakura } from "@/components/illustrations/Sakura";
import { TeacherPortrait } from "@/components/illustrations/TeacherPortrait";

export function Hero() {
  return (
    <section id="trang-chu" className="relative overflow-hidden bg-gradient-to-br from-cream via-sakura-50 to-[#f9e8ec] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <FallingPetals />
      <span aria-hidden className="jp pointer-events-none absolute top-24 left-2 hidden text-sm tracking-[0.6em] text-rose/40 [writing-mode:vertical-rl] xl:block">
        日本語を一緒に勉強しましょう
      </span>
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="jp mb-5 inline-flex items-center gap-2 rounded-full border border-rose/20 bg-white/70 px-4 py-1.5 text-sm text-rose backdrop-blur">
            <Icon name="sparkle" className="h-4 w-4" />
            {siteConfig.jpSlogan}
          </p>
          <h1 className="text-[2.35rem] leading-[1.15] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            HỌC TIẾNG NHẬT
            <br />
            <span className="relative inline-block text-rose">
              CÙNG FUMIE
              <svg viewBox="0 0 300 16" className="absolute -bottom-2 left-0 w-full" aria-hidden preserveAspectRatio="none">
                <path d="M2 11 C 80 3, 200 3, 298 9" stroke="#F0C9D2" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-7 text-lg font-semibold text-ink sm:text-xl">
            Xây nền tảng vững chắc – Tự tin giao tiếp – Chinh phục mục tiêu tiếng Nhật.
          </p>
          <p className="mt-4 max-w-xl leading-8 text-pretty text-ink-soft">
            Các khóa học tiếng Nhật online từ cơ bản đến N4, giao tiếp 1-1 và luyện phỏng vấn. Lộ trình được thiết kế phù hợp với trình độ, mục tiêu và khả năng của từng học viên.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/khoa-hoc/" arrow className="py-3.5">Khám phá khóa học</Button>
            <Button href="/lien-he/#dang-ky" variant="outline" className="py-3.5">Tư vấn lộ trình miễn phí</Button>
          </div>
          <ul className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            {teacher.highlights.map((h) => (
              <li key={h.label} className="rounded-2xl border border-white bg-white/60 p-3 text-center backdrop-blur sm:p-4">
                <p className="jp text-xl font-bold text-rose sm:text-2xl">{h.value}</p>
                <p className="mt-1 text-[11px] leading-4 text-ink-soft sm:text-xs">{h.note}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-sm lg:max-w-md">
          <Sakura className="absolute -top-10 -right-10 z-10 h-40 w-40 sm:h-48 sm:w-48" />
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-3xl border-2 border-rose/25" />
          <TeacherPortrait className="aspect-[4/5] w-full shadow-lift" priority />
          <div className="animate-float absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-lift sm:-left-10">
            <Hanko text="N1" className="h-11 w-11 text-sm" />
            <div>
              <p className="text-sm font-bold">Giáo viên Fumie</p>
              <p className="text-xs text-ink-soft">JLPT N1 · ĐH Hà Nội</p>
            </div>
          </div>
          <div className="absolute top-8 -left-6 hidden rounded-2xl bg-white/90 px-4 py-3 shadow-soft backdrop-blur sm:block">
            <p className="jp text-2xl font-bold text-rose">漢字</p>
            <p className="text-[11px] text-ink-soft">Kanji · 文法 · 会話</p>
          </div>
        </div>
      </div>
    </section>
  );
}
