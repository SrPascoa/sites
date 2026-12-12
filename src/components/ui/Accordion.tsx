import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Abre e fecha com animação de altura (grid 0fr → 1fr). Fechado fica `inert`:
 * fora da ordem de tabulação e dos leitores de ecrã, mas o texto continua na página.
 */
export function Collapse({ open, id, children }: { open: boolean; id: string; children: ReactNode }) {
  return (
    <div
      id={id}
      inert={!open}
      className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      }`}
    >
      <div className="min-w-0 overflow-hidden">{children}</div>
    </div>
  );
}

const variants = {
  line: 'border-b border-white/10',
  card: 'rounded-2xl border border-white/10 bg-white/[0.06] px-4',
  accent: 'rounded-2xl border border-brand-orange/50 bg-brand-orange/15 px-4',
  bare: '',
};

type AccordionRowProps = {
  title: string;
  /** Linha pequena por baixo do título (setor, dia…). */
  meta?: string;
  /** Ícone ou número à esquerda. */
  leading?: ReactNode;
  defaultOpen?: boolean;
  heading?: 'h2' | 'h3';
  /**
   * `line`: separador por baixo (perguntas, rodapé). `card`: cartão com fundo.
   * `accent`: cartão em destaque laranja. `bare`: sem moldura (linha do tempo).
   */
  variant?: 'line' | 'card' | 'accent' | 'bare';
  children: ReactNode;
};

/**
 * Linha que abre para baixo ao toque. Usada só no telemóvel, para a página não
 * ficar comprida. Cada linha abre sozinha, sem fechar as outras: se fechasse uma
 * maior por cima, a que se acabou de tocar saltava para fora do ecrã.
 */
export function AccordionRow({
  title,
  meta,
  leading,
  defaultOpen = false,
  heading: Heading = 'h3',
  variant = 'line',
  children,
}: AccordionRowProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className={variants[variant]}>
      <Heading>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={id}
          className="flex min-h-16 w-full items-center gap-4 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-brand-orange"
        >
          {leading}
          <span className="min-w-0 flex-1">
            <span className="block text-pretty font-sans text-base font-semibold leading-snug text-zinc-100">
              {title}
            </span>
            {meta && <span className="mt-0.5 block font-sans text-sm font-normal text-zinc-400">{meta}</span>}
          </span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-brand-orange transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </Heading>
      <Collapse open={open} id={id}>
        <div
          className={variant === 'card' || variant === 'accent' ? 'border-t border-white/10 pb-5 pt-4' : 'pb-6 pt-1'}
        >
          {children}
        </div>
      </Collapse>
    </div>
  );
}
