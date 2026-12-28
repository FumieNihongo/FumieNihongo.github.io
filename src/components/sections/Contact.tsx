import { ContactForm } from "@/components/ui/ContactForm";
import { ZaloCard } from "@/components/ui/ZaloCard";
import { Reveal } from "@/components/ui/Reveal";
import { Sakura } from "@/components/illustrations/Sakura";

export function Contact({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <section id="dang-ky" className="section relative overflow-hidden bg-gradient-to-br from-sakura via-sakura-50 to-beige">
      <Sakura className="absolute -bottom-10 -left-10 h-56 w-56 opacity-70" />
      <div className="container-x relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal>
          <p className="jp mb-3 text-sm tracking-[0.3em] text-rose">お問い合わせ</p>
          <H className="text-2xl leading-snug font-bold text-balance sm:text-3xl lg:text-[2.1rem]">
            BẮT ĐẦU HÀNH TRÌNH HỌC TIẾNG NHẬT CỦA BẠN NGAY HÔM NAY!
          </H>
          <p className="mt-4 leading-8 text-ink-soft">
            Hãy chia sẻ mục tiêu học tiếng Nhật của bạn. Fumie sẽ giúp bạn xác định trình độ và lựa chọn lộ trình phù hợp.
          </p>
          <ZaloCard className="mt-8" />
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
