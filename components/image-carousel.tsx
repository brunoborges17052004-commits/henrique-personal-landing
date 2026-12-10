"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronIcon } from "@/components/icons";

export type CarouselSlide = {
  src: string;
  alt: string;
  caption: string;
  /** Classe Tailwind de object-position, ex.: "object-top" */
  position?: string;
};

type ImageCarouselProps = {
  slides: CarouselSlide[];
  autoplayMs?: number;
};

export function ImageCarousel({ slides, autoplayMs = 4500 }: ImageCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[index];
    if (!(slide instanceof HTMLElement)) return;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      const track = trackRef.current;
      if (!track) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      const atStart = track.scrollLeft <= 8;
      if (direction === 1 && atEnd) return scrollToIndex(0);
      if (direction === -1 && atStart) return scrollToIndex(slides.length - 1);
      scrollToIndex(Math.min(Math.max(active + direction, 0), slides.length - 1));
    },
    [active, scrollToIndex, slides.length],
  );

  // Atualiza o indicador ativo conforme o usuário rola
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const children = Array.from(track.children);
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      if (atEnd) return setActive(children.length - 1);
      let closest = 0;
      let min = Number.POSITIVE_INFINITY;
      children.forEach((child, i) => {
        if (!(child instanceof HTMLElement)) return;
        const distance = Math.abs(child.offsetLeft - track.offsetLeft - track.scrollLeft);
        if (distance < min) {
          min = distance;
          closest = i;
        }
      });
      setActive(closest);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  // Autoplay (desligado com prefers-reduced-motion ou quando pausado)
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => step(1), autoplayMs);
    return () => window.clearInterval(id);
  }, [autoplayMs, paused, step]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Galeria de fotos"
    >
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
      >
        {slides.map((slide, i) => (
          <figure
            key={slide.src}
            className="group relative aspect-[4/5] shrink-0 basis-[82%] snap-start overflow-hidden rounded-[3px] bg-chalk-deep sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${slides.length}`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              quality={90}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 82vw"
              className={`object-cover ${slide.position ?? "object-center"}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-iron/80 via-iron/0 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 font-display text-2xl font-semibold text-chalk">
              {slide.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-6">
        <div className="-ml-1.5 flex items-center">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => scrollToIndex(i)}
              aria-label={`Ir para a foto ${i + 1}`}
              aria-current={active === i}
              className="group flex h-11 items-center px-1.5 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-medal"
            >
              <span
                className={`block h-1 transition-all duration-300 motion-reduce:transition-none ${
                  active === i ? "w-10 bg-iron" : "w-5 bg-iron/20 group-hover:bg-iron/40"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Foto anterior"
            className="flex h-12 w-12 items-center justify-center rounded-[3px] border border-iron/30 text-iron transition-colors hover:border-iron hover:bg-chalk-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-medal"
          >
            <ChevronIcon className="h-5 w-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Próxima foto"
            className="flex h-12 w-12 items-center justify-center rounded-[3px] bg-iron text-chalk transition-colors hover:bg-iron-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-medal"
          >
            <ChevronIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
