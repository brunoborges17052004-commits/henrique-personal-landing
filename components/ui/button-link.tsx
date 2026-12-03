import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "gold" | "outline" | "dark" | "light";

const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-500";

const variants: Record<Variant, string> = {
  gold: "bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 text-ink shadow-lg shadow-gold-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gold-500/35",
  outline: "border border-gold-500 text-ink hover:bg-gold-50 hover:-translate-y-0.5",
  dark: "bg-ink text-white hover:bg-ink/85 hover:-translate-y-0.5",
  light: "bg-white text-ink hover:bg-gold-50 hover:-translate-y-0.5",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export function ButtonLink({ href, children, variant = "gold", className = "" }: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
