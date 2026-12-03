import Image from "next/image";
import { CtaBanner } from "@/components/cta-banner";
import {
  ArrowIcon,
  CheckIcon,
  DumbbellIcon,
  FlameIcon,
  GlobeIcon,
  HeartIcon,
  MapPinIcon,
  UserIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { ImageCarousel } from "@/components/image-carousel";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { gallery } from "@/lib/gallery";
import { whatsappLink, whatsappMessages } from "@/lib/site";

const stats = [
  { value: "48→100", unit: "kg", label: "de transformação" },
  { value: "Atleta", unit: "", label: "de fisiculturismo" },
  { value: "2", unit: "", label: "formatos de acompanhamento" },
];

const marqueeWords = ["Hipertrofia", "Emagrecimento", "Qualidade de vida", "Constância", "Disciplina", "Evolução"];

const plans = [
  {
    icon: GlobeIcon,
    name: "Consultoria Online",
    tagline: "Treine onde estiver, com o meu acompanhamento",
    message: whatsappMessages.online,
    area: "",
    features: [
      "Treino 100% personalizado para o seu objetivo",
      "Ajustes periódicos conforme a sua evolução",
      "Suporte direto comigo pelo WhatsApp",
      "Liberdade para treinar no seu horário",
    ],
  },
  {
    icon: UserIcon,
    name: "Acompanhamento Presencial",
    tagline: "Lado a lado com você, em cada série",
    message: whatsappMessages.presencial,
    area: "Atendimento exclusivo na Zona Norte de São Paulo",
    features: [
      "Acompanhamento individual durante o treino",
      "Correção de execução e postura em tempo real",
      "Progressão de carga planejada e segura",
      "Motivação e cobrança na medida certa",
    ],
  },
];

const goals = [
  {
    icon: DumbbellIcon,
    title: "Ganhar massa muscular",
    text: "Estratégia de treino focada em hipertrofia, com progressão inteligente para você construir o seu físico etapa por etapa.",
  },
  {
    icon: FlameIcon,
    title: "Perder gordura",
    text: "Um plano que encaixa na sua rotina para secar com consistência — sem fórmulas mágicas, com resultado que fica.",
  },
  {
    icon: HeartIcon,
    title: "Qualidade de vida",
    text: "Mais disposição, força e saúde no dia a dia. Treinar bem é cuidar de você por muitos anos.",
  },
];

const steps = [
  { title: "Me chama no WhatsApp", text: "Clique em qualquer botão do site e me conte o seu objetivo." },
  { title: "Entendemos sua realidade", text: "Conversamos sobre rotina, histórico e o que você quer conquistar." },
  { title: "Receba o seu plano", text: "Você recebe um treino montado sob medida, online ou presencial." },
  { title: "Evolua com acompanhamento", text: "Ajustamos o caminho juntos, a cada fase da sua evolução." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-gold-100 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold-700">
              <span className="h-2 w-2 rounded-full bg-gold-500" />
              Consultoria online e presencial
            </p>
            <h1 className="mt-7 font-display text-5xl font-semibold uppercase leading-[0.98] tracking-wide text-ink sm:text-6xl lg:text-7xl">
              Cada evolução começa com <span className="text-gold-gradient">uma decisão</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
              Treino planejado para você ganhar massa muscular, perder gordura ou conquistar mais qualidade de vida —
              com o acompanhamento de quem saiu dos 48 kg aos 100 kg e subiu aos palcos do fisiculturismo.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href={whatsappLink()}>
                <WhatsAppIcon className="h-5 w-5" />
                Quero começar agora
              </ButtonLink>
              <ButtonLink href="/sobre" variant="outline">
                Conheça minha história
                <ArrowIcon className="h-4 w-4" />
              </ButtonLink>
            </div>

            <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-gold-200 pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-2xl font-semibold uppercase text-ink sm:text-3xl">
                    {s.value}
                    {s.unit && <span className="ml-1 text-base text-gold-600">{s.unit}</span>}
                  </dd>
                  <dd className="mt-1 text-[0.65rem] uppercase leading-snug tracking-wide text-ink-soft sm:text-sm sm:tracking-[0.14em]">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-3 translate-x-2 translate-y-4 rounded-t-full sm:translate-x-5 sm:translate-y-5 rounded-b-[2.5rem] border-2 border-gold-400" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2.5rem] bg-gold-100 shadow-2xl shadow-gold-700/20">
              <Image
                src="/images/henrique-barra-retrato.jpg"
                alt="Henrique treinando barra ao ar livre ao pôr do sol"
                fill
                quality={90}
                preload
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-6 -left-2 rounded-2xl border border-gold-200 bg-white px-5 py-4 shadow-xl sm:-left-8">
              <p className="font-display text-sm uppercase tracking-[0.18em] text-gold-600">Atleta</p>
              <p className="font-display text-xl font-semibold uppercase text-ink">Bodybuilder</p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-gold-300 bg-ink py-5" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
          {[...marqueeWords, ...marqueeWords, ...marqueeWords, ...marqueeWords].map((word, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-xl uppercase tracking-[0.2em] text-white">
              {word}
              <span className="text-gold-400">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* CONSULTORIA */}
      <section id="consultoria" className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            align="center"
            eyebrow="Consultoria"
            title={
              <>
                Escolha como quer <span className="text-gold-gradient">evoluir</span>
              </>
            }
            description="Online para qualquer lugar ou presencial na Zona Norte de São Paulo — o compromisso é o mesmo: um plano feito para você, com acompanhamento de perto e foco total no seu resultado."
          />

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-gold-200 bg-ivory p-8 transition duration-300 hover:-translate-y-1 hover:border-gold-400 hover:shadow-2xl hover:shadow-gold-500/15 sm:p-10"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300" />
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-gold-400">
                  <plan.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-7 font-display text-3xl font-semibold uppercase tracking-wide text-ink">{plan.name}</h3>
                <p className="mt-2 text-ink-soft">{plan.tagline}</p>
                {plan.area && (
                  <p className="mt-5 inline-flex items-center gap-2 self-start rounded-full border border-gold-300 bg-gold-50 px-4 py-2 text-sm font-semibold text-gold-700">
                    <MapPinIcon className="h-4 w-4 shrink-0" />
                    {plan.area}
                  </p>
                )}
                <ul className="mt-8 flex-1 space-y-4">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-ink">{f}</span>
                    </li>
                  ))}
                </ul>
                <ButtonLink href={whatsappLink(plan.message)} className="mt-10 w-full">
                  <WhatsAppIcon className="h-5 w-5" />
                  Quero saber mais
                </ButtonLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OBJETIVOS */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Para quem é"
              title={
                <>
                  Seu objetivo, <span className="text-gold-gradient">meu plano</span>
                </>
              }
            />
            <p className="max-w-md text-ink-soft lg:text-right">
              Transformar o corpo vai muito além de levantar pesos. É sobre constância, paciência e conhecimento.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {goals.map((goal, i) => (
              <article key={goal.title} className="relative rounded-3xl border border-gold-200 bg-white p-8">
                <span className="absolute right-7 top-6 font-display text-5xl font-bold text-gold-100">0{i + 1}</span>
                <goal.icon className="h-10 w-10 text-gold-500" />
                <h3 className="mt-6 font-display text-2xl font-semibold uppercase tracking-wide">{goal.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{goal.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-ink px-5 py-20 text-white sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-gold-400">
              <span className="h-px w-8 bg-gold-400" />
              Como funciona
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold uppercase leading-[1.05] tracking-wide sm:text-5xl">
              Do primeiro contato ao <span className="text-gold-gradient">resultado</span>
            </h2>
          </div>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="relative border-t border-gold-500/40 pt-8">
                <span className="absolute -top-px left-0 h-px w-12 bg-gold-400" />
                <span className="font-display text-sm tracking-[0.3em] text-gold-400">PASSO 0{i + 1}</span>
                <h3 className="mt-3 font-display text-2xl uppercase tracking-wide">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14">
            <ButtonLink href={whatsappLink()}>
              <WhatsAppIcon className="h-5 w-5" />
              Dar o primeiro passo
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* GALERIA */}
      <section id="galeria" className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Galeria"
            title={
              <>
                Por trás da <span className="text-gold-gradient">evolução</span>
              </>
            }
            description="Anos de dedicação, disciplina e muito treino — da academia aos palcos."
          />
          <div className="mt-12">
            <ImageCarousel slides={gallery} />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
