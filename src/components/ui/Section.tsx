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
  /** Nome da secção, na aba do separador. */
  label: string;
  /** Ícone da aba: identifica de imediato o tipo de informação. */
  icon: LucideIcon;
  /** Cor do ícone: azul para informação, laranja para o problema, o preço e o contacto. */
  tone?: 'blue' | 'orange';
  /**
   * Fundo da secção. `raised` e `base` alternam ao longo da página (duas
   * seguidas nunca levam o mesmo); `warm` é só o do contacto, no fim.
   */
  band?: 'base' | 'raised' | 'warm';
  /** Brilhos de fundo, recortados pelos limites da secção. */
  glow?: ReactNode;
};

/**
 * Cada secção é uma folha opaca com uma aba, como o separador de um dossier
 * (igual a obras.brivon.pt e landing.brivon.pt): fundo próprio e uma aba com o
 * ícone e o nome, que sobe por cima da secção anterior. O padding de baixo é
 * maior para dar lugar à aba da secção seguinte. Estilos em `.section-band`
 * no index.css.
 */
export function Section({ id, children, className = '', label, icon: Icon, tone = 'blue', band = 'base', glow }: SectionProps) {
  return (
    <section id={id} className={`section-band section-band-${band} pt-10 pb-20 sm:pt-20 sm:pb-28 lg:pt-28 lg:pb-36 ${className}`}>
      {/* O recorte fica aqui e não na secção, senão cortava a aba. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {glow}
      </div>

      <p className="section-tab">
        <Icon aria-hidden="true" className={`size-4 shrink-0 lg:size-5 ${tone === 'blue' ? 'text-brand-blue' : 'text-brand-orange'}`} />
        <span className="truncate text-white">{label}</span>
      </p>

      <Container>{children}</Container>
    </section>
  );
}

/** O nome da secção não vem aqui: está na aba de `Section`. */
type HeadingProps = {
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
