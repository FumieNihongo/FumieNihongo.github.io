"use client";

import Image from "next/image";
import { useRef } from "react";
import { testimonials } from "@/data/testimonials";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 24), behavior: "smooth" });
  };

  return (
    <section id="cam-nhan" className="section overflow-hidden">
      <div className="container-x">
        <SectionHeading jp="受講生の声" title="CẢM NHẬN CỦA HỌC VIÊN" description="Những chia sẻ từ học viên sau quá trình học cùng Fumie." />

        <div className="relative">
          <div
            ref={track}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-6 sm:mx-0 sm:px-0"
            role="region"
            aria-roledescription="carousel"
            aria-label="Cảm nhận của học viên"
            tabIndex={0}
          >
            {testimonials.map((t) => (
              <figure
                key={t.id}
                data-card
                className="card relative flex w-[85%] shrink-0 snap-start flex-col p-6 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                {t.isSample && (
                  <span className="absolute top-4 right-4 rounded-full border border-dashed border-kin bg-[#fbf3e4] px-2.5 py-0.5 text-[11px] font-semibold text-[#8a6327]">
                    Nội dung mẫu – cần thay thế
                  </span>
                )}
                <Icon name="quote" className="h-9 w-9 text-sakura" />
                {t.screenshot && (
                  <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-xl border border-beige-dark">
                    <Image src={t.screenshot} alt={`Ảnh chụp phản hồi của ${t.name}`} fill className="object-cover" sizes="360px" />
                  </div>
                )}
                <blockquote className="mt-3 flex-1 leading-7 text-ink-soft">{t.content}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-beige-dark/70 pt-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-sakura font-bold text-rose">{t.name.charAt(0)}</span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-xs text-ink-soft">{t.course}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-2 flex justify-center gap-3">
            <button type="button" onClick={() => scroll(-1)} aria-label="Xem phản hồi trước" className="grid h-11 w-11 place-items-center rounded-full border border-rose/30 bg-white text-rose transition hover:bg-rose hover:text-white">
              <Icon name="chevronLeft" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Xem phản hồi tiếp theo" className="grid h-11 w-11 place-items-center rounded-full border border-rose/30 bg-white text-rose transition hover:bg-rose hover:text-white">
              <Icon name="chevronRight" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
