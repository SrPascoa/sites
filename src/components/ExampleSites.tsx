import type { ReactNode } from 'react';
import { CalendarDays, Menu, MessageCircle, Phone } from 'lucide-react';
import clinicaDetalhe1 from '../assets/hero/clinica-detalhe-1.webp';
import clinicaDetalhe2 from '../assets/hero/clinica-detalhe-2.webp';
import clinicaGrande from '../assets/hero/clinica-principal-1400.webp';
import clinicaPequena from '../assets/hero/clinica-principal-800.webp';
import esteticaDetalhe1 from '../assets/hero/estetica-detalhe-1.webp';
import esteticaDetalhe2 from '../assets/hero/estetica-detalhe-2.webp';
import esteticaGrande from '../assets/hero/estetica-principal-1400.webp';
import esteticaPequena from '../assets/hero/estetica-principal-800.webp';
import obrasDetalhe1 from '../assets/hero/obras-detalhe-1.webp';
import obrasDetalhe2 from '../assets/hero/obras-detalhe-2.webp';
import obrasGrande from '../assets/hero/obras-principal-1400.webp';
import obrasPequena from '../assets/hero/obras-principal-800.webp';
import restauranteDetalhe1 from '../assets/hero/restaurante-detalhe-1.webp';
import restauranteDetalhe2 from '../assets/hero/restaurante-detalhe-2.webp';
import restauranteGrande from '../assets/hero/restaurante-principal-1400.webp';
import restaurantePequena from '../assets/hero/restaurante-principal-800.webp';

/**
 * Os quatro sites de exemplo do hero. Cada setor tem paleta, letra e composição
 * próprias, para mostrar que não há um modelo único.
 *
 * Negócios fictícios: sem avaliações, sem preços e sem endereços que pareçam
 * reais. As medidas estão em `cqw`, por isso cada site escala com o ecrã onde
 * está desenhado. No portátil, a faixa direita (cerca de 12%) fica tapada
 * pelo telemóvel abaixo do menu: não pôr aí texto.
 */

