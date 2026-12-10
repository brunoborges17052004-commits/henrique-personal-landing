import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner } from "@/components/cta-banner";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { RevealText } from "@/components/reveal-text";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre mim",
  description:
    "Dos 48 kg aos 100 kg e aos palcos do fisiculturismo: conheça a história do Henrique e por que ele decidiu ajudar outras pessoas a evoluir.",
};

const timeline = [
  { mark: "48 kg", title: "O começo", text: "Um ponto de partida comum e a decisão de mudar." },
  { mark: "Anos", title: "A construção", text: "Dedicação, disciplina, erros e aprendizados, etapa por etapa." },
  { mark: "100 kg", title: "A transformação", text: "Um físico construído com constância e paciência." },
  { mark: "Palco", title: "O fisiculturismo", text: "Competições na categoria Bodybuilder e em outras categorias." },
  { mark: "Hoje", title: "Compartilhar", text: "Ajudar outras pessoas a alcançarem os seus objetivos." },
];

const values = [
  { title: "Constância", text: "Resultado vem do que você faz todos os dias, não de vez em quando." },
  { title: "Paciência", text: "Cada fase tem o seu tempo. Respeitar o processo faz parte da evolução." },
  { title: "Conhecimento", text: "Anos de prática e estudo aplicados ao seu treino." },
  { title: "Não desistir", text: "O compromisso mais importante é com você mesmo." },
];

export default function SobrePage() {
  return (
    <>
      {/* INTRO */}
      <section className="px-5 pb-20 pt-10 sm:px-8 lg:pb-28 lg:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal
            variant="image"
            className="relative order-2 mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[3px] bg-chalk-deep lg:order-1 lg:max-w-none"
          >
            <Image
              src="/images/henrique-palco-retrato.jpg"
              alt="Henrique no palco de uma competição de fisiculturismo, com medalha"
              fill
              quality={90}
              preload
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-top"
            />
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal as="p" className="text-lg text-steel">
              Prazer, eu sou o Henrique.
            </Reveal>
            <RevealText
              as="h1"
              delay={100}
              className="mt-4 font-display text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[0.9] tracking-[-0.02em] text-iron"
            >
              De 48 kg a 100 kg. E a história continua.
            </RevealText>
            <Reveal as="p" delay={350} className="mt-7 max-w-xl text-lg leading-relaxed text-steel">
              Sou personal trainer e atleta de fisiculturismo. Hoje a minha missão é ajudar você a escrever a sua
              própria história de evolução.
            </Reveal>
            <Reveal delay={500} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappLink()}>
                <WhatsAppIcon className="h-5 w-5" />
                Treinar comigo
              </ButtonLink>
              <ButtonLink href={site.instagramUrl} variant="outline">
                <InstagramIcon className="h-5 w-5" />
                {site.instagramHandle}
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* HISTÓRIA */}
      <section className="border-t border-iron/10 bg-chalk-deep px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading title="Anos de dedicação" />
            <Reveal
              variant="image"
              delay={150}
              className="relative mt-10 hidden aspect-[4/5] max-w-sm overflow-hidden rounded-[3px] bg-chalk lg:block"
            >
              <Image
                src="/images/henrique-shape-retrato.jpg"
                alt="Henrique fazendo pose de duplo bíceps"
                fill
                quality={90}
                sizes="384px"
                className="object-cover object-top"
              />
            </Reveal>
          </div>

          <div className="max-w-[38rem] space-y-6 text-lg leading-relaxed text-steel">
            <p>
              Foram anos de dedicação, disciplina, erros, aprendizados e muita evolução.{" "}
              <strong className="font-semibold text-iron">Saí dos 48 kg e cheguei aos 100 kg</strong>, construindo o
              meu físico etapa por etapa.
            </p>
            <p>
              Mas a jornada não parou por aí. Vivi diferentes fases, passei pelo fisiculturismo e{" "}
              <strong className="font-semibold text-iron">subi aos palcos competindo na categoria Bodybuilder</strong>{" "}
              e em outras categorias.
            </p>

            <blockquote className="my-12 border-l-4 border-medal pl-6">
              <p className="font-display text-4xl font-bold leading-[1.05] text-iron sm:text-5xl">
                “Transformar o corpo vai muito além de levantar peso.”
              </p>
            </blockquote>

            <p>
              É sobre constância, paciência, conhecimento e, principalmente,{" "}
              <strong className="font-semibold text-iron">não desistir de si mesmo</strong>.
            </p>
            <p>
              Hoje, além de continuar buscando a minha evolução, quero compartilhar tudo o que aprendi ao longo desses
              anos para ajudar outras pessoas a alcançarem os seus objetivos.
            </p>
            <p>
              Seja para ganhar massa muscular, perder gordura ou ter mais qualidade de vida, quero mostrar que{" "}
              <strong className="font-semibold text-iron">cada evolução começa com uma decisão</strong>.
            </p>
            <p className="font-display text-3xl font-semibold leading-tight text-iron">
              Essa é a minha história, e ainda estou construindo os próximos capítulos.
            </p>
          </div>
        </div>
      </section>

      {/* LINHA DO TEMPO */}
      <section className="bg-iron px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading tone="light" title="Etapa por etapa" />
          <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            <Reveal
              as="li"
              aria-hidden
              variant="line"
              className="absolute inset-x-0 top-0 hidden h-1.5 bg-medal lg:block"
            />
            {timeline.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={300 + i * 200}
                className="relative border-l-2 border-medal pl-5 lg:border-l-0 lg:pl-0 lg:pt-8"
              >
                <span aria-hidden="true" className="absolute left-0 top-0 hidden h-6 w-px bg-chalk lg:block" />
                <p className="font-display text-4xl font-bold text-medal">{item.mark}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-chalk">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-chalk/70">{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* VALORES */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading title="No que eu acredito" />
          <dl className="grid border-t border-iron/15 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal
                key={v.title}
                delay={(i % 2) * 130}
                className="border-b border-iron/15 py-7 sm:odd:pr-8 sm:even:pl-8 sm:even:border-l"
              >
                <dt className="font-display text-3xl font-bold text-iron">{v.title}</dt>
                <dd className="mt-2 leading-relaxed text-steel">{v.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <CtaBanner title="Vamos construir a sua história?" />
    </>
  );
}
