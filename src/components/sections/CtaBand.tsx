import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand({ title = "Chưa biết nên bắt đầu từ đâu?", text = "Để lại thông tin, Fumie sẽ kiểm tra trình độ và gợi ý lộ trình phù hợp với mục tiêu của bạn." }: { title?: string; text?: string }) {
  return (
    <section className="py-14 sm:py-16">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-3xl bg-rose px-6 py-10 text-center text-white sm:px-12 sm:py-14">
          <span aria-hidden className="jp pointer-events-none absolute -top-6 -left-4 text-[8rem] leading-none font-bold text-white/10">始</span>
          <span aria-hidden className="jp pointer-events-none absolute -right-4 -bottom-10 text-[8rem] leading-none font-bold text-white/10">道</span>
          <h2 className="relative text-2xl font-bold text-balance sm:text-3xl">{title}</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-white/85">{text}</p>
          <div className="relative mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/lien-he/#dang-ky" variant="soft" className="bg-white! text-rose! hover:bg-cream!">ĐĂNG KÝ TƯ VẤN</Button>
            <Button href="/khoa-hoc/#khoa-hoc" className="border border-white/50 bg-transparent! shadow-none hover:bg-white/10!">Xem các khóa học</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
