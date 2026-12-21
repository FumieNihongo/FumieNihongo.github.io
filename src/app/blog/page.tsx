import { sortedPosts } from "@/data/posts";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { BlogList } from "@/components/ui/BlogList";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = pageMetadata({
  title: "Blog – Góc học tiếng Nhật cùng Fumie",
  description: "Từ vựng theo chủ đề, ngữ pháp N5–N4, hội thoại thực tế, kinh nghiệm thi JLPT, tiếng Nhật công việc và văn hóa Nhật Bản.",
  path: "/blog/",
});

export default function BlogPage() {
  return (
    <>
      <PageHeader
        jp="日本語コラム"
        title="Góc học tiếng Nhật cùng Fumie"
        description="Kiến thức, mẹo học và câu chuyện văn hóa giúp bạn tiến bộ mỗi ngày."
        crumbs={[{ label: "Blog" }]}
      />
      <section className="section">
        <div className="container-x">
          <BlogList posts={sortedPosts} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
