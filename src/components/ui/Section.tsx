import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import Reveal from './Reveal';

/**
 * Container usado por todas as secções. Até 1600px ocupa o ecrã inteiro com
 * 40px de margem (xl); abaixo de 1280px as margens não mudaram.
 */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1600px] px-5 sm:px-6 lg:px-8 xl:px-10 ${className}`}>{children}</div>;
}

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  /**
   * Faixa alternada, para alternar o ritmo visual da página. Abaixo de 1024px é
   * mais clara e com contorno visível; no telemóvel é uma faixa cinzenta opaca,
   * porque é ela que separa as secções.
   */
  muted?: boolean;
};

/** Fundo da faixa alternada, partilhado com as secções que não usam `Section` (Sobre). */
export const mutedBand =
  'border-y border-white/10 bg-white/[0.04] max-sm:border-white/15 max-sm:bg-[#17191e] lg:border-white/5 lg:bg-black/40';

export function Section({ id, children, className = '', muted = false }: SectionProps) {
  return (
    <section
      id={id}
      className={`py-12 sm:py-24 lg:py-32 ${muted ? mutedBand : ''} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

type HeadingProps = {
  kicker?: string;
  /** Ícone da secção, só no telemóvel: identifica de imediato o tipo de informação. */
  icon?: LucideIcon;
  /** Cor do ícone: azul para informação, laranja para o problema, o preço e o contacto. */
  tone?: 'blue' | 'orange';
  title: ReactNode;
  /**
   * Segunda parte do título. No telemóvel fica inteira numa só linha laranja, mais pequena, por baixo da
   * primeira (como no hero); nos outros ecrãs continua a frase. Até cerca de 33 letras, para caber a 320px.
   */
  titleAccent?: ReactNode;
  subtitle?: string;
  /** Alinhamento do bloco de título. */
  align?: 'center' | 'left';
  className?: string;
};

export function SectionHeading({
  kicker,
  icon: Icon,
  tone = 'blue',
  title,
  titleAccent,
  subtitle,
  align = 'center',
  className = '',
}: HeadingProps) {
  // No telemóvel todos os títulos alinham à esquerda: parágrafos centrados de
  // várias linhas cansam a leitura e misturar os dois alinhamentos desorganiza.
  const centered = align === 'center';

  return (
    <Reveal className={`${centered ? 'mx-auto max-w-3xl text-left sm:text-center' : 'max-w-2xl'} ${className}`}>
      {kicker && Icon && (
        <p className="mb-4 flex items-center gap-3 sm:hidden">
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-xl text-white ${
              tone === 'blue' ? 'bg-brand-deep' : 'bg-brand-orange'
            }`}
          >
            <Icon className="size-5.5" />
          </span>
          <span className="font-display text-lg font-semibold text-zinc-200">{kicker}</span>
        </p>
      )}
      {kicker && (
        <span
          className={`mb-4 inline-flex items-center ${Icon ? 'max-sm:hidden' : ''} gap-2 rounded-full border border-brand-orange/25 bg-brand-orange/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-orange`}
        >
          {kicker}
        </span>
      )}
      <h2 className="text-balance text-[min(calc((100vw-2.5rem)/10.3),2.75rem)] font-bold tracking-tight max-sm:leading-[1.1] sm:text-4xl lg:text-5xl">
        {title}
        {titleAccent && (
          <>
            {' '}
            <span className="max-sm:text-gradient max-sm:mt-1.5 max-sm:block max-sm:w-fit max-sm:whitespace-nowrap max-sm:text-[min(calc((100vw-2.5rem)/15),1.75rem)] max-sm:leading-tight max-sm:tracking-tight">
              {titleAccent}
            </span>
          </>
        )}
      </h2>
      {subtitle && <p className="mt-4 text-pretty text-base leading-relaxed text-zinc-400 sm:mt-5 sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}
