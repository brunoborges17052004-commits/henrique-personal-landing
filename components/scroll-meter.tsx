"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronIcon } from "@/components/icons";

const START = 48;
const END = 100;
const ticks = Array.from({ length: END - START + 1 }, (_, i) => START + i);
/** Mostra o botão de voltar ao topo quando falta pouco para o fim da página. */
const END_THRESHOLD = 0.97;

/**
 * Medidor de leitura: uma régua (48 a 100 kg) no canto direito em telas grandes
 * e uma barra fina no topo no celular. Ao chegar ao fim aparece "Voltar ao topo".
 * O progresso é gravado direto no DOM para não re-renderizar a cada frame.
 */
export function ScrollMeter() {
  const rootRef = useRef<HTMLDivElement>(null);
  const kgRef = useRef<HTMLSpanElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      rootRef.current?.style.setProperty("--p", progress.toFixed(4));
      if (kgRef.current) kgRef.current.textContent = String(Math.round(START + (END - START) * progress));
      setAtEnd(progress >= END_THRESHOLD);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // O tamanho da página muda quando imagens e fontes carregam
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} style={{ "--p": 0 } as CSSProperties}>
      {/* Celular: barra fina no topo da tela */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 lg:hidden">
        <div className="h-full origin-left bg-medal" style={{ transform: "scaleX(var(--p))" }} />
      </div>

      {/* Telas grandes: régua vertical com a leitura em kg */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-1 top-1/2 z-30 hidden h-[52vh] -translate-y-1/2 select-none lg:block"
      >
        <div className="relative h-full w-5 rounded-[2px] bg-chalk/85">
          <div className="absolute inset-y-0 right-0 flex w-5 flex-col items-end justify-between">
            {ticks.map((kg) => {
              const major = kg % 10 === 0 || kg === START;
              const mid = kg % 5 === 0;
              return (
                <span
                  key={kg}
                  className={`h-px ${major ? "w-5 bg-iron" : mid ? "w-3 bg-iron/40" : "w-1.5 bg-iron/25"}`}
                />
              );
            })}
          </div>
          <div className="absolute inset-y-0 right-0 w-1 origin-top bg-medal" style={{ transform: "scaleY(var(--p))" }} />
          <div className="absolute right-7 top-0 w-full" style={{ top: "calc(var(--p) * 100%)" }}>
            <span className="absolute right-0 -translate-y-1/2 whitespace-nowrap rounded-[3px] bg-iron px-2 py-1 ring-1 ring-chalk/40 font-display text-sm font-semibold leading-none tabular-nums text-chalk">
              <span ref={kgRef}>{START}</span> kg
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0 })}
        aria-label="Voltar ao topo"
        tabIndex={atEnd ? 0 : -1}
        className={`fixed bottom-24 right-5 z-50 flex h-12 items-center gap-2 rounded-[3px] bg-medal px-4 font-display text-lg font-semibold text-iron shadow-lg shadow-iron/25 transition-[opacity,transform,visibility,background-color] duration-300 hover:bg-medal-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-iron motion-reduce:transition-none sm:bottom-28 sm:right-7 ${
          atEnd ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-3 opacity-0"
        }`}
      >
        <ChevronIcon className="h-4 w-4 -rotate-90" />
        Topo
      </button>
    </div>
  );
}
