import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { BgVideo } from "@/components/ui/BgVideo";
import { FallingPetals, Sakura } from "@/components/illustrations/Sakura";
import { TeacherPortrait } from "@/components/illustrations/TeacherPortrait";
import { PitchAccentCard } from "@/components/illustrations/PitchAccent";
import { cn } from "@/lib/utils";

const chips = [
  { icon: "video", text: "Học qua video, mọi lúc" },
  { icon: "pen", text: "Thử thách phát âm mỗi tháng" },
  { icon: "chat", text: "Nhận xét phát âm riêng" },
] as const;

function HeroText({ onVideo }: { onVideo: boolean }) {
  return (
    <div className={onVideo ? "max-w-2xl" : undefined}>
      <p
        className={cn(
          "mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium backdrop-blur",
          onVideo ? "bg-white/15 text-white ring-1 ring-white/30" : "border border-rose/20 bg-white/70 text-rose",
        )}
      >
        <Icon name="sparkle" className="h-4 w-4" />
        Khóa học tiếng Nhật online qua video
      </p>
      <h1 className={cn("text-[2.2rem] leading-[1.12] font-extrabold tracking-tight sm:text-5xl lg:text-[3.4rem]", onVideo ? "text-white" : "text-ink")}>
        Nói tiếng Nhật
        <br />
        <span className={onVideo ? "text-sakura" : "text-rose"}>tự nhiên hơn</span> mỗi ngày
      </h1>
      <p lang="ja" className={cn("jp mt-4 text-lg", onVideo ? "text-white/80" : "text-rose/80")}>自然な日本語を、一緒に。</p>
      <p className={cn("mt-5 max-w-xl text-lg leading-8 text-pretty", onVideo ? "text-white/90" : "text-ink-soft")}>
        Luyện phát âm, nhịp điệu, trọng âm và ngữ điệu qua video bài giảng. Gửi bài ghi âm và nhận nhận xét riêng từ Fumie để sửa đúng chỗ bạn đang sai.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="#bang-gia" arrow className={cn("py-3.5", onVideo && "bg-white! text-rose! hover:bg-cream!")}>Xem các gói học</Button>
        <Button href="#chuong-trinh" variant="outline" className={cn("py-3.5", onVideo && "border-white/60! bg-transparent! text-white! hover:bg-white/10!")}>
          Tìm hiểu chương trình
        </Button>
      </div>
      <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
        {chips.map((c) => (
          <li key={c.text} className={cn("flex items-center gap-2 text-sm font-medium", onVideo && "text-white")}>
            <span className={cn("grid h-8 w-8 place-items-center rounded-full shadow-soft", onVideo ? "bg-white/20 text-white" : "bg-white text-rose")}>
              <Icon name={c.icon} className="h-4 w-4" />
            </span>
            {c.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MemberHero() {
  const video = siteConfig.heroVideo;

  if (video.src) {
    return (
      <section className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-rose pt-28 pb-20 sm:min-h-[88vh] lg:pt-32">
        <BgVideo src={video.src} poster={video.poster} className="absolute inset-0 -z-20 h-full w-full object-cover" />
        {/* Lớp phủ giúp chữ dễ đọc trên video */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#5a2433]/85 via-[#7a3446]/55 to-[#7a3446]/10" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-cream to-transparent" />
        <div className="container-x relative">
          <HeroText onVideo />
          <PitchAccentCard className="animate-float absolute right-8 -bottom-6 hidden w-[15rem] lg:block" />
        </div>
        {video.isSample && (
          <span className="absolute bottom-8 left-4 rounded-full bg-black/30 px-3 py-1 text-[11px] text-white/90 backdrop-blur sm:top-24 sm:right-6 sm:bottom-auto sm:left-auto">
            Video mẫu – thay bằng video thật
          </span>
        )}
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cream via-sakura-50 to-[#f9e8ec] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <FallingPetals count={7} />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <HeroText onVideo={false} />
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
