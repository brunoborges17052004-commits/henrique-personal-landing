"use client";

import { Fragment, type CSSProperties } from "react";
import { trackReveal } from "@/components/reveal";

type RevealTextProps = {
  as?: "h1" | "h2";
  children: string;
  className?: string;
  /** Atraso em ms antes da primeira palavra */
  delay?: number;
};

/**
 * Título que entra palavra por palavra. Como cada palavra tem o seu atraso,
 * a cascata segue a quebra de linha natural em qualquer largura de tela.
 */
export function RevealText({ as: Tag = "h2", children, className, delay = 0 }: RevealTextProps) {
  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;
  const words = children.split(" ");

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        if (!node) return;
        return trackReveal(node);
      }}
      data-reveal="words"
      style={style}
      className={className}
    >
      {words.map((word, i) => (
        <Fragment key={`${i}-${word}`}>
          {i > 0 && " "}
          <span data-w="">
            <span data-wi="" style={{ "--i": i } as CSSProperties}>
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
