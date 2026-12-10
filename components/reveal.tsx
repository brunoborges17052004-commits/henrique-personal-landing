"use client";

import type { CSSProperties, ReactNode } from "react";

type RevealVariant = "up" | "mask" | "image" | "line";
type RevealTag = "div" | "li" | "article" | "p" | "span" | "figcaption";

type RevealProps = {
  as?: RevealTag;
  variant?: RevealVariant;
  /** Atraso em ms, usado para escalonar itens de uma lista */
  delay?: number;
  className?: string;
  /** Para elementos decorativos (ex.: linhas) */
  "aria-hidden"?: boolean;
  children?: ReactNode;
};

const pending = new Set<HTMLElement>();
let frame = 0;
let listening = false;

/** Revela tudo o que já está na tela ou ficou acima dela (cobre scroll rápido e âncoras). */
function check() {
  frame = 0;
  const limit = window.innerHeight * 0.92;
  for (const node of pending) {
    if (node.getBoundingClientRect().top < limit) {
      node.setAttribute("data-visible", "");
      pending.delete(node);
    }
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(check);
}

function track(node: HTMLElement): () => void {
  // Um nó já revelado não volta para a fila quando o React re-registra o ref
  if (node.hasAttribute("data-visible")) return () => {};
  pending.add(node);
  if (!listening) {
    listening = true;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  schedule();
  return () => {
    pending.delete(node);
  };
}

/**
 * Faz o conteúdo surgir quando entra na tela. O estado inicial escondido só
 * existe em CSS (com JavaScript ativo e sem prefers-reduced-motion), então
 * sem JS ou com movimento reduzido o conteúdo aparece normalmente.
 */
export function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className,
  "aria-hidden": ariaHidden,
  children,
}: RevealProps) {
  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        if (!node) return;
        return track(node);
      }}
      data-reveal={variant}
      aria-hidden={ariaHidden}
      style={style}
      className={className}
    >
      {variant === "mask" ? (
        Tag === "span" ? (
          <span data-reveal-inner="" className="block">
            {children}
          </span>
        ) : (
          <div data-reveal-inner="">{children}</div>
        )
      ) : (
        children
      )}
    </Tag>
  );
}
