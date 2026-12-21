import { siteConfig } from "@/config/site";

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};

export const absoluteUrl = (path = "/") => new URL(path, siteConfig.url).toString();
