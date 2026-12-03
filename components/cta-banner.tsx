import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { LogoMark } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { site, whatsappLink } from "@/lib/site";

type CtaBannerProps = { title?: string; text?: string };

export function CtaBanner({
  title = "Seu próximo capítulo começa hoje",
  text = "Me chama no WhatsApp, conta qual é o seu objetivo e eu te mostro o melhor caminho para chegar lá — online ou presencial.",
}: CtaBannerProps) {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-gold-300 via-gold-400 to-gold-600 px-6 py-16 text-center sm:px-16 sm:py-20">
        <LogoMark className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 opacity-20" />
        <LogoMark className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 opacity-15" />
        <h2 className="relative mx-auto max-w-3xl font-display text-4xl font-semibold uppercase leading-[1.05] text-ink sm:text-6xl">
          {title}
        </h2>
        <p className="relative mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">{text}</p>
        <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href={whatsappLink()} variant="dark">
            <WhatsAppIcon className="h-5 w-5" />
            Chamar no WhatsApp
          </ButtonLink>
          <ButtonLink href={site.instagramUrl} variant="light">
            <InstagramIcon className="h-5 w-5" />
            Seguir no Instagram
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
