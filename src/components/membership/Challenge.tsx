import { challengeExample, challengeSteps } from "@/data/membership";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Challenge() {
  return (
    <section id="thu-thach" className="section relative overflow-hidden bg-rose text-white">
      <span aria-hidden className="jp pointer-events-none absolute -top-8 -right-6 text-[10rem] leading-none font-bold text-white/[0.07] select-none sm:text-[14rem]">挑戦</span>
      <div className="container-x relative">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 inline-block rounded-full bg-white/15 px-4 py-1 text-sm font-semibold">Dành cho học viên gói Plus</p>
          <h2 className="text-2xl leading-snug font-bold text-balance sm:text-3xl lg:text-[2.1rem]">Thử thách phát âm hằng tháng</h2>
          <p className="mt-4 text-white/85 sm:text-lg">Luyện đều đặn mỗi tháng, nghe được sự tiến bộ của chính mình qua từng bài ghi âm.</p>
        </Reveal>

        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <ol className="grid gap-4 sm:grid-cols-2">
            {challengeSteps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 90} className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
                <span className="text-xs font-bold tracking-widest text-sakura">BƯỚC {i + 1}</span>
                <h3 className="mt-1.5 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-white/85">{s.text}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={150} className="rounded-3xl bg-cream p-6 text-ink shadow-lift">
            <p className="text-xs font-bold tracking-widest text-rose uppercase">Ví dụ bài thử thách</p>
            <p className="mt-1 text-sm text-ink-soft">Cấp độ {challengeExample.level} · Chủ đề “{challengeExample.theme}”</p>
            <p lang="ja" className="jp mt-4 text-xl leading-9 font-medium">{challengeExample.jp}</p>
            <p className="mt-2 text-sm text-ink-soft">→ {challengeExample.vi}</p>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-sakura-50 p-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-rose text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1A7 7 0 0 0 19 12h-2Z" /></svg>
              </span>
              <div aria-hidden className="flex h-8 flex-1 items-center gap-[3px]">
                {[3, 6, 9, 5, 12, 8, 14, 6, 10, 4, 8, 12, 7, 5, 9, 3, 6, 10, 5, 3].map((h, i) => (
                  <span key={i} className="w-full rounded-full bg-rose/60" style={{ height: h * 2 }} />
                ))}
              </div>
            </div>
            <p className="mt-3 text-xs text-ink-soft">Ghi âm → gửi bài → nhận nhận xét riêng từ Fumie.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
