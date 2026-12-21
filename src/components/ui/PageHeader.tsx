import Link from "next/link";
import { Sakura } from "@/components/illustrations/Sakura";

/** Tiêu đề đầu trang con + breadcrumb */
export function PageHeader({
  jp,
  title,
  description,
  crumbs,
}: {
  jp: string;
  title: string;
  description?: string;
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-beige-dark/50 bg-gradient-to-b from-sakura-50 to-cream pt-28 pb-14 sm:pt-36 sm:pb-20">
      <Sakura className="absolute -top-6 -right-10 h-48 w-48 opacity-60 sm:h-64 sm:w-64" />
      <span aria-hidden className="jp pointer-events-none absolute bottom-0 left-4 text-[7rem] leading-none font-bold text-rose/[0.06] select-none sm:text-[10rem]">
        {jp}
      </span>
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-ink-soft">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/" className="hover:text-rose">Trang chủ</Link></li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden className="text-rose/50">/</span>
                {c.href ? <Link href={c.href} className="hover:text-rose">{c.label}</Link> : <span className="text-ink" aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <p className="jp mb-3 text-sm tracking-[0.3em] text-rose">{jp}</p>
        <h1 className="max-w-3xl text-3xl leading-tight font-bold text-balance sm:text-4xl lg:text-5xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-8 text-pretty text-ink-soft">{description}</p>}
      </div>
    </section>
  );
}
