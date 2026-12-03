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
    <header className="sticky top-0 z-40 border-b border-gold-200/60 bg-ivory/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" onClick={close} aria-label="Henrique Personal — início">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Principal">
          {navItems.map((item) => {
            const active = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium uppercase tracking-[0.16em] transition-colors hover:text-gold-600 ${
                  active ? "text-gold-600" : "text-ink"
                } after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-gold-500 after:transition-all ${
                  active ? "after:w-full" : "after:w-0 hover:after:w-full"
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
          className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-gold-600 md:inline-flex"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Fale comigo
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-gold-300 md:hidden"
        >
          <span className={`h-0.5 w-5 bg-ink transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-ink transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-ink transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-gold-200/60 bg-ivory transition-all duration-300 md:hidden ${
          open ? "max-h-96" : "max-h-0 border-transparent"
        }`}
      >
        <nav className="flex flex-col px-5 py-4" aria-label="Menu móvel">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              className="border-b border-gold-100 py-3.5 font-display text-lg uppercase tracking-[0.14em] text-ink last:border-0"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Fale comigo
          </a>
        </nav>
      </div>
    </header>
  );
}