function Photo({ src, small, className = '' }: { src: string; small?: string; className?: string }) {
  return (
    <img
      src={src}
      srcSet={small && `${small} 800w, ${src} 1400w`}
      sizes={small && '(min-width: 1024px) 50vw, 90vw'}
      alt=""
      draggable={false}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

function DesktopNav({ name, links, action, className = '' }: { name: ReactNode; links: string[]; action: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-between text-[1.65cqw] ${className}`}>
      {name}
      <span className="flex items-center gap-[2.6cqw]">
        {links.map((link) => (
          <span key={link}>{link}</span>
        ))}
        {action}
      </span>
    </div>
  );
}

function MobileNav({ name, className = '' }: { name: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-between px-[7cqw] pb-[4cqw] pt-[14cqw] ${className}`}>
      {name}
      <Menu className="size-[8cqw]" strokeWidth={1.8} />
    </div>
  );
}

/* ── Restaurante: painel verde-escuro e fotografia a toda a altura ─────────── */

const restauranteName = <span className="font-[Young_Serif] text-[2.5cqw] leading-none">Forno de Barro</span>;

export function RestauranteDesktop() {
  return (
    <div className="grid h-full grid-cols-[43fr_57fr] bg-[#1d2a21] text-[#f6efe2]">
      <div className="flex flex-col p-[4cqw]">
        {restauranteName}
        <p className="mt-auto font-[Young_Serif] text-[5.5cqw] leading-[1.04]">Cozinha de forno, sem pressa</p>
        <p className="mt-[2cqw] text-[1.85cqw] leading-relaxed text-[#f6efe2]/75">
          Bacalhau, grelhados na brasa e doces feitos todas as manhãs.
        </p>
        <div className="mb-auto mt-[3.2cqw] flex items-center gap-[2.6cqw] text-[1.75cqw] font-semibold">
          <span className="rounded-[0.6cqw] bg-[#d9824a] px-[2.6cqw] py-[1.4cqw] text-[#1d2a21]">Reservar mesa</span>
          <span className="border-b border-[#f6efe2]/50 pb-[0.3cqw]">Ver a ementa</span>
        </div>
      </div>
      <div className="relative min-h-0">
        <Photo src={restauranteGrande} small={restaurantePequena} className="object-[38%_50%]" />
        <div className="absolute inset-x-0 top-0 flex justify-end gap-[2.8cqw] bg-gradient-to-b from-black/60 to-transparent px-[4cqw] pb-[5cqw] pt-[4cqw] text-[1.65cqw] text-white">
          <span>Ementa</span>
          <span>O restaurante</span>
          <span>Contactos</span>
        </div>
      </div>
    </div>
  );
}

/** No telemóvel o site inverte as cores e abre com outra fotografia: lado a lado, os dois ecrãs não se confundem. */
export function RestauranteMobile() {
  return (
    <div className="flex h-full flex-col bg-[#f6efe2] text-[#1d2a21]">
      <div className="relative h-[92cqw] shrink-0">
        <Photo src={restauranteDetalhe1} className="object-[45%_60%]" />
        <MobileNav
          name={<span className="font-[Young_Serif] text-[8cqw] leading-none">Forno de Barro</span>}
          className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/90 to-transparent text-white"
        />
      </div>
      <div className="px-[7cqw] pt-[7cqw]">
        <p className="font-[Young_Serif] text-[12.5cqw] leading-[1.04]">Cozinha de forno, sem pressa</p>
        <span className="mt-[6cqw] block rounded-[2cqw] bg-[#1d2a21] py-[4cqw] text-center text-[6.4cqw] font-semibold text-[#f6efe2]">
          Reservar mesa
        </span>
      </div>
      <div className="mt-[6cqw] grid min-h-0 flex-1 grid-cols-2 gap-[3cqw] px-[7cqw]">
        <Photo src={restauranteDetalhe2} className="rounded-t-[2cqw]" />
        <Photo src={restaurantePequena} className="rounded-t-[2cqw] object-[38%_50%]" />
      </div>
    </div>
  );
}

/* ── Clínica: claro e arejado, com o pedido de marcação em destaque ────────── */

export function ClinicaDesktop() {
  return (
    <div className="flex h-full flex-col bg-[#fbfaf6] px-[4cqw] pt-[3cqw] text-[#24352c]">
      <DesktopNav
        name={<span className="text-[2.2cqw] font-bold tracking-tight">Clínica Sálvia</span>}
        links={['Tratamentos', 'Equipa', 'Contactos']}
        action={<span className="rounded-full bg-[#4f6f5c] px-[2.2cqw] py-[1cqw] font-semibold text-white">Marcar consulta</span>}
        className="font-medium text-[#24352c]/80"
      />
      <div className="mt-[3.4cqw] grid grid-cols-[1.25fr_1fr] items-end gap-[3cqw] pr-[9cqw]">
        <p className="text-balance text-[4.9cqw] font-semibold leading-[1.06] tracking-[-0.03em]">Dentista para toda a família</p>
        <p className="pb-[0.6cqw] text-[1.8cqw] leading-relaxed text-[#24352c]/70">
          Explicamos cada tratamento e o seu custo antes de começar.
        </p>
      </div>
      <div className="relative mt-[3cqw] min-h-0 flex-1">
        <Photo src={clinicaGrande} small={clinicaPequena} className="rounded-t-[2.4cqw] object-[50%_62%]" />
        <div className="absolute bottom-[2.6cqw] left-[2.6cqw] flex items-center gap-[2.6cqw] rounded-[1.6cqw] bg-white py-[1.3cqw] pl-[2.2cqw] pr-[1.3cqw] text-[1.6cqw] shadow-lg shadow-black/15">
          <span>
            <span className="block text-[#24352c]/60">Consulta</span>
            <span className="font-semibold">Higiene oral</span>
          </span>
          <span>
            <span className="block text-[#24352c]/60">Período</span>
            <span className="font-semibold">Manhã</span>
          </span>
          <span className="grid size-[4.6cqw] place-items-center rounded-[1cqw] bg-[#4f6f5c] text-white">
            <CalendarDays className="size-[2.2cqw]" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function ClinicaMobile() {
  return (
    <div className="flex h-full flex-col bg-[#fbfaf6] text-[#24352c]">
      <MobileNav name={<span className="text-[7.4cqw] font-bold leading-none tracking-tight">Clínica Sálvia</span>} />
      <div className="px-[7cqw] pt-[3cqw]">
        <p className="text-[12.5cqw] font-semibold leading-[1.04] tracking-[-0.03em]">Dentista para toda a família</p>
        <span className="mt-[6cqw] block rounded-full bg-[#4f6f5c] py-[4cqw] text-center text-[6.2cqw] font-semibold text-white">
          Marcar consulta
        </span>
      </div>
      <div className="mt-[7cqw] h-[66cqw] shrink-0 px-[4cqw]">
        <Photo src={clinicaGrande} small={clinicaPequena} className="rounded-[6cqw] object-[46%_50%]" />
      </div>
      <div className="mt-[3cqw] grid min-h-0 flex-1 grid-cols-2 gap-[3cqw] px-[4cqw]">
        <Photo src={clinicaDetalhe1} className="rounded-t-[6cqw]" />
        <Photo src={clinicaDetalhe2} className="rounded-t-[6cqw] object-[50%_80%]" />
      </div>
    </div>
  );
}

/* ── Obras: fotografia a toda a largura e bloco azul-petróleo ──────────────── */

export function ObrasDesktop() {
  return (
    <div className="flex h-full flex-col bg-white text-[#17303a]">
      <DesktopNav
        name={<span className="font-[Barlow_Condensed] text-[3cqw] font-semibold leading-none">Traço e Prumo</span>}
        links={['Obras feitas', 'Serviços', 'Zona servida']}
        action={
          <span className="inline-flex items-center gap-[0.8cqw] font-semibold">
            <Phone className="size-[1.8cqw]" /> Ligar
          </span>
        }
        className="px-[4cqw] py-[2.4cqw] font-medium"
      />
      <div className="relative min-h-0 flex-1">
        <Photo src={obrasGrande} small={obrasPequena} className="object-[50%_45%]" />
        <div className="absolute bottom-0 left-0 w-[47%] bg-[#1f4a59] p-[4cqw] text-white">
          <p className="font-[Barlow_Condensed] text-[6.2cqw] font-semibold leading-[0.98]">A sua casa remodelada, do projeto à chave</p>
          <p className="mt-[1.6cqw] text-[1.8cqw] leading-relaxed text-white/80">Cozinhas, casas de banho e apartamentos completos.</p>
          <span className="mt-[2.6cqw] inline-block bg-[#f0b429] px-[2.6cqw] py-[1.4cqw] text-[1.8cqw] font-semibold text-[#17303a]">
            Pedir orçamento
          </span>
        </div>
      </div>
    </div>
  );
}

export function ObrasMobile() {
  return (
    <div className="flex h-full flex-col bg-white text-[#17303a]">
      <MobileNav name={<span className="font-[Barlow_Condensed] text-[10cqw] font-semibold leading-none">Traço e Prumo</span>} />
      <div className="h-[62cqw] shrink-0">
        <Photo src={obrasGrande} small={obrasPequena} />
      </div>
      <div className="bg-[#1f4a59] px-[7cqw] py-[7cqw] text-white">
        <p className="font-[Barlow_Condensed] text-[14.5cqw] font-semibold leading-[0.98]">A sua casa remodelada, do projeto à chave</p>
        <span className="mt-[5cqw] block bg-[#f0b429] py-[4cqw] text-center text-[6.2cqw] font-semibold text-[#17303a]">Pedir orçamento</span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2">
        <Photo src={obrasDetalhe1} />
        <Photo src={obrasDetalhe2} />
      </div>
    </div>
  );
}

/* ── Estética: areia e terracota, com a fotografia em arco ─────────────────── */

export function EsteticaDesktop() {
  return (
    <div className="flex h-full flex-col bg-[#f3e6da] px-[4cqw] pt-[3cqw] text-[#4a2a20]">
      <DesktopNav
        name={<span className="font-[Marcellus] text-[2.8cqw] leading-none">Atelier Duna</span>}
        links={['Cabelo', 'Unhas', 'Massagens']}
        action={<span className="rounded-full border border-[#4a2a20]/50 px-[2.2cqw] py-[0.9cqw] font-medium">Marcar</span>}
      />
      <div className="mt-[2.6cqw] grid min-h-0 flex-1 grid-cols-[43fr_37fr_8fr] gap-[3cqw]">
        <div className="self-center pb-[4cqw]">
          <p className="font-[Marcellus] text-[5.8cqw] leading-[1.06]">Uma hora só para si</p>
          <p className="mt-[2cqw] text-[1.85cqw] leading-relaxed text-[#4a2a20]/75">Cabelo, unhas e massagens num espaço calmo, com hora marcada.</p>
          <span className="mt-[3cqw] inline-block rounded-full bg-[#a8492f] px-[3cqw] py-[1.5cqw] text-[1.8cqw] font-semibold text-white">
            Escolher horário
          </span>
        </div>
        <div className="min-h-0 overflow-hidden rounded-t-full">
          <Photo src={esteticaGrande} small={esteticaPequena} className="object-[52%_50%]" />
        </div>
      </div>
    </div>
  );
}

export function EsteticaMobile() {
  return (
    <div className="flex h-full flex-col bg-[#f3e6da] text-[#4a2a20]">
      <MobileNav name={<span className="font-[Marcellus] text-[8.6cqw] leading-none">Atelier Duna</span>} />
      <div className="mx-[12cqw] mt-[2cqw] h-[88cqw] shrink-0 overflow-hidden rounded-t-full">
        <Photo src={esteticaGrande} small={esteticaPequena} className="object-[52%_50%]" />
      </div>
      <div className="px-[7cqw] pt-[6cqw] text-center">
        <p className="font-[Marcellus] text-[13cqw] leading-[1.05]">Uma hora só para si</p>
        <span className="mt-[5cqw] block rounded-full bg-[#a8492f] py-[4cqw] text-[6.2cqw] font-semibold text-white">Escolher horário</span>
      </div>
      <div className="mt-[6cqw] grid min-h-0 flex-1 grid-cols-2">
        <Photo src={esteticaDetalhe1} />
        <Photo src={esteticaDetalhe2} className="object-[30%_75%]" />
      </div>
    </div>
  );
}

/** Botão de WhatsApp dos sites no telemóvel: é o que o serviço promete em todas as páginas. */
export function MobileWhatsApp() {
  return (
    <span className="absolute bottom-[7cqw] right-[6cqw] z-20 grid size-[17cqw] place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30">
      <MessageCircle className="size-[9cqw]" strokeWidth={2.2} />
    </span>
  );
}
