import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { PostBlock } from "@/types";
import { getPost, postCategories, posts, sortedPosts } from "@/data/posts";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, formatDate } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { PostCard } from "@/components/ui/PostCard";
import { Button } from "@/components/ui/Button";
import { CoverArt } from "@/components/illustrations/CoverArt";
import { TeacherPortrait } from "@/components/illustrations/TeacherPortrait";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}/` });
}

function Block({ b }: { b: PostBlock }) {
  switch (b.type) {
    case "p":
      return <p>{b.text}</p>;
    case "h2":
      return <h2>{b.text}</h2>;
    case "list":
      return (
        <ul className="my-5 space-y-2">
          {b.items.map((i) => <li key={i} className="flex gap-3 text-ink-soft"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />{i}</li>)}
        </ul>
      );
    case "table":
      return (
        <div className="my-6 overflow-x-auto rounded-2xl border border-beige-dark">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="bg-sakura-50">
              <tr>{b.head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r.join()} className="border-t border-beige-dark/70">
                  {r.map((c, i) => <td key={i} className={i ? "jp px-4 py-3" : "px-4 py-3 font-medium"}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "example":
      return (
        <div className="my-4 rounded-2xl border-l-4 border-rose bg-white p-4 shadow-soft">
          <p lang="ja" className="jp text-lg font-medium">{b.jp}</p>
          {b.reading && <p lang="ja" className="jp mt-1 text-sm text-ink-soft">{b.reading}</p>}
          <p className="mt-2 text-sm text-ink-soft">→ {b.vi}</p>
        </div>
      );
    case "note":
      return (
        <div className="my-6 flex gap-3 rounded-2xl bg-beige p-4 text-sm leading-7">
          <Icon name="info" className="mt-1 h-5 w-5 shrink-0 text-rose" />
          <p className="m-0!">{b.text}</p>
        </div>
      );
  }
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const cat = postCategories[post.category];
  const related = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    inLanguage: "vi",
    url: absoluteUrl(`/blog/${post.slug}/`),
    author: { "@type": "Person", name: "Fumie" },
    publisher: { "@type": "Organization", name: siteConfig.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="pt-28 sm:pt-32">
        <header className="container-x max-w-3xl!">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-ink-soft">
            <Link href="/" className="hover:text-rose">Trang chủ</Link> <span className="text-rose/50">/</span>{" "}
            <Link href="/blog/" className="hover:text-rose">Blog</Link> <span className="text-rose/50">/</span>{" "}
            <Link href={`/blog/?chu-de=${post.category}`} className="hover:text-rose">{cat.label}</Link>
          </nav>
          <h1 className="text-3xl leading-tight font-bold text-balance sm:text-4xl">{post.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
            <span className="flex items-center gap-1.5"><Icon name="user" className="h-4 w-4 text-rose" />Fumie</span>
            <time dateTime={post.publishedAt} className="flex items-center gap-1.5"><Icon name="calendar" className="h-4 w-4 text-rose" />{formatDate(post.publishedAt)}</time>
            <span className="flex items-center gap-1.5"><Icon name="clock" className="h-4 w-4 text-rose" />{post.readingMinutes} phút đọc</span>
          </div>
        </header>
        <div className="container-x mt-8 max-w-4xl!">
          <CoverArt cover={post.cover} className="aspect-[16/7] rounded-3xl" priority />
        </div>
        <div className="container-x prose-post max-w-3xl! py-10">
          <p className="text-lg leading-8 font-medium text-ink">{post.excerpt}</p>
          {post.body.map((b, i) => <Block key={i} b={b} />)}

          <aside className="mt-12 flex flex-col items-center gap-5 rounded-3xl bg-sakura-50 p-6 sm:flex-row">
            <TeacherPortrait className="h-24 w-24 shrink-0" sizes="96px" />
            <div className="text-center sm:text-left">
              <p className="font-bold">Muốn luyện tập cùng giáo viên?</p>
              <p className="mt-1 text-sm text-ink-soft">Fumie sẽ giúp bạn vận dụng kiến thức vào tình huống thực tế và sửa lỗi trực tiếp.</p>
            </div>
            <Button href="/lien-he/#dang-ky" className="shrink-0">Đăng ký tư vấn</Button>
          </aside>
        </div>
      </article>
      <section className="section bg-white">
        <div className="container-x">
          <h2 className="mb-8 text-2xl font-bold">Bài viết liên quan</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
