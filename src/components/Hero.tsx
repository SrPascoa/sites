import { ArrowRight, CircleCheckBig } from 'lucide-react';
import { hero, heroStats } from '../config/content';
import { whatsappUrl } from '../config/site';
import BorderBeam from './ui/BorderBeam';
import { ButtonLink } from './ui/Button';
import CountUp from './ui/CountUp';
import HeroVisual from './HeroVisual';
import Reveal from './ui/Reveal';
import { Container } from './ui/Section';
import { WhatsAppIcon } from './ui/icons';

const proofPoints = ['Vê o site antes de aprovar', 'Domínio sempre em seu nome', 'Textos escritos por nós'];

export default function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden pb-10 sm:pb-20 sm:pt-14 lg:pb-[clamp(4rem,8svh,7rem)] lg:pt-[clamp(0.75rem,3svh,4rem)]">
      {/* Uma só luz, atrás dos ecrãs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_50%_at_50%_60%,rgba(242,113,28,0.16),transparent)] lg:bg-[radial-gradient(ellipse_40%_45%_at_72%_36%,rgba(242,113,28,0.18),transparent)]"
      />

      <Container>
        {/*
          Telemóvel: este bloco mede exatamente o que sobra do ecrã por baixo do cabeçalho e mostra tudo sem
          cortes — título, ecrãs, texto, botões e garantias. Os ecrãs do exemplo encolhem ou crescem para caber.
          `svh` (e não `dvh`) conta com as barras do navegador abertas e não salta durante o scroll. Os 29rem
          são o mínimo legível: abaixo disso a página desliza, em vez de sobrepor texto.
          Nos ecrãs muito baixos (≤ 32rem) apertam-se os espaços e saem os vistos das garantias, não o texto.
          O bloco de texto desfaz-se com `contents` e cada parte toma o seu lugar com `order`.
          Tablet: texto, ecrãs e garantias. A partir de 1024px os ecrãs ocupam a coluna direita.
        */}
        <div className="max-sm:h-[max(calc(100svh-var(--header-h)-1px),29rem)] max-sm:[container-type:size]">
          <div className="grid items-center gap-y-3 max-sm:flex max-sm:h-full max-sm:flex-col max-sm:items-stretch max-sm:justify-between max-sm:pb-4 max-sm:pt-2 [@container(max-height:32rem)]:gap-y-2 [@container(max-height:32rem)]:pb-2 [@container(max-height:32rem)]:pt-1 sm:gap-y-9 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-x-10 lg:gap-y-[clamp(0.75rem,2.5svh,1.75rem)] xl:gap-x-12">
            <div className="text-center @container max-sm:contents lg:self-end lg:text-left">
              {/* Telemóvel: duas linhas à largura do ecrã; nos mais altos, a frase cresce para duas linhas e a oferta fica inteira numa só, por baixo. */}
              {/* A partir de 1024px o corpo do título acompanha a coluna (cqw): duas linhas que a preenchem, sem quebrar. */}
              <Reveal immediate delay={0.08} className="max-sm:order-1 max-sm:text-center">
                <h1 className="text-balance font-display text-[min(calc((100vw-2.5rem)/13.6),2.5rem)] font-bold leading-[1.12] tracking-tight [@container(min-height:43rem)]:text-[min(11.6vw,3.25rem)] [@container(min-height:43rem)]:leading-[1.04] sm:text-5xl sm:leading-[1.08] lg:text-[min(7.5cqw,6.5svh)] lg:leading-[1.1]">
                  {hero.title}
                  <br />
                  <span className="text-gradient tracking-tight [@container(min-height:43rem)]:whitespace-nowrap [@container(min-height:43rem)]:text-[min(calc((100vw-2.5rem)/13.4),2rem)]">
                    {hero.titleAccent}
                  </span>
                </h1>
              </Reveal>

              <Reveal immediate delay={0.16} className="max-sm:order-3 max-sm:text-center">
                <p className="mx-auto max-w-2xl text-pretty text-sm leading-snug text-zinc-300 [@container(min-height:43rem)]:text-base sm:mt-5 sm:text-xl sm:leading-relaxed lg:mx-0 lg:mt-[clamp(0.75rem,2svh,1.5rem)] lg:text-[clamp(1rem,2.5svh,1.125rem)] lg:leading-normal 2xl:text-xl 2xl:leading-relaxed">
                  {hero.subtitle} <strong className="mt-1 block sm:mt-1.5 font-semibold text-white">{hero.promise}</strong>
                </p>
              </Reveal>

              <Reveal immediate delay={0.24} className="max-sm:order-4">
                <div className="flex items-center justify-center gap-2.5 sm:mt-8 sm:gap-4 lg:mt-[clamp(1rem,3svh,2rem)] lg:flex-wrap lg:justify-start">
                  <ButtonLink
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="lg"
                    className="whitespace-nowrap max-sm:flex-1 max-sm:px-3 max-sm:py-3 max-[359px]:text-sm"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Pedir o meu site
                  </ButtonLink>
                  <ButtonLink
                    href="#planos"
                    variant="secondary"
                    size="lg"
                    className="whitespace-nowrap max-sm:px-5 max-sm:py-3 max-[359px]:px-4 max-[359px]:text-sm"
                  >
                    Ver preços
                    <ArrowRight className="h-5 w-5 max-sm:hidden" />
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            <Reveal immediate delay={0.2} className="max-sm:order-2 max-sm:flex max-sm:max-h-[calc(57.7vw+5rem)] max-sm:min-h-0 max-sm:flex-1 max-sm:flex-col lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <HeroVisual />
            </Reveal>

            <Reveal immediate delay={0.32} className="max-sm:order-5 lg:self-start">
              <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 max-sm:grid max-sm:grid-cols-3 max-sm:items-start max-sm:gap-x-2 lg:justify-start lg:gap-x-3">
                {proofPoints.map((point) => (
                  <li key={point} className="flex items-center gap-1.5 text-[0.8125rem] text-zinc-400 max-sm:flex-col max-sm:gap-1 max-sm:text-balance max-sm:text-center max-sm:text-xs max-sm:leading-tight sm:gap-2 sm:text-sm lg:gap-1.5 lg:text-[0.8125rem] xl:max-2xl:text-xs">
                    <CircleCheckBig className="h-4 w-4 shrink-0 text-brand-orange/80 [@container(max-height:32rem)]:hidden" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Barra de métricas */}
        <Reveal immediate delay={0.4}>
          <dl className="relative mt-8 grid sm:mt-14 grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:mt-[clamp(1rem,4svh,5rem)] lg:grid-cols-4">
            <BorderBeam size={320} duration={16} colorFrom="var(--color-brand-blue)" colorTo="var(--color-brand-deep)" />
            {heroStats.map((stat) => (
              <div key={stat.label} className="bg-zinc-950/80 px-3 py-5 text-center backdrop-blur-sm min-[360px]:px-5 sm:px-6 sm:py-10 lg:py-[clamp(0.75rem,2.6svh,2.5rem)]">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <CountUp
                    to={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    className="block font-display text-[1.75rem] font-bold tracking-tight text-brand-orange min-[360px]:text-3xl sm:text-4xl lg:text-[clamp(2rem,5svh,3rem)]"
                  />
                  <span className="mt-1.5 block text-xs sm:mt-2.5 leading-snug text-zinc-400 sm:text-sm">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
