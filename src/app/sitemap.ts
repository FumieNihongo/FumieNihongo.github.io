import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";
import { posts } from "@/data/posts";
import { absoluteUrl } from "@/lib/utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/lop-hoc-truc-tiep/", "/khoa-hoc/", "/lo-trinh-hoc/", "/giao-vien/", "/tai-lieu/", "/blog/", "/lien-he/"];
  return [
    ...pages.map((p) => ({ url: absoluteUrl(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...courses.map((c) => ({ url: absoluteUrl(`/khoa-hoc/${c.slug}/`), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}/`), lastModified: p.publishedAt, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
