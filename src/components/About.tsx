import { Eye, Handshake, ReceiptEuro, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import fabioPascoa from '../assets/fabio-pascoa.webp';
import { differentiators, person } from '../config/content';
import { contact, site } from '../config/site';
import Reveal from './ui/Reveal';
import { Container, SectionHeading } from './ui/Section';

const icons: Record<string, LucideIcon> = {
  eye: Eye,
  shieldCheck: ShieldCheck,
  receipt: ReceiptEuro,
  handshake: Handshake,
};

export default function About() {
  return (
    <section
      id="sobre"
      className="border-y border-white/10 bg-white/[0.04] lg:border-white/5 lg:bg-black/40 py-16 sm:py-24 lg:py-32"
    >
      <Container>
        {/* Telemóvel: título, fotografia, resto. A partir de lg a fotografia ocupa a coluna esquerda. */}
        <div className="grid gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8 xl:gap-x-20">
          <SectionHeading
            align="left"
            kicker="Sobre a Brivon"
            title="Quem está por trás"
            subtitle={`A ${site.name} faz sites para negócios que não têm tempo para pensar em sites. Envia-nos o essencial por WhatsApp, tratamos do resto e só publicamos quando estiver satisfeito.`}
            className="lg:col-start-2"
          />

          <Reveal className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <figure className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] lg:max-w-none">
              <img
                src={fabioPascoa}
                alt={`${person.name}, da ${site.name}`}
                width={1100}
                height={1100}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
              <figcaption className="p-6 sm:p-7">
                <span className="block font-display text-2xl font-bold text-white">{person.name}</span>
                <span className="mt-1.5 block text-pretty leading-relaxed text-zinc-300">{person.role}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <Reveal delay={0.12}>
              <p className="max-w-2xl text-pretty leading-relaxed text-zinc-400">
                Criamos sites para negócios de todo o país, à distância, e fala sempre diretamente com quem faz o seu
                site.
              </p>
              <p className="mt-3 text-sm text-zinc-400">
                {contact.location} · {contact.hours}
              </p>
            </Reveal>

            {/* Telemóvel: um só bloco com linhas (ícone à esquerda); a partir de sm, 4 cartões em grelha. */}
            <div className="mt-8 grid divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] sm:grid-cols-2 sm:gap-5 sm:divide-y-0 sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent">
              {differentiators.map((item, index) => {
                const Icon = icons[item.icon];
                return (
                  <Reveal key={item.title} delay={index * 0.08}>
                    <div className="flex h-full gap-4 p-5 transition-colors sm:block sm:rounded-2xl sm:border sm:border-white/10 sm:bg-white/[0.03] sm:p-6 sm:hover:border-brand-orange/25">
                      <Icon className="mt-0.5 h-6 w-6 shrink-0 text-brand-orange sm:mb-4 sm:mt-0" />
                      <div>
                        <h3 className="text-base font-bold leading-snug">{item.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400 sm:mt-2">{item.body}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
