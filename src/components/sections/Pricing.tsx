import { siteConfig } from "@/config/site";
import { learningFormats, pricingNote, pricingPlans } from "@/data/pricing";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const formatIcon: Record<string, IconName> = { one: "user", group: "users", zoom: "video" };

export function Pricing() {
  return (
    <section id="hoc-phi" className="section bg-white">
      <div className="container-x">
        <SectionHeading
          jp="受講形式・料金"
          title="HỌC LINH HOẠT – CHỌN HÌNH THỨC PHÙ HỢP"
          description="Chọn hình thức học theo nhu cầu, quỹ thời gian và mục tiêu của bạn."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          {learningFormats.map((f, i) => (
            <Reveal key={f.title} delay={i * 90} className="flex items-start gap-4 rounded-2xl bg-sakura-50 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-rose shadow-soft">
                <Icon name={formatIcon[f.icon]} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-bold">{f.title}</h3>
                <p className="mt-1 text-sm leading-6 text-ink-soft">{f.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {siteConfig.show.pricing && (
          <>
        <h3 className="mt-14 mb-6 text-center text-lg font-bold">Mức học phí tham khảo</h3>
        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {pricingPlans.map((p, i) => (
            <Reveal
              key={p.id}
              delay={i * 100}
              className={cn(
                "relative flex flex-col rounded-3xl border p-7",
                p.featured ? "border-rose bg-gradient-to-b from-sakura-50 to-white shadow-lift" : "border-beige-dark bg-cream",
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-rose px-3 py-1 text-[11px] font-bold tracking-wider text-white">
                  KÈM 1-1
                </span>
              )}
              <h4 className="font-bold">{p.name}</h4>
              <p className="mt-4">
                <span className="text-2xl font-extrabold text-rose">{p.price}</span>
                {p.unit && <span className="text-sm text-ink-soft"> {p.unit}</span>}
              </p>
              <p className="mt-4 text-sm leading-6 text-ink-soft">{p.description}</p>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-2 text-center text-sm text-ink-soft">
          <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
          <span><strong>Lưu ý:</strong> {pricingNote}</span>
        </p>
          </>
        )}
        {!siteConfig.show.pricing && (
          <p className="mx-auto mt-10 max-w-xl text-center text-ink-soft">
            Học phí phụ thuộc vào chương trình, thời lượng và hình thức học. Hãy để lại thông tin, Fumie sẽ tư vấn học phí phù hợp với bạn.
          </p>
        )}
        <div className="mt-8 text-center">
          <Button href="/lien-he/?muc-dich=hoc-phi#dang-ky" arrow className="py-3.5">NHẬN TƯ VẤN HỌC PHÍ</Button>
        </div>
      </div>
    </section>
  );
}
