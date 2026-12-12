import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { company, contact, legalPages, navLinks, site, whatsappUrl } from '../config/site';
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

const legalLinks = [{ label: 'Livro de Reclamações', href: company.complaintsBook }, ...legalPages];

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
              <li className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400 max-sm:py-1.5">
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

        {/* Informação legal. A morada está em "Contacto", logo acima: não se repete aqui. */}
        <div className="mt-7 border-t border-white/10 pt-4 sm:mt-14 sm:pt-8">
          <ul className="grid grid-cols-2 gap-x-4 sm:flex sm:flex-wrap sm:gap-x-8 sm:gap-y-1">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex min-h-11 items-center sm:inline-block sm:min-h-0 ${linkClass}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-pretty text-xs leading-relaxed text-zinc-400 sm:mt-4">
            Em caso de litígio de consumo, pode recorrer ao{' '}
            <a
              href={company.ral.url}
              target="_blank"
              rel="noopener noreferrer"
              title={company.ral.name}
              className="text-zinc-200 transition-colors hover:text-brand-orange"
            >
              {company.ral.acronym}
              <span className="max-sm:sr-only"> — {company.ral.name}</span>
            </a>
            . Foro competente: {company.jurisdiction}.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-white/10 pt-5 text-xs leading-relaxed text-zinc-400 sm:mt-6 sm:gap-x-8 sm:pt-6">
          <p>
            © {new Date().getFullYear()} {company.legalName}
            <span className="max-sm:hidden"> Todos os direitos reservados.</span>
          </p>
          {/* O NIF comunitário é o mesmo número com "PT" antes: não se repete. */}
          <p>NIPC {company.nipc}</p>
        </div>
      </Container>
    </footer>
  );
}
