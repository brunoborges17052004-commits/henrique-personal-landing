import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type SectionHeadingProps = {
  title: ReactNode;
  description?: string;
  tone?: "dark" | "light";
};

export function SectionHeading({ title, description, tone = "dark" }: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div className="max-w-2xl">
      <Reveal variant="mask">
        <h2
          className={`font-display text-4xl font-bold leading-[1.02] tracking-[-0.01em] sm:text-5xl lg:text-6xl ${
            light ? "text-chalk" : "text-iron"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal as="p" delay={150} className={`mt-5 max-w-xl text-lg leading-relaxed ${light ? "text-chalk/70" : "text-steel"}`}>
          {description}
        </Reveal>
      )}
    </div>
  );
}
