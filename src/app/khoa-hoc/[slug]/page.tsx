import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, getCourse } from "@/data/courses";
import { getPlan, pricingNote } from "@/data/pricing";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { ZaloLink } from "@/components/ui/ZaloLink";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CourseCard } from "@/components/ui/CourseCard";
import { CoverArt } from "@/components/illustrations/CoverArt";
import { Method } from "@/components/sections/Method";
import { CtaBand } from "@/components/sections/CtaBand";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCourse((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: c.title, description: `${c.tagline} ${c.highlights.join(". ")}.`, path: `/khoa-hoc/${c.slug}/` });
}

export default async function CourseDetailPage({ params }: Props) {
  const course = getCourse((await params).slug);
  if (!course) notFound();
  const plan = getPlan(course.pricingId);
  const others = courses.filter((c) => c.slug !== course.slug).slice(0, 3);
  const consult = `/lien-he/?khoa-hoc=${course.slug}#dang-ky`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.tagline,
    url: absoluteUrl(`/khoa-hoc/${course.slug}/`),
    inLanguage: "vi",
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", instructor: { "@type": "Person", name: "Fumie" } },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader jp={course.jpTitle} title={course.title} description={course.tagline} crumbs={[{ label: "Khóa học", href: "/khoa-hoc/" }, { label: course.title }]} />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="space-y-12">
            <Reveal>
              <CoverArt cover={course.cover} className="aspect-[16/7] rounded-3xl" priority />
            </Reveal>

            <Reveal>
              <h2 className="text-2xl font-bold">Khóa học dành cho ai?</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {course.audience.map((a) => (
                  <li key={a} className="flex items-start gap-3 rounded-2xl bg-sakura-50 p-4">
                    <Icon name="user" className="mt-0.5 h-5 w-5 shrink-0 text-rose" />{a}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="text-2xl font-bold">Nội dung chính</h2>
              <ul className="mt-5 space-y-3">
                {course.highlights.map((h) => (
                  <li key={h} className="flex gap-3"><Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-rose" />{h}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="text-2xl font-bold">Chương trình học</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {course.modules.map((m, i) => (
                  <div key={m.title} className="card p-5">
                    <p className="text-xs font-bold tracking-widest text-rose">PHẦN {i + 1}</p>
                    <h3 className="mt-1 font-bold">{m.title}</h3>
                    <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
                      {m.items.map((it) => <li key={it} className="flex gap-2"><span className="text-rose">・</span>{it}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-ink-soft">Nội dung cụ thể sẽ được điều chỉnh theo trình độ đầu vào và mục tiêu của từng học viên.</p>
            </Reveal>

            <Reveal className="rounded-3xl bg-seigaiha p-1.5">
              <div className="rounded-[1.4rem] bg-cream/95 p-6 sm:p-8">
                <h2 className="text-2xl font-bold">Mục tiêu đầu ra</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {course.outcomes.map((o) => (
                    <li key={o} className="flex gap-3"><Icon name="target" className="mt-0.5 h-5 w-5 shrink-0 text-matcha" />{o}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6">
              <p className="jp text-sm text-rose">{course.jpTitle}</p>
              <p className="mt-1 text-lg font-bold">{course.title}</p>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-ink-soft">Hình thức</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-2">
                    {course.formats.map((f) => <span key={f} className="rounded-full bg-sakura-50 px-3 py-1 text-rose">{f}</span>)}
                  </dd>
                </div>
                {siteConfig.show.pricing && (
                <div>
                  <dt className="font-semibold text-ink-soft">Học phí tham khảo</dt>
                  <dd className="mt-1">
                    <span className="text-xl font-extrabold text-rose">{plan?.price}</span>
                    {plan?.unit && <span className="text-ink-soft"> {plan.unit}</span>}
                    <span className="mt-1 block text-xs text-ink-soft">{plan?.name}. {pricingNote}</span>
                  </dd>
                </div>
                )}
                <div>
                  <dt className="font-semibold text-ink-soft">Kiểm tra đầu vào</dt>
                  <dd className="mt-1">Có – để xây dựng lộ trình phù hợp</dd>
                </div>
              </dl>
              <div className="mt-6 grid gap-3">
                <Button href={consult}>ĐĂNG KÝ TƯ VẤN</Button>
                <ZaloLink className="inline-flex items-center justify-center gap-2 rounded-full border border-rose/40 bg-white/70 px-6 py-3 text-sm font-semibold tracking-wide text-rose transition-all duration-200 hover:border-rose hover:bg-sakura-50">Nhắn Zalo cho Fumie</ZaloLink>
              </div>
            </div>
            <Link href="/lo-trinh-hoc/" className="mt-4 flex items-center justify-between rounded-2xl bg-beige p-4 text-sm font-semibold hover:text-rose">
              Xem toàn bộ lộ trình học <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </section>

      <Method />

      <section className="section bg-white">
        <div className="container-x">
          <h2 className="mb-8 text-2xl font-bold">Khóa học khác</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => <CourseCard key={c.slug} course={c} />)}
          </div>
        </div>
      </section>
      <CtaBand title={`Sẵn sàng bắt đầu khóa ${course.title}?`} />
    </>
  );
}
