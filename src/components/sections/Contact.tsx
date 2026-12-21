import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/ui/ContactForm";
import { Icon, SocialIcon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Sakura } from "@/components/illustrations/Sakura";

export function ContactChannels() {
  const items = [
    { icon: "zalo" as const, label: "Zalo", value: siteConfig.contact.phone, href: siteConfig.social.zalo, color: "text-[#0068ff]" },
    { icon: "facebook" as const, label: "Facebook", value: "Nhắn tin Fanpage", href: siteConfig.social.facebook, color: "text-[#1877f2]" },
    { icon: "tiktok" as const, label: "TikTok", value: "Video học tiếng Nhật", href: siteConfig.social.tiktok, color: "text-ink" },
  ];
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it.label}>
          <a href={it.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-white/80 p-4 shadow-soft transition hover:-translate-y-0.5 hover:bg-white">
            <span className={`grid h-11 w-11 place-items-center rounded-full bg-cream ${it.color}`}>
              <SocialIcon name={it.icon} className={it.icon === "zalo" ? "h-11 w-11" : "h-5 w-5"} />
            </span>
            <span>
              <span className="block font-semibold">{it.label}</span>
              <span className="block text-sm text-ink-soft">{it.value}</span>
            </span>
            <Icon name="arrow" className="ml-auto h-4 w-4 text-rose" />
          </a>
        </li>
      ))}
      <li>
        <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-4 rounded-2xl bg-white/80 p-4 shadow-soft transition hover:-translate-y-0.5 hover:bg-white">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-cream text-rose"><Icon name="mail" /></span>
          <span className="min-w-0">
            <span className="block font-semibold">Email</span>
            <span className="block truncate text-sm text-ink-soft">{siteConfig.contact.email}</span>
          </span>
        </a>
      </li>
    </ul>
  );
}

export function Contact({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const H = headingLevel;
  return (
    <section id="dang-ky" className="section relative overflow-hidden bg-gradient-to-br from-sakura via-sakura-50 to-beige">
      <Sakura className="absolute -bottom-10 -left-10 h-56 w-56 opacity-70" />
      <div className="container-x relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal>
          <p className="jp mb-3 text-sm tracking-[0.3em] text-rose">お問い合わせ</p>
          <H className="text-2xl leading-snug font-bold text-balance sm:text-3xl lg:text-[2.1rem]">
            BẮT ĐẦU HÀNH TRÌNH HỌC TIẾNG NHẬT CỦA BẠN NGAY HÔM NAY!
          </H>
          <p className="mt-4 leading-8 text-ink-soft">
            Hãy chia sẻ mục tiêu học tiếng Nhật của bạn. Fumie sẽ giúp bạn xác định trình độ và lựa chọn lộ trình phù hợp.
          </p>
          <div className="mt-8"><ContactChannels /></div>
          <p className="mt-5 flex items-center gap-2 text-sm text-ink-soft"><Icon name="clock" className="h-4 w-4 text-rose" />{siteConfig.contact.workingHours}</p>
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
