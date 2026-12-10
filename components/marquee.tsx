"use client";

import { useState } from "react";

const items = ["Consultoria online", "Zona Norte de São Paulo", "De 48 kg a 100 kg", "Atleta Bodybuilder"];
/** Cópias da faixa: precisa cobrir telas muito largas durante todo o deslocamento. */
const COPIES = 6;

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:gap-y-3 motion-reduce:px-5 ${
        hidden ? "motion-reduce:hidden" : ""
      }`}
    >
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="font-display text-3xl font-semibold text-chalk sm:text-4xl">{item}</span>
          <span aria-hidden="true" className="mx-8 h-3 w-3 rotate-45 bg-medal sm:mx-10" />
        </li>
      ))}
    </ul>
  );
}

/**
 * Faixa de ferro com letreiro contínuo. Pausa ao passar o mouse, ao focar e
 * pelo botão (que também serve no toque). Fica estática com prefers-reduced-motion.
 */
export function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="group relative overflow-hidden bg-iron py-5" aria-label="Destaques">
      <div
        className={`flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none ${
          paused ? "[animation-play-state:paused]" : ""
        }`}
      >
        <Row />
        {Array.from({ length: COPIES - 1 }, (_, i) => (
          <Row key={i} hidden />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-pressed={paused}
        aria-label={paused ? "Retomar letreiro" : "Pausar letreiro"}
        className="absolute right-0 top-0 flex h-full w-14 items-center justify-center bg-iron text-chalk shadow-[-12px_0_12px_-4px_var(--color-iron)] transition-colors hover:text-medal-light focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-medal motion-reduce:hidden"
      >
        {paused ? (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
            <path d="M8 5v14l11-7z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
            <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
          </svg>
        )}
      </button>
    </section>
  );
}
