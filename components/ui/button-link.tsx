import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "outline-on-medal" | "medal" | "ghost-light";

const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[3px] px-6 py-3.5 text-base font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-medal";

const variants: Record<Variant, string> = {
  primary: "bg-iron text-chalk hover:bg-iron-soft",
  outline: "border border-iron/30 text-iron hover:border-iron hover:bg-chalk-deep",
  "outline-on-medal": "border border-iron/40 text-iron hover:border-iron hover:bg-medal-light",
  medal: "bg-medal text-iron hover:bg-medal-light",
  "ghost-light": "border border-chalk/30 text-chalk hover:border-chalk hover:bg-chalk/10",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: ButtonLinkProps) {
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
