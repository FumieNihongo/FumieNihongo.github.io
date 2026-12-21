import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  jp,
  title,
  description,
  align = "center",
  as: Tag = "h2",
}: {
  jp?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className={cn("mb-10 sm:mb-14", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl")}>
      {jp && (
        <p className={cn("jp mb-3 flex items-center gap-3 text-sm tracking-[0.3em] text-rose", align === "center" && "justify-center")}>
          <span className="h-px w-8 bg-rose/40" />
          {jp}
          <span className="h-px w-8 bg-rose/40" />
        </p>
      )}
      <Tag className="text-2xl leading-snug font-bold tracking-tight text-balance text-ink sm:text-3xl lg:text-[2.1rem]">{title}</Tag>
      {description && <p className="mt-4 leading-7 text-pretty text-ink-soft sm:text-lg">{description}</p>}
    </Reveal>
  );
}
