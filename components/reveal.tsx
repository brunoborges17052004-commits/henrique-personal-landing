"use client";

import type { CSSProperties, ReactNode } from "react";
import { subscribeScroll } from "@/lib/scroll-frame";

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
let unsubscribe: (() => void) | null = null;

function stopIfIdle() {
  if (pending.size === 0 && unsubscribe) {
    unsubscribe();
    unsubscribe = null;
  }
}

/** Revela tudo o que já está na tela ou ficou acima dela (cobre scroll rápido e âncoras). */
function check() {
  const limit = window.innerHeight * 0.92;
  for (const node of pending) {
    if (node.getBoundingClientRect().top < limit) {
      node.setAttribute("data-visible", "");
      pending.delete(node);
    }
  }
  stopIfIdle();
}

/** Registra um elemento para ser revelado. Usado por Reveal e RevealText. */
export function trackReveal(node: HTMLElement): () => void {
  // Avisa o CSS que o JS assumiu (cancela o failsafe que mostra tudo após 3s)
  document.documentElement.setAttribute("data-reveal-ready", "");
  // Um nó já revelado não volta para a fila quando o React re-registra o ref
  if (node.hasAttribute("data-visible")) return () => {};
  pending.add(node);
  unsubscribe ??= subscribeScroll(check);
  return () => {
    pending.delete(node);
    stopIfIdle();
  };
}

/**
 * Faz o conteúdo surgir quando entra na tela. O estado inicial escondido só
 * existe em CSS (com JavaScript ativo e sem prefers-reduced-motion), então
 * sem JS ou com movimento reduzido o conteúdo aparece normalmente. Se o JS
 * não assumir em 3s, o CSS mostra tudo mesmo assim.
 */
export function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className,
  "aria-hidden": ariaHidden,
  children,
}: RevealProps) {
  // --reveal-delay é um valor por elemento: a exceção justificada ao "só Tailwind"
  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        if (!node) return;
        return trackReveal(node);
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
