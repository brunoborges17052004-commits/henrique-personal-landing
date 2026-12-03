"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappLink } from "@/lib/site";

const navItems = [
  { href: "/", label: "Início" },
  { href: "/#consultoria", label: "Consultoria" },
  { href: "/#galeria", label: "Galeria" },
  { href: "/sobre", label: "Sobre mim" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-iron/10 bg-chalk/90 px-5 backdrop-blur-md sm:px-8">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between">
        <Link
          href="/"
          onClick={close}
          aria-label="Henrique Personal, início"
          className="rounded-[3px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-medal"
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {navItems.map((item) => {
            const active = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`border-b-2 py-1 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-medal ${
                  active ? "border-medal text-iron" : "border-transparent text-steel hover:text-iron"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-[3px] bg-iron px-4 py-2.5 text-sm font-semibold text-chalk transition-colors hover:bg-iron-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-medal md:inline-flex"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Falar no WhatsApp
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-[3px] border border-iron/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-medal md:hidden"
        >
          <span className={`h-0.5 w-5 bg-iron transition motion-reduce:transition-none ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-iron transition motion-reduce:transition-none ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-iron transition motion-reduce:transition-none ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`-mx-5 overflow-hidden border-t bg-chalk sm:-mx-8 transition-all duration-300 motion-reduce:transition-none md:hidden ${
          open ? "max-h-96 border-iron/10" : "invisible max-h-0 border-transparent"
        }`}
      >
        <nav className="flex flex-col px-5 py-3" aria-label="Menu móvel">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className="border-b border-iron/10 py-3.5 font-display text-2xl font-semibold text-iron last:border-0"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="mt-3 mb-2 inline-flex items-center justify-center gap-2 rounded-[3px] bg-iron px-5 py-3.5 text-base font-semibold text-chalk"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar no WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
