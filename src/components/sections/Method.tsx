import { teachingPrinciples } from "@/data/roadmap";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Method() {
  return (
    <section id="phuong-phap" className="section">
      <div className="container-x">
        <SectionHeading
          jp="教え方"
          title="KHÔNG CHỈ HỌC KIẾN THỨC – MÀ CÒN HỌC CÁCH SỬ DỤNG TIẾNG NHẬT"
          description="Bốn nguyên tắc xuyên suốt mọi lớp học của Fumie."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {teachingPrinciples.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="card group relative overflow-hidden p-6 transition hover:-translate-y-1 hover:shadow-lift">
              <span aria-hidden className="jp absolute -top-3 -right-2 text-7xl font-bold text-sakura/70 transition group-hover:text-sakura">
                {p.jp}
              </span>
              <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-rose text-white">
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              <h3 className="relative mt-5 text-lg font-bold">{p.title}</h3>
              <p className="relative mt-2 text-sm leading-6 text-ink-soft">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
