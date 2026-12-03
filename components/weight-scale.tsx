const START = 48;
const END = 100;
const ticks = Array.from({ length: END - START + 1 }, (_, i) => START + i);
/** Posição de cada rótulo na régua: (kg - 48) / 52. Classes estáticas para o Tailwind gerar. */
const labels = [
  { kg: START, position: "left-0" },
  { kg: 60, position: "left-[23.08%] -translate-x-1/2" },
  { kg: 70, position: "left-[42.31%] -translate-x-1/2" },
  { kg: 80, position: "left-[61.54%] -translate-x-1/2" },
  { kg: 90, position: "left-[80.77%] -translate-x-1/2" },
  { kg: END, position: "right-0" },
];

type WeightScaleProps = { tone?: "dark" | "light" };

/**
 * Régua de balança de 48 a 100 kg. A faixa dourada percorre a régua
 * uma única vez ao carregar (desligada com prefers-reduced-motion).
 */
export function WeightScale({ tone = "dark" }: WeightScaleProps) {
  const light = tone === "light";
  const tickColor = light ? "bg-chalk/50" : "bg-iron/35";
  const majorColor = light ? "bg-chalk" : "bg-iron";
  const labelColor = light ? "text-chalk/70" : "text-steel";

  return (
    <figure aria-label="Régua de 48 a 100 quilos" className="select-none">
      <div className="relative">
        <div className="flex h-9 items-end justify-between">
          {ticks.map((kg) => {
            const major = kg % 10 === 0 || kg === START;
            const mid = kg % 5 === 0;
            return (
              <span
                key={kg}
                className={`w-px ${major ? `h-9 ${majorColor}` : mid ? `h-5 ${tickColor}` : `h-3 ${tickColor}`}`}
              />
            );
          })}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1.5 origin-left animate-scale-fill bg-medal motion-reduce:animate-none" />
      </div>
      <div className="relative mt-2 h-6 font-display text-sm font-semibold tabular-nums">
        {labels.map(({ kg, position }) => {
          const strong = kg === START || kg === END;
          return (
            <span
              key={kg}
              className={`absolute top-0 ${position} ${strong ? (light ? "text-chalk" : "text-iron") : labelColor}`}
            >
              {kg}
            </span>
          );
        })}
      </div>
    </figure>
  );
}
