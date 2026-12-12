import { useId, useState } from 'react';
import { Check, ChevronDown, Tag } from 'lucide-react';
import { plans, pricingNote, pricingTerms } from '../config/content';
import { whatsappUrl } from '../config/site';
import { AccordionRow, Collapse } from './ui/Accordion';
import BorderBeam from './ui/BorderBeam';
import { ButtonLink } from './ui/Button';
import Reveal from './ui/Reveal';
import { Section, SectionHeading } from './ui/Section';
import CardGrid from './ui/CardGrid';
import { useIsPhone } from './ui/useMediaQuery';

/** Lista do que o plano inclui. No telemóvel abre ao toque; o preço e o botão ficam sempre à vista. */
function PlanFeatures({ features, highlighted }: { features: readonly string[]; highlighted: boolean }) {
  const isPhone = useIsPhone();
  const [open, setOpen] = useState(false);
  const id = useId();

  const list = (
    <ul className="grid gap-x-6 gap-y-2.5 max-sm:pb-4 max-sm:pt-1 sm:max-lg:grid-cols-2">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3 text-sm leading-snug text-zinc-300">
          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${highlighted ? 'text-brand-orange' : 'text-brand-blue'}`} />
          {feature}
        </li>
      ))}
    </ul>
  );

  if (!isPhone) return <div className="mt-5 flex-1 border-t border-white/10 pt-5">{list}</div>;

  return (
    <div className="mt-3 border-t border-white/10">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={id}
        className="flex min-h-11 w-full items-center justify-between gap-4 text-left text-sm font-semibold text-zinc-200 focus-visible:outline-2 focus-visible:outline-brand-orange"
      >
        O que inclui
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-brand-orange transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <Collapse open={open} id={id}>
        {list}
      </Collapse>
    </div>
  );
}

export default function Pricing() {
  const isPhone = useIsPhone();

  return (
    <Section id="planos">
      <SectionHeading
        kicker="Preços"
        icon={Tag}
        tone="orange"
        title="Só paga depois"
        titleAccent="de aprovar o site"
        subtitle="Preço fechado, com o primeiro ano de domínio, alojamento e segurança incluído. Paga 50% quando aprova o site e 50% quando ele está no ar."
      />

      {/*
        Telemóvel e tablet: planos empilhados, numa coluna de leitura confortável.
        Computador: largura limitada, para as caixas não ficarem maiores do que o texto pede.
      */}
      <CardGrid label="Planos" className="mx-auto mt-7 max-w-xl sm:mt-12 lg:mt-16 lg:max-w-6xl">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`relative flex flex-col rounded-2xl border p-4 sm:rounded-3xl sm:p-6 lg:px-5 xl:px-6 ${
              plan.highlighted
                ? 'border-brand-orange/40 bg-gradient-to-b from-brand-orange/10 to-transparent glow-orange-sm lg:-mt-3 lg:h-[calc(100%+1.5rem)] lg:py-9'
                : 'h-full border-white/10 bg-white/[0.03]'
            }`}
          >
            {plan.highlighted && <BorderBeam size={260} duration={10} borderWidth={2} />}

            {/* Telemóvel: nome e preço na mesma linha, descrição por baixo. Nos outros ecrãs, preço depois da descrição. */}
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 sm:contents">
              <h3 className="font-display text-base font-bold uppercase tracking-wide text-zinc-300 sm:text-lg">
                {plan.name}
              </h3>
              <p className="flex items-baseline gap-1 sm:order-1 sm:mt-4">
                <span
                  className={`font-display font-bold tracking-tight ${
                    plan.period ? 'text-3xl sm:text-4xl' : 'whitespace-nowrap text-lg leading-9 sm:text-3xl sm:leading-10'
                  }`}
                >
                  {plan.price}
                </span>
                {plan.period && <span className="text-zinc-500 max-sm:text-sm">{plan.period}</span>}
              </p>
            </div>
            {/* Altura mínima em linhas: mantém os preços alinhados entre as três caixas. */}
            <p className="mt-1 text-pretty text-sm leading-snug text-zinc-400 sm:mt-2 sm:leading-relaxed lg:min-h-[3lh] xl:min-h-[2lh]">
              {plan.pitch}
            </p>

            <div className="mt-2 text-sm sm:order-2">
              <p className="font-medium text-zinc-200">{plan.included}</p>
              <p className="text-zinc-400 sm:mt-1">{plan.renewal}</p>
            </div>

            <div className="flex flex-col sm:order-3 sm:flex-1">
              <PlanFeatures features={plan.features} highlighted={plan.highlighted} />
            </div>

            <ButtonLink
              href={whatsappUrl(
                plan.period
                  ? `Olá! Tenho interesse no plano ${plan.name}. Pode dar-me mais detalhes?`
                  : 'Olá! Gostava de pedir um orçamento para um projeto à medida (loja online, SaaS, CRM, ERP ou tráfego).',
              )}
              target="_blank"
              rel="noopener noreferrer"
              variant={plan.highlighted ? 'primary' : 'secondary'}
              size="lg"
              className="w-full max-sm:min-h-11 max-sm:py-2.5 max-sm:text-sm sm:order-4 sm:mt-6 sm:py-3 sm:text-sm"
            >
              {plan.cta}
            </ButtonLink>
          </article>
        ))}
      </CardGrid>

      {isPhone ? (
        <Reveal className="mt-6">
          <p className="pb-4 text-pretty text-sm leading-relaxed text-zinc-400">{pricingNote}</p>
          <div className="border-t border-white/10">
            <AccordionRow title="Condições de pagamento e anuidade">
              <p className="text-pretty text-sm leading-relaxed text-zinc-400">{pricingTerms}</p>
            </AccordionRow>
          </div>
        </Reveal>
      ) : (
        <Reveal>
          <p className="mx-auto mt-10 max-w-4xl text-pretty text-center text-sm text-zinc-500">
            {pricingNote} {pricingTerms}
          </p>
        </Reveal>
      )}
    </Section>
  );
}
