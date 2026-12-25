import { siteConfig } from "@/config/site";
import { story } from "@/data/membership";
import { teacher } from "@/data/teacher";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { TeacherPortrait } from "@/components/illustrations/TeacherPortrait";

export function Greeting() {
  return (
    <section id="gioi-thieu" className="section">
      <div className="container-x grid items-start gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <Reveal className="mx-auto w-full max-w-xs lg:sticky lg:top-28">
          {siteConfig.introVideoId ? (
            <div className="aspect-[9/16] overflow-hidden rounded-3xl shadow-lift sm:aspect-video lg:aspect-[4/5]">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${siteConfig.introVideoId}`}
                title="Video giới thiệu của Fumie"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ) : (
            <TeacherPortrait className="aspect-[4/5] w-full shadow-lift" />
          )}
          <ul className="mt-6 grid grid-cols-3 gap-2 text-center">
            {teacher.highlights.map((h) => (
              <li key={h.label} className="rounded-xl bg-sakura-50 p-2.5">
                <p className="jp font-bold text-rose">{h.value}</p>
                <p className="mt-0.5 text-[11px] leading-4 text-ink-soft">{h.note}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <p className="jp mb-3 text-sm tracking-[0.3em] text-rose">はじめまして</p>
          <h2 className="text-2xl leading-snug font-bold sm:text-3xl lg:text-[2.1rem]">Xin chào, mình là Fumie!</h2>
          <div className="mt-6 space-y-4 text-lg leading-8 text-ink-soft">
            <p>
              Mình tốt nghiệp ngành Ngôn ngữ Nhật – Đại học Hà Nội, có chứng chỉ JLPT N1, từng học tập tại Đại học Utsunomiya và có 8 năm làm việc trong doanh nghiệp Nhật Bản.
            </p>
            <p>
              Nhiều bạn học ngữ pháp rất tốt nhưng khi nói vẫn chưa tự nhiên: thiếu trường âm, nuốt mất âm ngắt, hay đọc tiếng Nhật theo thanh điệu tiếng Việt. Khóa học video này giúp bạn luyện đúng những điều đó, đều đặn mỗi ngày — và có mình nghe, sửa cho bạn.
            </p>
            {story.map((p) => <p key={p}>{p}</p>)}
          </div>

          {story.length === 0 && (
            <div className="mt-6 rounded-2xl border-2 border-dashed border-kin/60 bg-[#fbf3e4] p-5 text-sm leading-7 text-[#7a5a26]">
              <p className="flex items-center gap-2 font-semibold"><Icon name="info" className="h-4 w-4" />Câu chuyện của Fumie – cần bổ sung</p>
              <p className="mt-1">
                Vị trí dành cho câu chuyện cá nhân: vì sao Fumie yêu tiếng Nhật, kỷ niệm khi học tập tại Nhật, điều Fumie mong muốn cho học viên… Thêm nội dung vào mục <code className="rounded bg-white px-1">story</code> trong <code className="rounded bg-white px-1">src/data/membership.ts</code>.
              </p>
            </div>
          )}

          <blockquote className="mt-8 border-l-4 border-rose pl-5 text-lg font-medium italic">“{siteConfig.message}”</blockquote>
          <p lang="ja" className="jp mt-6 text-xl font-bold text-rose">いっしょに、がんばりましょう！</p>
          <p className="text-sm text-ink-soft">Cùng nhau cố gắng nhé!</p>
          <div className="mt-8">
            <Button href="/giao-vien/" variant="outline" arrow>Hồ sơ đầy đủ của Fumie</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
