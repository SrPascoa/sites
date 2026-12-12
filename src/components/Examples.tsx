import { ExternalLink, Globe, MonitorSmartphone } from 'lucide-react';
import { examples, testimonials } from '../config/content';
import { whatsappUrl } from '../config/site';
import { ClinicaDesktop, ObrasDesktop, RestauranteDesktop } from './ExampleSites';
import { ButtonLink } from './ui/Button';
import Reveal from './ui/Reveal';
import { Section, SectionHeading } from './ui/Section';
import CardGrid from './ui/CardGrid';
import { AccordionRow } from './ui/Accordion';
import { useIsPhone } from './ui/useMediaQuery';

const previews = { restaurante: RestauranteDesktop, clinica: ClinicaDesktop, obras: ObrasDesktop };

type Example = (typeof examples)[number];

/** Site fictício do setor; não aparece quando já há o `url` de um site real. */
function ExamplePreview({ item, className }: { item: Example; className: string }) {
  if (!item.preview || item.url) return null;
  const Preview = previews[item.preview];
  return (
    <div
      role="img"
      aria-label={`Exemplo de site para o setor ${item.sector}, com um negócio fictício`}
      className={`select-none overflow-hidden ring-1 ring-inset ring-white/15 ${className}`}
    >
      <div className="relative aspect-[16/10] @container">
        <Preview />
      </div>
    </div>
  );
}

function Features({ items, className }: { items: readonly string[]; className: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((feature) => (
        <li
          key={feature}
          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300"
        >
          {feature}
        </li>
      ))}
    </ul>
  );
}

function SiteLink({ url }: { url?: string }) {
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange hover:underline"
    >
      Ver o site
      <ExternalLink className="h-4 w-4" />
    </a>
  );
}

/**
 * Exemplos por setor. Enquanto não houver sites de clientes com `url`, o texto
 * apresenta-os como estruturas tipo — nunca como clientes.
 */
export default function Examples() {
  const isPhone = useIsPhone();
  const hasRealSites = examples.some((item) => item.url);

  return (
    <Section id="exemplos" muted>
      <SectionHeading
        kicker={hasRealSites ? 'Portefólio' : 'Exemplos por setor'}
        icon={MonitorSmartphone}
        title="Cada setor tem o seu objetivo."
        titleAccent="O site é desenhado para ele"
        subtitle={
          hasRealSites
            ? 'Sites reais de clientes, no ar e a receber pedidos.'
            : 'Um restaurante quer reservas, uma clínica quer marcações, uma obra quer pedidos de orçamento. É por aí que começamos.'
        }
      />

      {isPhone ? (
        <Reveal className="mt-7 space-y-3">
          {examples.map((item) => (
            <AccordionRow
              key={item.title}
              variant="card"
              title={item.sector}
              meta={item.title}
              leading={
                item.preview &&
                !item.url && (
                  <span aria-hidden="true" className="block w-28 shrink-0 max-[22rem]:w-16">
                    <ExamplePreview item={item} className="rounded-lg" />
                  </span>
                )
              }
            >
              <ExamplePreview item={item} className="mb-4 rounded-xl" />
              <p className="text-pretty leading-relaxed text-zinc-300">{item.body}</p>
              <Features items={item.features} className="mt-4" />
              <SiteLink url={item.url} />
            </AccordionRow>
          ))}
        </Reveal>
      ) : (
        <CardGrid label="Exemplos por setor" className="mt-14 lg:mt-20">
          {examples.map((item) => (
            <article
              key={item.title}
              className="feature-card flex h-full flex-col py-7 sm:rounded-3xl sm:border sm:border-white/10 sm:bg-white/[0.03] sm:p-8"
            >
              <ExamplePreview item={item} className="-mx-4 -mt-4 mb-7 rounded-2xl" />

              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">
                <Globe className="h-4 w-4" />
                {item.sector}
              </div>

              <h3 className="mt-3 text-balance sm:mt-5 text-xl font-bold leading-snug lg:text-2xl">{item.title}</h3>
              <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-zinc-400">{item.body}</p>

              <Features items={item.features} className="mt-7 border-t border-white/10 pt-6" />

              <SiteLink url={item.url} />
            </article>
          ))}
        </CardGrid>
      )}

      {!hasRealSites && (
        <p className="mt-6 text-center text-xs text-zinc-400 sm:mt-8">
          Sites de exemplo desenhados por nós, com negócios fictícios e fotografias ilustrativas. Não são trabalhos de
          clientes.
        </p>
      )}

      <Reveal delay={0.15}>
        <div className="mt-6 text-center sm:mt-14">
          <ButtonLink
            href={whatsappUrl('Olá! Gostava de ver como ficaria o site do meu negócio.')}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            className="w-full sm:w-auto"
          >
            Quero ver como ficava o meu
          </ButtonLink>
        </div>
      </Reveal>

      {testimonials.length > 0 && (
        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.author} delay={index * 0.1}>
              <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-8">
                <span aria-hidden="true" className="font-display text-5xl leading-none text-brand-orange/40">
                  &ldquo;
                </span>
                <blockquote className="mt-3 flex-1 text-pretty leading-relaxed text-zinc-300">{item.quote}</blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-semibold text-zinc-100">{item.author}</p>
                  <p className="mt-0.5 text-sm text-zinc-500">{item.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  );
}
