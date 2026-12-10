import Image from "next/image";
import { CtaBanner } from "@/components/cta-banner";
import { CheckIcon, MapPinIcon, WhatsAppIcon } from "@/components/icons";
import { Marquee } from "@/components/marquee";
import { ImageCarousel } from "@/components/image-carousel";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { WeightScale } from "@/components/weight-scale";
import { gallery } from "@/lib/gallery";
import { whatsappLink, whatsappMessages } from "@/lib/site";

const plans = [
  {
    name: "Consultoria online",
    tagline: "Treine onde estiver, com o meu acompanhamento.",
    message: whatsappMessages.online,
    cta: "Quero a consultoria online",
    area: "",
    features: [
      "Treino montado para o seu objetivo e a sua rotina",
      "Ajustes periódicos conforme você evolui",
      "Suporte direto comigo pelo WhatsApp",
      "Você escolhe o horário e o lugar",
    ],
  },
  {
    name: "Acompanhamento presencial",
    tagline: "Eu do seu lado, em cada série.",
    message: whatsappMessages.presencial,
    cta: "Quero treinar presencialmente",
    area: "Somente na Zona Norte de São Paulo",
    features: [
      "Acompanhamento individual durante o treino",
      "Correção de execução e postura na hora",
      "Progressão de carga planejada e segura",
      "Motivação e cobrança na medida certa",
    ],
  },
];

const goals = [
  {
    title: "Ganhar massa muscular",
    text: "Treino focado em hipertrofia, com progressão de carga para você construir o físico etapa por etapa.",
  },
  {
    title: "Perder gordura",
    text: "Um plano que cabe na sua rotina para secar com consistência. Sem fórmula mágica, com resultado que fica.",
  },
  {
    title: "Qualidade de vida",
    text: "Mais disposição, força e saúde no dia a dia. Treinar bem é cuidar de você por muitos anos.",
  },
];

const steps = [
  { title: "Você me chama no WhatsApp", text: "Use qualquer botão do site e me conte o seu objetivo." },
  { title: "Conversamos sobre a sua realidade", text: "Rotina, histórico de treino e o que você quer conquistar." },
  { title: "Você recebe o seu plano", text: "Um treino montado sob medida, online ou presencial." },
  { title: "Ajustamos juntos", text: "A cada fase, revisamos o caminho conforme a sua evolução." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="px-5 pb-20 pt-10 sm:px-8 lg:pb-28 lg:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <Reveal as="p" className="text-lg text-steel">
              Henrique, personal trainer e atleta de fisiculturismo
            </Reveal>
            <h1 className="mt-4 font-display text-[clamp(3.5rem,11vw,8.5rem)] font-bold leading-[0.88] tracking-[-0.02em] text-iron">
              <Reveal as="span" variant="mask" delay={100} className="block">
                De 48 kg
              </Reveal>
              <Reveal as="span" variant="mask" delay={260} className="block">
                a 100 kg.
              </Reveal>
            </h1>
            <Reveal as="p" delay={450} className="mt-5 font-display text-3xl font-semibold text-iron sm:text-4xl">
              Agora o plano é o seu.
            </Reveal>

            <div className="mt-10 max-w-xl">
              <WeightScale />
            </div>

            <Reveal as="p" delay={700} className="mt-8 max-w-xl text-lg leading-relaxed text-steel">
              Treino planejado para ganhar massa muscular, perder gordura ou ter mais qualidade de vida, com quem
              construiu o próprio físico e subiu aos palcos do fisiculturismo.
            </Reveal>
            <Reveal delay={850} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappLink()}>
                <WhatsAppIcon className="h-5 w-5" />
                Começar pelo WhatsApp
              </ButtonLink>
              <ButtonLink href="/sobre" variant="outline">
                Conhecer minha história
              </ButtonLink>
            </Reveal>
          </div>

          <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Reveal variant="image" delay={200} className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-chalk-deep">
              <Image
                src="/images/henrique-barra-retrato.jpg"
                alt="Henrique fazendo barra ao ar livre ao pôr do sol"
                fill
                quality={90}
                preload
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover object-center"
              />
            </Reveal>
            <Reveal
              as="figcaption"
              delay={1000}
              className="absolute -bottom-5 left-5 border-2 border-iron bg-chalk px-4 py-3 sm:left-auto sm:right-6"
            >
              <span className="block font-display text-2xl font-bold leading-none text-iron">Bodybuilder</span>
              <span className="mt-1 block text-sm text-steel">Atleta de fisiculturismo</span>
            </Reveal>
          </figure>
        </div>
      </section>

      <Marquee />

      {/* CONSULTORIA */}
      <section id="consultoria" className="border-t-4 border-medal bg-iron px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            tone="light"
            title="Escolha como quer treinar"
            description="Online, de qualquer lugar, ou presencial na Zona Norte de São Paulo. Nos dois formatos o plano é feito para você e eu acompanho de perto."
          />

          <div className="mt-14 grid border-y border-chalk/15 lg:grid-cols-2">
            {plans.map((plan, i) => (
              <Reveal
                as="article"
                key={plan.name}
                delay={i * 150}
                className={`flex flex-col py-10 lg:py-12 ${
                  i === 0 ? "border-b border-chalk/15 lg:border-b-0 lg:border-r lg:pr-12" : "lg:pl-12"
                }`}
              >
                <h3 className="font-display text-4xl font-bold text-chalk">{plan.name}</h3>
                <p className="mt-2 text-lg text-chalk/70">{plan.tagline}</p>
                {plan.area && (
                  <p className="mt-4 inline-flex items-center gap-2 font-semibold text-medal-light">
                    <MapPinIcon className="h-5 w-5 shrink-0" />
                    {plan.area}
                  </p>
                )}
                <ul className="mt-8 flex-1 space-y-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-chalk">
                      <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-medal-light" />
                      {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={whatsappLink(plan.message)} variant="medal" className="mt-10 self-start">
                  <WhatsAppIcon className="h-5 w-5" />
                  {plan.cta}
                </ButtonLink>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OBJETIVOS */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            title="Para quem é"
            description="Transformar o corpo vai muito além de levantar peso. É constância, paciência e conhecimento aplicados ao seu objetivo."
          />
          <ul className="border-t border-iron/15">
            {goals.map((goal, i) => (
              <Reveal
                as="li"
                key={goal.title}
                delay={i * 120}
                className="grid gap-2 border-b border-iron/15 py-7 sm:grid-cols-[1fr_1.3fr] sm:gap-8"
              >
                <h3 className="font-display text-3xl font-bold leading-tight text-iron">{goal.title}</h3>
                <p className="leading-relaxed text-steel">{goal.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-iron px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading tone="light" title="Como começar" />
          <ol className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 130} className="border-t border-chalk/20 pt-6">
                <span className="font-display text-6xl font-bold leading-none text-medal tabular-nums">{i + 1}</span>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-chalk">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-chalk/70">{step.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-14">
            <ButtonLink href={whatsappLink()} variant="medal">
              <WhatsAppIcon className="h-5 w-5" />
              Chamar no WhatsApp
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* GALERIA */}
      <section id="galeria" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Da academia ao palco"
            description="Anos de treino, disciplina e competição registrados em fotos."
          />
          <Reveal className="mt-12">
            <ImageCarousel slides={gallery} />
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
