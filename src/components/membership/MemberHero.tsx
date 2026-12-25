import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { FallingPetals, Sakura } from "@/components/illustrations/Sakura";
import { TeacherPortrait } from "@/components/illustrations/TeacherPortrait";
import { PitchAccentCard } from "@/components/illustrations/PitchAccent";

const chips = [
  { icon: "video", text: "Học qua video, mọi lúc" },
  { icon: "pen", text: "Thử thách phát âm mỗi tháng" },
  { icon: "chat", text: "Nhận xét phát âm riêng" },
] as const;

export function MemberHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cream via-sakura-50 to-[#f9e8ec] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <FallingPetals count={7} />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose/20 bg-white/70 px-4 py-1.5 text-sm font-medium text-rose backdrop-blur">
            <Icon name="sparkle" className="h-4 w-4" />
            Khóa học tiếng Nhật online qua video
          </p>
          <h1 className="text-[2.2rem] leading-[1.12] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            Nói tiếng Nhật
            <br />
            <span className="text-rose">tự nhiên hơn</span> mỗi ngày
          </h1>
          <p lang="ja" className="jp mt-4 text-lg text-rose/80">自然な日本語を、一緒に。</p>
          <p className="mt-5 max-w-xl text-lg leading-8 text-pretty text-ink-soft">
            Luyện phát âm, nhịp điệu, trọng âm và ngữ điệu qua video bài giảng. Gửi bài ghi âm và nhận nhận xét riêng từ Fumie để sửa đúng chỗ bạn đang sai.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#bang-gia" arrow className="py-3.5">Xem các gói học</Button>
            <Button href="#chuong-trinh" variant="outline" className="py-3.5">Tìm hiểu chương trình</Button>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {chips.map((c) => (
              <li key={c.text} className="flex items-center gap-2 text-sm font-medium">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-rose shadow-soft">
                  <Icon name={c.icon} className="h-4 w-4" />
                </span>
                {c.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[21rem] sm:max-w-sm lg:max-w-md">
          <Sakura className="absolute -top-10 -right-10 z-10 h-40 w-40 sm:h-48 sm:w-48" />
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-[999px] rounded-b-3xl border-2 border-rose/25" />
          <TeacherPortrait className="aspect-[4/5] w-full shadow-lift" priority />
          <PitchAccentCard className="animate-float absolute -bottom-8 -left-4 w-[15rem] sm:-left-14" />
        </div>
      </div>
    </section>
  );
}
