import { faqs as defaultFaqs } from "@/data/faqs";
import type { FaqItem } from "@/types";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faq({
  faqs = defaultFaqs,
  description = "Chưa thấy câu hỏi của bạn? Nhắn tin trực tiếp cho Fumie qua Zalo hoặc Facebook nhé.",
}: {
  faqs?: FaqItem[];
  description?: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  return (
    <section id="faq" className="section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading align="left" jp="よくある質問" title="CÂU HỎI THƯỜNG GẶP" description={description} />
        </div>
        <Reveal className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.question} className="group card overflow-hidden open:shadow-lift" open={i === 0}>
              <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-semibold transition hover:text-rose sm:text-[1.05rem]">
                {f.question}
                <span className="faq-icon grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sakura-50 text-rose transition-transform duration-300">
                  <Icon name="plus" className="h-4 w-4" />
                </span>
              </summary>
              <p className="px-5 pb-5 leading-7 text-ink-soft">{f.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
