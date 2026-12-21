import Link from "next/link";
import type { Post } from "@/types";
import { postCategories } from "@/data/posts";
import { formatDate } from "@/lib/utils";
import { CoverArt } from "@/components/illustrations/CoverArt";
import { Icon } from "./Icon";

export function PostCard({ post }: { post: Post }) {
  const href = `/blog/${post.slug}/`;
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
      <Link href={href} tabIndex={-1} aria-hidden className="overflow-hidden">
        <CoverArt cover={post.cover} className="aspect-[16/9] transition duration-500 group-hover:scale-[1.04]" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="rounded-full bg-sakura-50 px-2.5 py-1 font-semibold text-rose">{postCategories[post.category].label}</span>
          <time dateTime={post.publishedAt} className="flex items-center gap-1 text-ink-soft">
            <Icon name="calendar" className="h-3.5 w-3.5" />
            {formatDate(post.publishedAt)}
          </time>
        </div>
        <h3 className="mt-3 leading-snug font-bold">
          <Link href={href} className="hover:text-rose">{post.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-soft">{post.excerpt}</p>
        <Link href={href} className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-rose hover:gap-2.5">
          ĐỌC THÊM <Icon name="arrow" className="h-4 w-4 transition-all" />
          <span className="sr-only">: {post.title}</span>
        </Link>
      </div>
    </article>
  );
}
