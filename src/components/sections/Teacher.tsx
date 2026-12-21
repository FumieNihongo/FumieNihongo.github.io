import { siteConfig } from "@/config/site";
import { teacher } from "@/data/teacher";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TeacherPortrait } from "@/components/illustrations/TeacherPortrait";

export function Teacher({ full = false }: { full?: boolean }) {
  const items = full ? teacher.credentials : teacher.credentials.slice(0, 6);
  return (
    <section id="giao-vien" className="section relative overflow-hidden bg-sakura-50">
      <span aria-hidden className="jp pointer-events-none absolute top-10 -right-6 text-[9rem] leading-none font-bold text-rose/[0.05] select-none sm:text-[13rem]">先生</span>
      <div className="container-x relative">
        {!full && <SectionHeading jp="講師紹介" title="GẶP GỠ GIÁO VIÊN FUMIE" />}
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="mx-auto w-full max-w-sm lg:sticky lg:top-28">
            <TeacherPortrait className="aspect-[4/5] w-full shadow-lift" />
            <div className="mt-6 text-center">
              <p className="text-2xl font-bold">Fumie <span className="jp text-base font-medium text-rose">ふみえ先生</span></p>
              <p className="text-ink-soft">{teacher.role}</p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <blockquote className="relative rounded-2xl border-l-4 border-rose bg-white p-6 shadow-soft">
                <Icon name="quote" className="absolute top-4 right-4 h-8 w-8 text-sakura" />
                <p className="pr-8 text-lg leading-8 font-medium italic">“{siteConfig.message}”</p>
              </blockquote>
              <div className="mt-6 space-y-4 leading-8 text-ink-soft">
                {teacher.intro.map((p) => <p key={p}>{p}</p>)}
              </div>
            </Reveal>

            <ol className="relative mt-10 space-y-4 border-l-2 border-dashed border-rose/30 pl-7">
              {items.map((c, i) => (
                <Reveal as="li" key={c.title} delay={i * 70} className="relative">
                  <span className="absolute top-3 -left-[2.35rem] grid h-8 w-8 place-items-center rounded-full bg-rose text-white ring-4 ring-sakura-50">
                    <Icon name={c.icon} className="h-4 w-4" />
                  </span>
                  <div className="rounded-xl bg-white p-4 shadow-soft">
                    <h3 className="font-bold">{c.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-ink-soft">{c.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            {full && (
              <Reveal className="mt-10">
                <h3 className="font-bold">Lĩnh vực biên phiên dịch</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {teacher.fields.map((f) => (
                    <li key={f} className="rounded-full border border-rose/25 bg-white px-4 py-1.5 text-sm text-rose">{f}</li>
                  ))}
                </ul>
              </Reveal>
            )}

            {!full && (
              <Reveal className="mt-8">
                <Button href="/giao-vien/" variant="outline" arrow>Xem hồ sơ đầy đủ</Button>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
