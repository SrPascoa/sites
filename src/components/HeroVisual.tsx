import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import {
  ClinicaDesktop,
  ClinicaMobile,
  EsteticaDesktop,
  EsteticaMobile,
  MobileWhatsApp,
  ObrasDesktop,
  ObrasMobile,
  RestauranteDesktop,
  RestauranteMobile,
} from './ExampleSites';

/**
 * Ilustração do hero: o mesmo site de exemplo num portátil e num telemóvel.
 * Os setores rodam sozinhos, em ciclo, enquanto a ilustração estiver à vista. Os
 * botões por baixo escolhem um setor e a pausa para o ciclo (exigência de
 * acessibilidade, WCAG 2.2.2). Não para com o rato em cima, para não parecer
 * avariada. Com movimento reduzido os sites trocam sem deslizar (index.css).
 */

const exampleSites = [
  { id: 'restaurante', label: 'Restaurante', Desktop: RestauranteDesktop, Mobile: RestauranteMobile },
  { id: 'clinica', label: 'Clínica', Desktop: ClinicaDesktop, Mobile: ClinicaMobile },
  { id: 'obras', label: 'Obras', Desktop: ObrasDesktop, Mobile: ObrasMobile },
  { id: 'estetica', label: 'Estética', Desktop: EsteticaDesktop, Mobile: EsteticaMobile },
] as const;

/** Só o primeiro exemplo entra logo; os outros (e as suas fotografias) esperam por este tempo. */
const PRELOAD_DELAY_MS = 1500;

/** Tempo de cada site antes de passar ao seguinte. */
const ROTATE_MS = 4500;

export default function HeroVisual() {
  // `previous` é o site que está a sair: só esse e o ativo deslizam.
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: -1 });
  const [playing, setPlaying] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [preloaded, setPreloaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPreloaded(true), PRELOAD_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const select = (index: number) => setSlide((slide) => (index === slide.active ? slide : { active: index, previous: slide.active }));

  // Recomeça a contar a cada troca: depois de um clique, o site escolhido fica o tempo completo.
  useEffect(() => {
    if (!playing || !inView) return;
    const timer = window.setTimeout(
      () => setSlide({ active: (active + 1) % exampleSites.length, previous: active }),
      ROTATE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active, playing, inView]);

  /** O ativo entra pela direita, o anterior sai pela esquerda e os outros esperam à direita, sem animação. */
  const position = (index: number) => {
    if (index === active) return 'translate-x-0 transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]';
    if (index === previous) return '-translate-x-full transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]';
    return 'translate-x-full';
  };

  const layers = (device: 'Desktop' | 'Mobile') =>
    exampleSites.map((site, index) => {
      if (index !== active && !preloaded) return null;
      const Site = site[device];
      return (
        <div
          key={site.id}
          className={`absolute inset-0 ${position(index)}`}
        >
          <Site />
        </div>
      );
    });

  return (
    <div ref={ref} className="relative w-full max-sm:flex max-sm:min-h-0 max-sm:flex-1 max-sm:flex-col">
      {/*
        Telemóvel: o palco fica com a altura que sobrar no primeiro ecrã e os aparelhos ocupam a maior largura
        que lá cabe. A altura deles é 57,7% da largura mais os 10px da base do portátil.
      */}
      <div className="max-sm:flex max-sm:min-h-0 max-sm:flex-1 max-sm:items-center max-sm:justify-center max-sm:[container-type:size]">
        <div
          role="img"
          aria-label={`Exemplo de site para o setor ${exampleSites[active].label}, visto num portátil e num telemóvel`}
          className="relative flow-root select-none lg:mx-auto lg:w-[min(100%,max(16rem,calc((100svh-var(--header-h)-19rem)*1.65)))] max-sm:w-[min(100cqw,calc((100cqh-10px)/0.577))]"
        >
          {/* Portátil */}
          <div className="mb-[7%] w-[88%]">
            <div className="mx-[5%] bg-[#0b0b0c] p-[1.1%] pb-[1.5%] shadow-[0_40px_90px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/20 max-lg:rounded-t-xl lg:rounded-t-2xl">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[0.35rem] bg-zinc-900 @container">{layers('Desktop')}</div>
            </div>
            <div className="relative h-2.5 rounded-b-[0.9rem] rounded-t-[0.15rem] bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-800 shadow-[0_24px_40px_-8px_rgba(0,0,0,0.9)] sm:h-3.5">
              <span className="absolute left-1/2 top-0 h-[45%] w-[14%] -translate-x-1/2 rounded-b-md bg-zinc-700/80" />
            </div>
          </div>

          {/* Telemóvel: moldura clara e sombra larga, para se destacar do portátil e do fundo escuro. */}
          <div className="absolute bottom-0 right-0 z-10 w-[25%] rounded-[15%/7.3%] bg-gradient-to-br from-zinc-100 via-zinc-400 to-zinc-200 p-[0.4%] shadow-[0_0_45px_6px_rgba(0,0,0,0.6),0_35px_60px_-10px_rgba(0,0,0,0.9)]">
            <span className="absolute -right-[1.6%] top-[27%] h-[12%] w-[1.6%] rounded-r-sm bg-zinc-400" />
            <div className="rounded-[14%/6.9%] bg-black p-[2.6%]">
              <div className="relative aspect-[9/18.5] overflow-hidden rounded-[12%/5.8%] bg-zinc-900 @container">
                {layers('Mobile')}
                <span className="absolute left-1/2 top-[3.5cqw] z-20 h-[6.5cqw] w-[27cqw] -translate-x-1/2 rounded-full bg-black" />
                <MobileWhatsApp />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Escolha de setor */}
      <div className="mt-3 flex flex-col items-center gap-0.5 sm:mt-6 sm:gap-3 lg:mt-[clamp(0.5rem,2svh,1.75rem)]">
        <div role="group" aria-label="Escolher o setor do exemplo" className="flex w-full rounded-full border border-white/10 bg-white/5 p-1 sm:w-auto">
          {exampleSites.map((site, index) => (
            <button
              key={site.id}
              type="button"
              onClick={() => select(index)}
              aria-pressed={index === active}
              className={`min-h-9 flex-1 sm:min-h-10 rounded-full px-2 text-[0.8125rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange min-[400px]:text-sm sm:flex-none sm:px-5 ${
                index === active ? 'bg-white text-zinc-950' : 'text-zinc-300 hover:text-white'
              }`}
            >
              {site.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? 'Parar a rotação dos exemplos' : 'Retomar a rotação dos exemplos'}
            className="grid size-7 shrink-0 sm:size-9 place-items-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          >
            {playing ? <Pause className="size-3.5 fill-current" /> : <Play className="size-3.5 fill-current" />}
          </button>
          <p className="text-left text-xs text-zinc-400">Exemplos fictícios, com fotografias ilustrativas.</p>
        </div>
      </div>
    </div>
  );
}
