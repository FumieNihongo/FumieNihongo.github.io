import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageSeo = { title: string; description: string; path: string; image?: string };

/** Tạo metadata + Open Graph thống nhất cho từng trang */
export function pageMetadata({ title, description, path, image }: PageSeo): Metadata {
  const img = image || siteConfig.ogImage;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
      images: [{ url: img, width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}
