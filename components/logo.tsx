import { useId } from "react";

type LogoMarkProps = { className?: string };

/** Monograma: hexágono dourado com um "H" cuja barra central é uma barra olímpica. */
export function LogoMark({ className }: LogoMarkProps) {
  const gradientId = `gold-${useId().replace(/:/g, "")}`;

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ebd8a6" />
          <stop offset="45%" stopColor="#c29b38" />
          <stop offset="100%" stopColor="#7f6020" />
        </linearGradient>
      </defs>
      <polygon
        points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <g fill={`url(#${gradientId})`}>
        {/* hastes do H */}
        <rect x="21" y="17" width="6" height="30" rx="1" />
        <rect x="37" y="17" width="6" height="30" rx="1" />
        {/* barra */}
        <rect x="11" y="30.5" width="42" height="3" rx="1.5" />
        {/* anilhas */}
        <rect x="12.5" y="25" width="3.5" height="14" rx="1.2" />
        <rect x="17" y="27" width="2.5" height="10" rx="1" />
        <rect x="48" y="25" width="3.5" height="14" rx="1.2" />
        <rect x="44.5" y="27" width="2.5" height="10" rx="1" />
      </g>
    </svg>
  );
}

type LogoProps = { className?: string; tone?: "dark" | "light" };

export function Logo({ className = "", tone = "dark" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-11 w-11 shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-semibold uppercase tracking-[0.18em] ${
            tone === "dark" ? "text-ink" : "text-white"
          }`}
        >
          Henrique
        </span>
        <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.42em] text-gold-500">
          Personal Trainer
        </span>
      </span>
    </span>
  );
}
