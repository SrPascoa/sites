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
    <section id="topo" className="relative overflow-hidden pb-10 pt-6 sm:pb-20 sm:pt-14 lg:pb-28 lg:pt-12 2xl:pt-16">
      {/* Uma só luz, atrás dos ecrãs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_50%_at_50%_60%,rgba(242,113,28,0.16),transparent)] lg:bg-[radial-gradient(ellipse_40%_45%_at_72%_36%,rgba(242,113,28,0.18),transparent)]"
      />

      <Container>
        {/* Até 1024px a ordem é texto, ecrãs e garantias; a partir daí os ecrãs ocupam a coluna direita. */}
        <div className="grid items-center gap-y-7 sm:gap-y-9 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-x-10 lg:gap-y-7 xl:gap-x-12">
          <div className="text-center @container lg:self-end lg:text-left">
            {/* A partir de 1024px o corpo do título acompanha a coluna (cqw): duas linhas que a preenchem, sem quebrar. */}
            <Reveal immediate delay={0.08}>
              <h1 className="text-balance font-display text-[2.125rem] font-bold leading-[1.08] tracking-tight min-[400px]:text-4xl sm:text-5xl lg:whitespace-nowrap lg:text-[7.5cqw] lg:leading-[1.1]">
                {hero.title}
                <br />
                <span className="text-gradient">{hero.titleAccent}</span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.16}>
              <p className="mx-auto mt-5 max-w-2xl text-pretty text-[1.0625rem] leading-relaxed text-zinc-300 sm:text-xl lg:mx-0 lg:mt-6 lg:text-lg 2xl:text-xl 2xl:leading-relaxed">
                {hero.subtitle} <strong className="mt-1.5 block font-semibold text-white">{hero.promise}</strong>
              </p>
            </Reveal>

            <Reveal immediate delay={0.24}>
              <div className="mt-6 flex flex-col items-center sm:mt-8 justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">
                <ButtonLink
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="lg"
                  className="w-full whitespace-nowrap sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Pedir o meu site
                </ButtonLink>
                <ButtonLink href="#planos" variant="secondary" size="lg" className="w-full whitespace-nowrap sm:w-auto">
                  Ver preços
                  <ArrowRight className="h-5 w-5" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <Reveal immediate delay={0.2} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <HeroVisual />
          </Reveal>

          <Reveal immediate delay={0.32} className="lg:self-start">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 max-sm:mx-auto max-sm:w-fit max-sm:flex-col max-sm:items-start max-sm:gap-y-1.5 lg:justify-start lg:gap-x-3 lg:max-xl:flex-col lg:max-xl:items-start">
              {proofPoints.map((point) => (
                <li key={point} className="flex items-center gap-1.5 text-[0.8125rem] text-zinc-400 sm:gap-2 sm:text-sm lg:gap-1.5 lg:text-[0.8125rem] xl:max-2xl:text-xs">
                  <CircleCheckBig className="h-4 w-4 shrink-0 text-brand-orange/80" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Barra de métricas */}
        <Reveal immediate delay={0.4}>
          <dl className="relative mt-8 grid sm:mt-14 grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:mt-20 lg:grid-cols-4">
            <BorderBeam size={320} duration={16} colorFrom="var(--color-brand-blue)" colorTo="var(--color-brand-deep)" />
            {heroStats.map((stat) => (
              <div key={stat.label} className="bg-zinc-950/80 px-3 py-5 text-center backdrop-blur-sm min-[360px]:px-5 sm:px-6 sm:py-10">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <CountUp
                    to={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    className="block font-display text-[1.75rem] font-bold tracking-tight text-brand-orange min-[360px]:text-3xl sm:text-4xl lg:text-5xl"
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
