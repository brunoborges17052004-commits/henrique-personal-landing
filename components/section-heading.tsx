import { Reveal } from "@/components/reveal";
import { RevealText } from "@/components/reveal-text";

type SectionHeadingProps = {
  title: string;
  description?: string;
  tone?: "dark" | "light";
};

export function SectionHeading({ title, description, tone = "dark" }: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div className="max-w-2xl">
      <RevealText
        className={`font-display text-4xl font-bold leading-[1.02] tracking-[-0.01em] sm:text-5xl lg:text-6xl ${
          light ? "text-chalk" : "text-iron"
        }`}
      >
        {title}
      </RevealText>
      {description && (
        <Reveal as="p" delay={150} className={`mt-5 max-w-xl text-lg leading-relaxed ${light ? "text-chalk/70" : "text-steel"}`}>
          {description}
        </Reveal>
      )}
    </div>
  );
}
