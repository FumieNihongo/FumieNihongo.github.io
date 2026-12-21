"use client";

import { useEffect, useState } from "react";
import type { Post, PostCategory } from "@/types";
import { postCategories } from "@/data/posts";
import { cn } from "@/lib/utils";
import { PostCard } from "./PostCard";

export function BlogList({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState<PostCategory | "all">("all");

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("chu-de");
    if (c && c in postCategories) setCat(c as PostCategory);
  }, []);

  const choose = (c: PostCategory | "all") => {
    setCat(c);
    const url = new URL(window.location.href);
    if (c === "all") url.searchParams.delete("chu-de");
    else url.searchParams.set("chu-de", c);
    window.history.replaceState(null, "", url);
  };

  const list = cat === "all" ? posts : posts.filter((p) => p.category === cat);
  const tabs: [PostCategory | "all", string][] = [["all", "Tất cả"], ...Object.entries(postCategories).map(([k, v]) => [k as PostCategory, v.label] as [PostCategory, string])];

  return (
    <>
      <div role="tablist" aria-label="Chủ đề bài viết" className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map(([k, label]) => (
          <button
            key={k}
            role="tab"
            aria-selected={cat === k}
            onClick={() => choose(k)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition",
              cat === k ? "border-rose bg-rose text-white" : "border-beige-dark bg-white hover:border-rose hover:text-rose",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {list.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      ) : (
        <p className="rounded-2xl bg-beige p-8 text-center text-ink-soft">Chủ đề này đang được cập nhật bài viết mới.</p>
      )}
    </>
  );
}
