import { Reveal } from "@/components/reveal";
import { RevealText } from "@/components/reveal-text";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button-link";
import { site, whatsappLink } from "@/lib/site";

type CtaBannerProps = { title?: string; text?: string };

export function CtaBanner({
  title = "Seu próximo capítulo começa com uma mensagem",
  text = "Conte no WhatsApp qual é o seu objetivo e a sua rotina. Eu respondo com o caminho que faz sentido para você, online ou presencial.",
}: CtaBannerProps) {
  return (
    <section className="bg-medal px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <RevealText className="max-w-3xl font-display text-5xl font-bold leading-[0.98] tracking-[-0.01em] text-iron sm:text-6xl lg:text-7xl">
            {title}
          </RevealText>
          <Reveal as="p" delay={150} className="mt-6 max-w-xl text-lg leading-relaxed text-iron/80">
            {text}
          </Reveal>
        </div>
        <Reveal delay={300} className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
          <ButtonLink href={whatsappLink()}>
            <WhatsAppIcon className="h-5 w-5" />
            Chamar no WhatsApp
          </ButtonLink>
          <ButtonLink href={site.instagramUrl} variant="outline-on-medal">
            <InstagramIcon className="h-5 w-5" />
            Seguir no Instagram
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
