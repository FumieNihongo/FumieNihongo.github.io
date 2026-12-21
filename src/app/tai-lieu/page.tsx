import Link from "next/link";
import { resources } from "@/data/resources";
import { postCategories, sortedPosts } from "@/data/posts";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = pageMetadata({
  title: "Tài liệu học tiếng Nhật N5, N4",
  description: "Thư viện tài liệu học tiếng Nhật: bảng chữ cái, tổng hợp ngữ pháp N5–N4, Kanji theo chủ đề, mẫu giới thiệu bản thân và mẫu câu công sở.",
  path: "/tai-lieu/",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        jp="学習資料"
        title="Tài liệu học tập"
        description="Tài liệu được Fumie biên soạn để bạn ôn luyện song song với khóa học."
        crumbs={[{ label: "Tài liệu học tập" }]}
      />
      <section className="section">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 90} className="card flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-sakura-50 text-rose"><Icon name="file" /></span>
                  <span className="rounded-full bg-beige px-3 py-1 text-xs font-semibold">{r.level}</span>
                </div>
                <h2 className="mt-4 font-bold">{r.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-ink-soft">{r.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-beige-dark/60 pt-4 text-sm">
                  <span className="text-ink-soft">{r.type}</span>
                  {r.href ? (
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-rose">
                      <Icon name="download" className="h-4 w-4" />Tải về
                    </a>
                  ) : (
                    <span className="rounded-full bg-[#fbf3e4] px-3 py-1 text-xs font-semibold text-[#8a6327]">Sắp ra mắt</span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading jp="日本語コラム" title="Bài viết theo chủ đề" description="Đọc thêm các bài chia sẻ kiến thức trên Blog." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(postCategories).map(([key, c]) => {
              const count = sortedPosts.filter((p) => p.category === key).length;
              return (
                <Link key={key} href={`/blog/?chu-de=${key}`} className="group flex items-center gap-4 rounded-2xl border border-beige-dark bg-cream p-5 transition hover:border-rose hover:bg-sakura-50">
                  <span className="jp grid h-14 w-14 place-items-center rounded-xl bg-white text-xl font-bold text-rose shadow-soft">{c.jp}</span>
                  <span className="flex-1">
                    <span className="block font-bold group-hover:text-rose">{c.label}</span>
                    <span className="text-sm text-ink-soft">{count} bài viết</span>
                  </span>
                  <Icon name="arrow" className="h-4 w-4 text-rose" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
