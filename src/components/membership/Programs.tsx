"use client";

import { useState } from "react";
import { programs } from "@/data/membership";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Programs() {
  const [active, setActive] = useState(programs[0].id);
  const program = programs.find((p) => p.id === active) ?? programs[0];

  return (
    <section id="chuong-trinh" className="section">
      <div className="container-x">
        <SectionHeading
          jp="プログラム"
          title="Ba chương trình – một mục tiêu: nói tiếng Nhật tự nhiên"
          description="Bắt đầu từ phát âm, luyện tai với tiếng Nhật thật, rồi đưa tất cả vào hội thoại."
        />

        <div role="tablist" aria-label="Chương trình học" className="mx-auto grid max-w-3xl grid-cols-3 gap-2 rounded-2xl bg-beige p-1.5">
          {programs.map((p, i) => (
            <button
              key={p.id}
              role="tab"
              id={`tab-${p.id}`}
              aria-selected={active === p.id}
              aria-controls={`panel-${p.id}`}
              onClick={() => setActive(p.id)}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center rounded-xl px-2 py-2 text-sm font-semibold transition sm:flex-row sm:gap-2 sm:text-base",
                active === p.id ? "bg-white text-rose shadow-soft" : "text-ink-soft hover:text-ink",
              )}
            >
              <span lang="ja" className="jp text-xs font-bold sm:text-sm">{p.jp}</span>
              <span>{i + 1}. {p.name}</span>
            </button>
          ))}
        </div>

        <div id={`panel-${program.id}`} role="tabpanel" aria-labelledby={`tab-${program.id}`} className="mt-10">
          <p className="mx-auto max-w-2xl text-center text-lg font-medium">{program.tagline}</p>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {program.parts.map((part, i) => (
              <li key={part.title} className="card relative overflow-hidden p-6">
                <span aria-hidden className="absolute -top-2 -right-1 text-7xl font-extrabold text-sakura/80">{i + 1}</span>
                <p className="relative text-xs font-bold tracking-widest text-rose uppercase">{part.label}</p>
                <h3 className="relative mt-2 text-lg font-bold">{part.title}</h3>
                <p className="relative mt-2 text-sm leading-6 text-ink-soft">{part.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-6 text-center text-xs text-ink-soft">Nội dung chương trình là bản đề xuất, có thể điều chỉnh khi phát hành.</p>
      </div>
    </section>
  );
}
