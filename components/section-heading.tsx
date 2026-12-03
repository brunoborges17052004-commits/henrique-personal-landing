import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-gold-600 ${centered ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-gold-500" />
        {eyebrow}
        {centered && <span className="h-px w-8 bg-gold-500" />}
      </p>
      <h2 className="mt-4 font-display text-4xl font-semibold uppercase leading-[1.05] tracking-wide text-ink sm:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">{description}</p>}
    </div>
  );
}
