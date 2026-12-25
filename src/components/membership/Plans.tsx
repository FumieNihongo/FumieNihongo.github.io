import { formatVnd, plans } from "@/data/membership";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Plans() {
  const anyPrice = plans.some((p) => p.price !== null);
  return (
    <section id="bang-gia" className="section bg-white">
      <div className="container-x">
        <SectionHeading
          jp="料金プラン"
          title="Chọn gói học phù hợp với bạn"
          description="Muốn tự học theo tốc độ của mình, chọn Cơ bản. Muốn được nghe và sửa phát âm riêng, chọn Plus."
        />
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal
              key={p.id}
              delay={i * 100}
              className={cn(
                "relative flex flex-col rounded-3xl border p-7 sm:p-8",
                p.featured ? "border-rose bg-gradient-to-b from-sakura-50 to-white shadow-lift lg:-my-3" : "border-beige-dark bg-cream",
              )}
            >
              {p.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-rose px-4 py-1 text-xs font-bold whitespace-nowrap text-white">⭐ {p.badge}</span>
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-ink-soft">{p.description}</p>
              <p className="mt-5 border-y border-beige-dark/70 py-5">
                {p.price !== null ? (
                  <>
                    <span className="text-3xl font-extrabold text-rose">{formatVnd(p.price)}</span>
                    <span className="text-ink-soft"> / {p.period}</span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl font-extrabold text-rose">Đang cập nhật</span>
                    <span className="block text-sm text-ink-soft">Thanh toán theo {p.period}</span>
                  </>
                )}
              </p>
              <ul className="mt-5 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f.text} className={cn("flex gap-3 text-sm leading-6", !f.included && "text-ink-soft/60 line-through decoration-ink-soft/30")}>
                    <span className={cn("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full", f.included ? "bg-rose text-white" : "bg-beige text-ink-soft/50")}>
                      <Icon name={f.included ? "check" : "close"} className="h-3 w-3" />
                    </span>
                    {f.text}
                  </li>
                ))}
              </ul>
              <a
                href={`#dang-ky`}
                data-plan={p.id}
                className={cn(
                  "plan-select mt-8 block rounded-full py-3.5 text-center font-semibold transition",
                  p.featured ? "bg-rose text-white hover:bg-rose-dark" : "border border-rose/40 bg-white text-rose hover:bg-sakura-50",
                )}
              >
                Chọn gói {p.name}
              </a>
            </Reveal>
          ))}
        </div>
        {!anyPrice && (
          <p className="mx-auto mt-8 flex max-w-xl items-start justify-center gap-2 text-center text-sm text-ink-soft">
            <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-rose" />
            Học phí các gói đang được cập nhật. Bạn vẫn có thể đăng ký trước, Fumie sẽ liên hệ báo học phí qua Zalo.
          </p>
        )}
      </div>
    </section>
  );
}
