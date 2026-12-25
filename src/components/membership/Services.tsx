import { services } from "@/data/membership";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Services() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <SectionHeading jp="会員特典" title="Bạn nhận được gì khi đăng ký?" description="Một gói học, đủ để luyện nghe – nói – phát âm đều đặn mỗi ngày." />
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} className="relative rounded-3xl bg-sakura-50 p-7">
              <span className="absolute top-6 right-6 text-5xl font-extrabold text-rose/15">{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-rose text-white"><Icon name={s.icon} className="h-6 w-6" /></span>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 leading-7 text-ink-soft">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
