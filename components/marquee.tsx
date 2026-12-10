const items = ["Consultoria online", "Zona Norte de São Paulo", "De 48 kg a 100 kg", "Atleta Bodybuilder"];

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

/** Faixa de ferro com letreiro contínuo. Pausa com prefers-reduced-motion. */
export function Marquee() {
  return (
    <section className="overflow-hidden bg-iron py-5" aria-label="Destaques">
      <div className="flex w-max animate-marquee motion-reduce:w-full motion-reduce:animate-none">
        <Row />
        <Row hidden />
        <Row hidden />
        <Row hidden />
      </div>
    </section>
  );
}
