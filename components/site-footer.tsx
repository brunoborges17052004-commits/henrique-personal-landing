import Link from "next/link";
import { Logo } from "@/components/logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-gold-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
            Consultoria online e acompanhamento presencial na Zona Norte de São Paulo para quem decidiu evoluir de
            verdade.
          </p>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-[0.2em] text-gold-600">Navegação</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-gold-600">Início</Link></li>
            <li><Link href="/#consultoria" className="hover:text-gold-600">Consultoria</Link></li>
            <li><Link href="/#galeria" className="hover:text-gold-600">Galeria</Link></li>
            <li><Link href="/sobre" className="hover:text-gold-600">Sobre mim</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-[0.2em] text-gold-600">Contato</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-gold-600">
                <WhatsAppIcon className="h-4 w-4 text-gold-500" />
                {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-gold-600">
                <InstagramIcon className="h-4 w-4 text-gold-500" />
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold-100">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-ink-soft sm:px-8">
          © 2026 {site.brand}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
