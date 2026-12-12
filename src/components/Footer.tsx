import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { company, contact, fullAddress, legalPages, navLinks, site, whatsappUrl } from '../config/site';
import { serviceGroups } from '../config/content';
import { AccordionRow } from './ui/Accordion';
import Logo from './ui/Logo';
import { Container } from './ui/Section';
import { useIsPhone } from './ui/useMediaQuery';
import { FacebookIcon, InstagramIcon, LinkedInIcon, TelegramIcon, XIcon, YouTubeIcon } from './ui/icons';

const socials = [
  { href: contact.social.instagram, label: 'Instagram', Icon: InstagramIcon },
  { href: contact.social.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
  { href: contact.social.facebook, label: 'Facebook', Icon: FacebookIcon },
  { href: contact.social.youtube, label: 'YouTube', Icon: YouTubeIcon },
  { href: contact.social.x, label: 'X (Twitter)', Icon: XIcon },
  { href: contact.telegram, label: 'Telegram', Icon: TelegramIcon },
];

// Em ecrãs táteis (telemóvel, tablet, iPad deitado) cada link ganha altura de toque; com rato, no desktop, volta ao tamanho do texto.
const linkClass =
  'py-1.5 text-sm text-zinc-400 transition-colors hover:text-brand-orange lg:[@media(pointer:fine)]:py-0';

const headingClass = 'text-sm font-semibold uppercase tracking-wider text-zinc-200';
const listClass = 'space-y-1 lg:[@media(pointer:fine)]:space-y-3';

const navList = (
  <ul className={listClass}>
    {[...navLinks, { label: 'Sobre', href: '#sobre' }].map((link) => (
      <li key={link.href}>
        <a href={link.href} className={`inline-block ${linkClass}`}>
          {link.label}
        </a>
      </li>
    ))}
  </ul>
);

const serviceList = (
  <ul className={listClass}>
    {serviceGroups.map((group) => (
      <li key={group.id}>
        <a href="#servicos" className={`inline-block ${linkClass}`}>
          {group.title}
        </a>
      </li>
    ))}
  </ul>
);

export default function Footer() {
  const isPhone = useIsPhone();

  return (
    <footer className="border-t border-white/10 bg-black/60">
      {/* Folga em baixo para o botão flutuante do WhatsApp não tapar o copyright. */}
      <Container className="pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-10 sm:pt-16 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:gap-12 lg:grid-cols-[1.4fr_0.8fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1">
            <a href="#topo" aria-label={`${site.name} ${site.nameAccent} — início`}>
              <Logo size="sm" />
            </a>
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-zinc-400">
              {site.tagline}. Feitos para aparecer no Google e receber pedidos.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full border border-white/10 bg-white/5 p-3 text-zinc-400 lg:p-2.5 transition-colors hover:border-brand-orange/30 hover:text-brand-orange"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Telemóvel: as duas listas de links abrem ao toque; o contacto fica sempre à vista. */}
          {isPhone ? (
            <div className="col-span-2 border-t border-white/10">
              <nav aria-label="Navegação do rodapé">
                <AccordionRow heading="h2" title="Navegar">
                  {navList}
                </AccordionRow>
              </nav>
              <AccordionRow heading="h2" title="Serviços">
                {serviceList}
              </AccordionRow>
            </div>
          ) : (
            <>
              <nav aria-label="Navegação do rodapé">
                <h2 className={headingClass}>Navegar</h2>
                <div className="mt-4 lg:mt-5">{navList}</div>
              </nav>
              <div>
                <h2 className={headingClass}>Serviços</h2>
                <div className="mt-4 lg:mt-5">{serviceList}</div>
              </div>
            </>
          )}

          <div className="col-span-2 lg:col-span-1">
            <h2 className={headingClass}>Contacto</h2>
            <ul className="mt-3 space-y-1.5 sm:mt-5 sm:space-y-4">
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2.5 ${linkClass}`}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  {contact.whatsappLabel}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={`flex items-center gap-2.5 ${linkClass}`}>
                  <Mail className="h-4 w-4 shrink-0" />
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <address className="not-italic">
                  {company.address.street}
                  <br />
                  {company.address.postalCode} {company.address.city}, {company.address.country}
                </address>
              </li>
              <li className="text-sm leading-relaxed text-zinc-500 max-sm:hidden">
                {contact.location}
                <br />
                {contact.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 space-y-3 border-t border-white/10 pt-6 sm:mt-14 sm:pt-8 text-xs leading-relaxed text-zinc-500">
          <p>
            {company.legalName} · NIPC {company.nipc} · NIF Comunitário {company.vatId} · {fullAddress}
          </p>
          <p>
            <a
              href={company.complaintsBook}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-brand-orange"
            >
              Livro de Reclamações Eletrónico
            </a>
            {' · '}
            Em caso de litígio de consumo, pode recorrer à entidade de resolução alternativa de litígios{' '}
            <a
              href={company.ral.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 transition-colors hover:text-brand-orange"
            >
              {company.ral.name}
            </a>
            . Foro competente: {company.jurisdiction}.
          </p>
          <p>
            {legalPages.map((page, index) => (
              <span key={page.href}>
                {index > 0 && ' · '}
                <a
                  href={page.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 transition-colors hover:text-brand-orange"
                >
                  {page.label}
                </a>
              </span>
            ))}
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} {company.legalName} Todos os direitos reservados.
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-600 max-sm:hidden">Design · Google · Pedidos</p>
        </div>
      </Container>
    </footer>
  );
}
