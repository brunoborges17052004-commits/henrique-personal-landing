import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner } from "@/components/cta-banner";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre mim",
  description:
    "Dos 48 kg aos 100 kg e aos palcos do fisiculturismo: conheça a história do Henrique e por que ele decidiu ajudar outras pessoas a evoluir.",
};

const timeline = [
  { mark: "48 kg", title: "O começo", text: "Um ponto de partida comum — e a decisão de mudar." },
  { mark: "Anos", title: "A construção", text: "Dedicação, disciplina, erros e aprendizados, etapa por etapa." },
  { mark: "100 kg", title: "A transformação", text: "Um físico construído com constância e paciência." },
  { mark: "Palco", title: "O fisiculturismo", text: "Competições na categoria Bodybuilder e em outras categorias." },
  { mark: "Hoje", title: "Compartilhar", text: "Ajudar outras pessoas a alcançarem os seus objetivos." },
];

const values = [
  { title: "Constância", text: "Resultado vem do que você faz todos os dias, não de vez em quando." },
  { title: "Paciência", text: "Cada fase tem seu tempo. Respeitar o processo é parte da evolução." },
  { title: "Conhecimento", text: "Anos de prática e estudo aplicados ao seu treino." },
  { title: "Não desistir", text: "O compromisso mais importante é com você mesmo." },
];

export default function SobrePage() {
  return (
    <>
      {/* INTRO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-gold-100 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-2 lg:pb-28 lg:pt-20">
          <div className="relative order-2 mx-auto w-full max-w-md lg:order-1 lg:max-w-none">
            <div className="absolute -inset-3 -translate-x-5 translate-y-5 rounded-[2.5rem] border-2 border-gold-400" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-gold-100 shadow-2xl shadow-gold-700/20">
              <Image
                src="/images/henrique-palco-retrato.jpg"
                alt="Henrique no palco de uma competição de fisiculturismo, com medalha"
                fill
                quality={90}
                preload
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-gold-600">
              <span className="h-px w-8 bg-gold-500" />
              Sobre mim
            </p>
            <h1 className="mt-5 font-display text-5xl font-semibold uppercase leading-[0.98] tracking-wide sm:text-6xl lg:text-7xl">
              De 48 kg a 100 kg. <span className="text-gold-gradient">E a história continua.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
              Prazer, eu sou o Henrique. Personal trainer e atleta de fisiculturismo — e a minha missão hoje é ajudar
              você a escrever a sua própria história de evolução.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href={whatsappLink()}>
                <WhatsAppIcon className="h-5 w-5" />
                Treine comigo
              </ButtonLink>
              <ButtonLink href={site.instagramUrl} variant="outline">
                <InstagramIcon className="h-5 w-5" />
                {site.instagramHandle}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* HISTÓRIA */}
      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Minha história"
              title={
                <>
                  Anos de <span className="text-gold-gradient">dedicação</span>
                </>
              }
            />
            <div className="relative mt-10 hidden aspect-[4/5] max-w-sm overflow-hidden rounded-3xl bg-gold-100 lg:block">
              <Image
                src="/images/henrique-shape-retrato.jpg"
                alt="Henrique fazendo pose de duplo bíceps"
                fill
                quality={90}
                sizes="384px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-ink-soft">
            <p>
              Foram anos de dedicação, disciplina, erros, aprendizados e muita evolução.{" "}
              <strong className="font-semibold text-ink">Saí dos 48 kg e cheguei aos 100 kg</strong>, construindo meu
              físico etapa por etapa.
            </p>
            <p>
              Mas minha jornada não parou por aí. Vivi diferentes fases, passei pelo fisiculturismo,{" "}
              <strong className="font-semibold text-ink">subi aos palcos competindo na categoria Bodybuilder</strong> e
              também em outras categorias.
            </p>

            <blockquote className="my-10 border-l-4 border-gold-500 bg-gold-50 py-6 pl-7 pr-6">
              <p className="font-display text-2xl uppercase leading-snug tracking-wide text-ink sm:text-3xl">
                “Transformar o corpo vai muito além de levantar pesos.”
              </p>
            </blockquote>

            <p>
              Aprendi que transformar o corpo vai muito além de levantar pesos. É sobre constância, paciência,
              conhecimento e, principalmente, <strong className="font-semibold text-ink">não desistir de si mesmo</strong>.
            </p>
            <p>
              Hoje, além de continuar buscando minha evolução, quero compartilhar tudo o que aprendi ao longo desses
              anos para ajudar outras pessoas a alcançarem seus objetivos.
            </p>
            <p>
              Seja para ganhar massa muscular, perder gordura ou conquistar mais qualidade de vida, quero mostrar que{" "}
              <strong className="font-semibold text-ink">cada evolução começa com uma decisão</strong>.
            </p>
            <p className="font-display text-2xl uppercase tracking-wide text-gold-600">
              Essa é a minha história, e ainda estou construindo os próximos capítulos!
            </p>
          </div>
        </div>
      </section>

      {/* LINHA DO TEMPO */}
      <section className="bg-ink px-5 py-20 text-white sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-gold-400">
            <span className="h-px w-8 bg-gold-400" />
            A jornada
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold uppercase tracking-wide sm:text-5xl">
            Etapa por <span className="text-gold-gradient">etapa</span>
          </h2>
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {timeline.map((item) => (
              <li key={item.title} className="relative border-t border-gold-500/40 pt-7">
                <span className="absolute -top-1.5 left-0 h-3 w-3 rounded-full bg-gold-400 ring-4 ring-ink" />
                <p className="font-display text-3xl font-semibold uppercase text-gold-400">{item.mark}</p>
                <h3 className="mt-2 font-display text-lg uppercase tracking-[0.12em]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* VALORES */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            eyebrow="O que eu acredito"
            title={
              <>
                Os pilares da <span className="text-gold-gradient">evolução</span>
              </>
            }
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <article key={v.title} className="rounded-3xl border border-gold-200 bg-white p-8 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold-400 font-display text-lg text-gold-600">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold uppercase tracking-wide">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="Vamos construir a sua história?" />
    </>
  );
}
