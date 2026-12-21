import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

type Variant = "primary" | "outline" | "ghost" | "soft";

const styles: Record<Variant, string> = {
  primary: "bg-rose text-white shadow-[0_8px_20px_-8px_rgb(184_92_112/0.7)] hover:bg-rose-dark hover:-translate-y-0.5",
  outline: "border border-rose/40 text-rose bg-white/70 hover:bg-sakura-50 hover:border-rose",
  soft: "bg-sakura text-rose-dark hover:bg-[#efcdd5]",
  ghost: "text-rose hover:text-rose-dark px-0!",
};

export function Button({
  href,
  children,
  variant = "primary",
  arrow,
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  external?: boolean;
}) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200",
    styles[variant],
    className,
  );
  const inner = (
    <>
      {children}
      {arrow && <Icon name="arrow" className="h-4 w-4" />}
    </>
  );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
