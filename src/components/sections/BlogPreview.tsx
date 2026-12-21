import { postCategories, sortedPosts } from "@/data/posts";
import { Button } from "@/components/ui/Button";
import { PostCard } from "@/components/ui/PostCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BlogPreview() {
  return (
    <section id="blog" className="section bg-white">
      <div className="container-x">
        <SectionHeading
          jp="日本語コラム"
          title="GÓC HỌC TIẾNG NHẬT CÙNG FUMIE"
          description="Kiến thức, mẹo học và câu chuyện văn hóa giúp bạn tiến bộ mỗi ngày."
        />
        <ul className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {Object.entries(postCategories).map(([k, c]) => (
            <li key={k} className="shrink-0 rounded-full border border-beige-dark bg-cream px-4 py-1.5 text-sm">
              <span className="jp mr-1.5 text-rose">{c.jp}</span>{c.label}
            </li>
          ))}
        </ul>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sortedPosts.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/blog/" variant="outline" arrow>Xem tất cả bài viết</Button>
          <Button href="/tai-lieu/" variant="soft">Thư viện tài liệu</Button>
        </div>
      </div>
    </section>
  );
}
