import { Eye, Handshake, ReceiptEuro, ShieldCheck, UserRound } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import fabioPascoa from '../assets/fabio-pascoa.webp';
import { differentiators, person } from '../config/content';
import { contact, site } from '../config/site';
import Reveal from './ui/Reveal';
import { Container, SectionHeading, mutedBand } from './ui/Section';
import { useIsPhone } from './ui/useMediaQuery';

const icons: Record<string, LucideIcon> = {
  eye: Eye,
  shieldCheck: ShieldCheck,
  receipt: ReceiptEuro,
  handshake: Handshake,
};

export default function About() {
  const isPhone = useIsPhone();

  return (
    <section id="sobre" className={`${mutedBand} py-12 sm:py-24 lg:py-32`}>
      <Container>
        {/* Telemóvel: título, fotografia, resto. A partir de lg a fotografia ocupa a coluna esquerda. */}
        <div className="grid gap-6 sm:gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8 xl:gap-x-20">
          <SectionHeading
            align="left"
            kicker="Sobre a Brivon"
            icon={UserRound}
            title="Quem está por trás"
            subtitle={`A ${site.name} faz sites para negócios que não têm tempo para pensar em sites. Envia-nos o essencial por WhatsApp, tratamos do resto e só publicamos quando estiver satisfeito.`}
            className="lg:col-start-2"
          />

          <Reveal className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <figure className="mx-auto w-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] max-sm:flex max-sm:items-center sm:max-w-md lg:max-w-none">
              <img
                src={fabioPascoa}
                alt={`${person.name}, da ${site.name}`}
                width={1100}
                height={1100}
                loading="lazy"
                className="aspect-square w-full object-cover max-sm:w-[8.5rem] max-sm:shrink-0"
              />
              <figcaption className="p-4 sm:p-7">
                <span className="block font-display text-xl font-bold text-white sm:text-2xl">{person.name}</span>
                <span className="mt-1 block text-pretty text-sm leading-snug text-zinc-300 sm:mt-1.5 sm:text-base sm:leading-relaxed">
                  {person.role}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <Reveal delay={0.12}>
              <p className="max-w-2xl text-pretty leading-relaxed text-zinc-400">
                Criamos sites para negócios de todo o país, à distância, e fala sempre diretamente com quem faz o seu
                site.
              </p>
              <p className="mt-3 text-sm text-zinc-400 max-sm:hidden">
                {contact.location} · {contact.hours}
              </p>
            </Reveal>

            {isPhone ? (
              <Reveal className="mt-5 grid grid-cols-2 gap-3">
                {differentiators.map((item) => {
                  const Icon = icons[item.icon];
                  return (
                    <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                      <Icon className="size-6 text-brand-orange" />
                      <h3 className="mt-3 font-sans text-[0.9375rem] font-semibold leading-snug">{item.title}</h3>
                      <p className="mt-1.5 text-[0.8125rem] leading-snug text-zinc-300">{item.body}</p>
                    </div>
                  );
                })}
              </Reveal>
            ) : (
              <div className="mt-8 grid grid-cols-2 gap-5">
                {differentiators.map((item, index) => {
                  const Icon = icons[item.icon];
                  return (
                    <Reveal key={item.title} delay={index * 0.08}>
                      <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-brand-orange/25">
                        <Icon className="mb-4 h-6 w-6 text-brand-orange" />
                        <h3 className="text-base font-bold leading-snug">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.body}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
