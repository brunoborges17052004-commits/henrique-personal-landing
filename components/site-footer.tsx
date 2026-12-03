import Link from "next/link";
import { Logo } from "@/components/logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

const linkClass =
  "rounded-[2px] text-chalk/80 transition-colors hover:text-chalk focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-medal";

export function SiteFooter() {
  return (
    <footer className="bg-iron px-5 text-chalk sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo tone="light" />
          <p className="max-w-xs leading-relaxed text-chalk/70">
            Consultoria online e acompanhamento presencial na Zona Norte de São Paulo.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-display text-lg font-semibold text-medal-light">Páginas</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link href="/" className={linkClass}>Início</Link></li>
            <li><Link href="/#consultoria" className={linkClass}>Consultoria</Link></li>
            <li><Link href="/#galeria" className={linkClass}>Galeria</Link></li>
            <li><Link href="/sobre" className={linkClass}>Sobre mim</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg font-semibold text-medal-light">Contato</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2.5 ${linkClass}`}>
                <WhatsAppIcon className="h-4 w-4" />
                {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2.5 ${linkClass}`}>
                <InstagramIcon className="h-4 w-4" />
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-chalk/10">
        <p className="py-6 text-sm text-chalk/60">
          © 2026 {site.brand}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
