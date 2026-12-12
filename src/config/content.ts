/**
 * Conteúdo das secções da landing page.
 * Separado de `site.ts` (dados da empresa) para manter cada ficheiro legível.
 */

/**
 * Título e subtítulo do hero. Também usados no resumo estático para robôs sem
 * JavaScript (`scripts/seo-plugin.ts`), por isso vivem aqui e não no componente.
 */
export const hero = {
  title: 'Criamos o site do seu negócio.',
  titleAccent: 'No ar em 7 dias, desde 199 €.',
  subtitle:
    'Sites profissionais para negócios locais, preparados para aparecer no Google e receber pedidos por WhatsApp.',
  /**
   * Condição de pagamento dos planos Presença e Negócio (não dos projetos à medida):
   * 50% do total quando o cliente aprova o site, antes de se comprar o domínio, e 50%
   * com o site no ar.
   * Se mudar, mudar também: `plans`, `pricingNote`, `methodSteps`, `faq`, Pricing e Contact.
   */
  promise: 'Só paga depois de ver e aprovar o site.',
} as const;

/** Métricas da barra do hero. `value` é numérico para a animação de contagem. */
export const heroStats = [
  { value: 199, suffix: ' €', prefix: '', label: 'Preço inicial, com o 1.º ano incluído, sem IVA' },
  { value: 5, suffix: ' dias', prefix: '', label: 'Até ver o seu site, antes de publicar' },
  { value: 7, suffix: ' dias', prefix: '', label: 'Até o site estar no ar' },
  { value: 79, suffix: ' €/ano', prefix: '', label: 'Só a partir do 2.º ano, sem IVA' },
] as const;

/** Setores da faixa animada. `icon` é a chave do mapa de ícones em `Sectors.tsx`. */
export const sectors = [
  { name: 'Restaurantes', icon: 'utensils' },
  { name: 'Clínicas', icon: 'stethoscope' },
  { name: 'Cabeleireiros e estética', icon: 'scissors' },
  { name: 'Oficinas', icon: 'wrench' },
  { name: 'Construção e remodelações', icon: 'hammer' },
  { name: 'Alojamento local', icon: 'bed' },
  { name: 'Lojas', icon: 'store' },
  { name: 'Ginásios', icon: 'dumbbell' },
  { name: 'Imobiliárias', icon: 'home' },
  { name: 'Serviços profissionais', icon: 'briefcase' },
] as const;

/** O custo de não ter site — situações concretas antes da solução. */
export const pillars = [
  {
    icon: 'search',
    kicker: 'O que acontece hoje',
    title: 'Procuram-no no Google e encontram o concorrente',
    body: 'Todos os dias há pessoas na sua zona a pesquisar exatamente o que faz. Veem uma ficha sem fotos, sem horário, sem site. Fecham. Ligam a quem aparece primeiro.',
  },
  {
    icon: 'smartphone',
    kicker: 'O que não chega',
    title: 'Uma página de Facebook não é um site',
    body: 'Não aparece no Google como um site, não transmite a mesma confiança e não é sua — as regras mudam quando a plataforma quiser.',
  },
  {
    icon: 'messageCircle',
    kicker: 'O que muda',
    title: 'Um site feito para receber pedidos',
    body: 'Não é um cartão de visita bonito. Cada secção leva a uma ação: ligar, mandar WhatsApp, pedir orçamento ou marcar.',
  },
] as const;

/** O que o cliente recebe, agrupado em três frentes. */
export const serviceGroups = [
  {
    id: 'design',
    icon: 'layout',
    title: 'Design profissional',
    summary: 'Um site que passa confiança logo no primeiro segundo — sobretudo no telemóvel.',
    items: [
      {
        name: 'Pensado primeiro para telemóvel',
        desc: 'A maioria dos seus clientes vai abrir o site no telemóvel. Desenhamos para aí primeiro.',
      },
      {
        name: 'Textos escritos por nós',
        desc: 'Não precisa de os escrever. Diz-nos o essencial por WhatsApp e nós tratamos do resto.',
      },
      {
        name: 'A sua marca, as suas cores',
        desc: 'Logótipo, fotografias e identidade do seu negócio — não um modelo genérico.',
      },
      {
        name: 'Rápido a carregar',
        desc: 'Um site lento perde visitas antes de abrir. O nosso abre em segundos.',
      },
    ],
  },
  {
    id: 'google',
    icon: 'mapPin',
    title: 'Encontrado no Google',
    summary: 'De nada serve um site bonito que ninguém encontra.',
    items: [
      {
        name: 'Otimização para pesquisa local',
        desc: 'Estrutura e textos pensados para quem pesquisa o seu serviço na sua zona.',
      },
      {
        name: 'Indexação no Google',
        desc: 'Submetemos o site ao Google no dia em que fica no ar.',
      },
      {
        name: 'Perfil da Empresa no Google',
        desc: 'Ficha otimizada e ligada ao site, para aparecer no mapa (plano Negócio).',
      },
      {
        name: 'Domínio próprio e SSL',
        desc: 'O seu endereço .pt ou .com, com o cadeado de segurança que o Google exige.',
      },
    ],
  },
  {
    id: 'contactos',
    icon: 'messageCircle',
    title: 'Feito para receber pedidos',
    summary: 'O objetivo do site é um só: o telefone tocar.',
    items: [
      {
        name: 'Botão de WhatsApp e chamada',
        desc: 'Em todas as secções, a um toque de distância.',
      },
      {
        name: 'Formulário de pedido',
        desc: 'Pedidos de orçamento ou de contacto direto para o seu e-mail.',
      },
      {
        name: 'Mapa e horário',
        desc: 'Como chegar e quando está aberto, sem o cliente ter de perguntar.',
      },
      {
        name: 'Marcações e reservas',
        desc: 'Ligação ao sistema que já usa (ou a um novo) para marcar sem telefonar.',
      },
    ],
  },
] as const;

/** Calendário de entrega dia a dia. Sem reunião inicial: a conversa, se o cliente quiser, é com o site já à vista (dia 5). */
export const methodSteps = [
  {
    number: '01',
    title: 'Envia-nos o essencial',
    duration: 'Dia 1',
    body: 'Diz-nos por WhatsApp o que faz, onde trabalha e o que o distingue. Junta o logótipo e as fotografias que tiver. Não é preciso reunião.',
  },
  {
    number: '02',
    title: 'Design e textos',
    duration: 'Dias 2–4',
    body: 'Desenhamos o site e escrevemos os textos. Não precisa de fazer mais nada.',
  },
  {
    number: '03',
    title: 'Vê o site pronto',
    duration: 'Dia 5',
    body: 'Enviamos-lhe o link de pré-visualização. Se quiser, falamos nesta altura, já com o site à frente, e pede os ajustes na ronda de revisão.',
  },
  {
    number: '04',
    title: 'Aprovação e publicação',
    duration: 'Dias 6–7',
    body: 'Com o seu sim, paga 50% e registamos o domínio. Tratamos da segurança e da indexação no Google, e paga o resto com o site no ar.',
  },
] as const;

/**
 * Exemplos por setor — estruturas tipo, não clientes.
 * ⚠️ TODO: substituir por sites reais de clientes (com `url` para o site no ar)
 * assim que existirem. Apresentar exemplos como clientes é publicidade enganosa.
 */
export const examples: readonly {
  sector: string;
  title: string;
  body: string;
  features: readonly string[];
  /** Site de exemplo (fictício) a mostrar no cartão; deixa de aparecer quando houver `url`. */
  preview?: 'restaurante' | 'clinica' | 'obras';
  url?: string;
}[] = [
  {
    sector: 'Restaurante',
    title: 'Reservas de mesa sem telefonar',
    body: 'Menu sempre atualizado, fotografias dos pratos e reserva direta a partir do telemóvel.',
    features: ['Menu', 'Reservas', 'Mapa e horário'],
    preview: 'restaurante',
  },
  {
    sector: 'Clínica',
    title: 'Marcações diretas pelo site',
    body: 'Especialidades, equipa e um botão de marcação visível em todas as páginas.',
    features: ['Marcações', 'Equipa', 'WhatsApp'],
    preview: 'clinica',
  },
  {
    sector: 'Construção e remodelações',
    title: 'Obras que vendem a próxima obra',
    body: 'Galeria de trabalhos feitos e um formulário de pedido de orçamento com fotografias.',
    features: ['Galeria', 'Orçamentos', 'Zona servida'],
    preview: 'obras',
  },
] as const;

/** ⚠️ TODO: depoimentos reais e autorizados. Enquanto a lista estiver vazia, o bloco não aparece. */
export const testimonials: readonly { quote: string; author: string; role: string }[] = [];

/**
 * Planos. A criação inclui o 1.º ano de domínio, alojamento, SSL e pequenas alterações;
 * a anuidade obrigatória, que cobre o mesmo, só começa no 2.º ano.
 * Serviço só para empresas: valores sem IVA — ver `pricingNote`.
 */
export const plans = [
  {
    name: 'Presença',
    price: '199 €',
    period: 'criação',
    pitch: 'Para quem ainda não tem site e quer aparecer no Google com uma página profissional.',
    included: '1.º ano de domínio, alojamento e SSL incluído',
    renewal: 'A partir do 2.º ano, 79 €/ano',
    features: [
      'Site de 1 página com várias secções',
      'Design pensado para telemóvel',
      'Textos escritos por nós',
      'Botões de WhatsApp, chamada e mapa',
      'Formulário de contacto',
      'Indexação no Google',
      '1 ronda de revisão',
    ],
    highlighted: false,
    cta: 'Quero o plano Presença',
  },
  {
    name: 'Negócio',
    price: '399 €',
    period: 'criação',
    pitch: 'Várias páginas e presença no mapa do Google.',
    included: '1.º ano de domínio, alojamento e SSL incluído',
    renewal: 'A partir do 2.º ano, 99 €/ano',
    features: [
      'Até 5 páginas (serviços, galeria, sobre…)',
      'Tudo o que inclui o plano Presença',
      'Perfil da Empresa no Google otimizado',
      'SEO local em cada página',
      'Ligação a marcações ou reservas',
      '2 rondas de revisão',
    ],
    highlighted: true,
    cta: 'Quero o plano Negócio',
  },
  {
    name: 'Projetos à medida',
    price: 'Sob orçamento',
    period: '',
    pitch: 'Para quem precisa de mais do que um site: sistemas e lojas feitos para o seu negócio.',
    included: 'Valor fechado e por escrito',
    renewal: 'Acordado antes de começar',
    features: [
      'Lojas online com pagamentos',
      'Plataformas SaaS',
      'CRM à medida',
      'ERP e gestão interna',
      'Gestão de tráfego (Meta e Google Ads)',
    ],
    highlighted: false,
    cta: 'Pedir orçamento',
  },
] as const;

/** Serviço só para empresas (B2B), por isso os preços são anunciados sem IVA. A particulares teriam de incluir IVA. */
export const pricingNote =
  'Serviço exclusivo para empresas. Valores sem IVA, que acresce à taxa legal em vigor.';

/** Continuação da nota: no telemóvel abre ao toque; nos outros ecrãs vem logo a seguir. */
export const pricingTerms =
  'Nos planos Presença e Negócio, o preço paga-se em duas partes: 50% quando aprova o site, antes do registo do domínio, e 50% quando o site estiver no ar. O preço inclui um ano de domínio, alojamento, SSL e pequenas alterações, a contar desse dia; a anuidade só começa no segundo ano. Nos projetos à medida, as condições vão no orçamento. Páginas extra, loja online e alterações maiores são orçamentadas antes — nunca há surpresas na fatura.';

export const faq = [
  {
    q: 'Quanto custa, ao certo?',
    a: 'O site custa 199 € (1 página) ou 399 € (até 5 páginas), já com o primeiro ano de domínio, alojamento, certificado de segurança e pequenas alterações. A partir do segundo ano, paga uma anuidade de 79 € ou 99 €, que cobre o mesmo. Todos os valores são sem IVA e não há mensalidades. Lojas online, sistemas à medida e gestão de anúncios são orçamentados à parte.',
  },
  {
    q: 'Quando é que pago?',
    a: 'Só depois de ver o site pronto e de o aprovar. Nos planos Presença e Negócio, paga 50% do preço quando aprova, para registarmos o domínio em seu nome, e os outros 50% quando o site estiver no ar. Nos projetos à medida, as condições de pagamento vão no orçamento.',
  },
  {
    q: 'Vejo o site antes de pagar?',
    a: 'Sim. Ao fim de cinco dias recebe um link com o site pronto. Pede os ajustes incluídos no seu plano e só publicamos depois do seu sim.',
  },
  {
    q: 'E se não gostar do site?',
    a: 'Diz-nos o que mudar e ajustamos. Se mesmo assim não o aprovar, o site não é publicado e não paga nada.',
  },
  {
    q: 'É preciso fazer uma reunião?',
    a: 'Não. Começamos com o que nos enviar por WhatsApp. Se quiser falar connosco, a melhor altura é quando recebe o link com o site pronto: já o tem à frente e é mais fácil dizer o que quer mudar.',
  },
  {
    q: 'Em quanto tempo fica pronto?',
    a: 'Em 7 dias, a contar do dia em que nos envia a informação do negócio, o logótipo e as fotografias.',
  },
  {
    q: 'O domínio e o site ficam em meu nome?',
    a: 'Sim, sempre. O domínio é registado em seu nome. Se um dia quiser sair, transferimos tudo sem custos nem complicações.',
  },
  {
    q: 'O que preciso de enviar?',
    a: 'Apenas o logótipo, algumas fotografias e uma breve descrição do que faz, tudo por WhatsApp. Os textos escrevemos nós. Se não tiver fotografias, ajudamos a escolher imagens adequadas.',
  },
  {
    q: 'O que não está incluído?',
    a: 'Páginas além das do plano, loja online com pagamentos e alterações grandes depois de o site estar no ar. Tudo isso é possível — damos-lhe o valor antes, por escrito, e só avançamos com a sua aprovação.',
  },
  {
    q: 'O que acontece se não renovar a anuidade?',
    a: 'O site deixa de estar no ar quando a anuidade termina. Avisamos com antecedência. Se preferir alojá-lo noutro lado, transferimos o domínio e os ficheiros para si.',
  },
  {
    q: 'Já tenho página de Facebook e Instagram. Preciso de um site?',
    a: 'As redes sociais são ótimas para quem já o conhece. O site é para quem ainda não o conhece e pesquisa no Google. Além disso, a página de Facebook não é sua: o site é.',
  },
  {
    q: 'Tenho de fazer anúncios?',
    a: 'Não. O site funciona sozinho no Google. Os anúncios são opcionais, para quem quer acelerar — se quiser, também tratamos da gestão de tráfego, com orçamento à parte.',
  },
] as const;

/** Quem fala com o cliente, na secção "Sobre". A fotografia está em `src/assets/fabio-pascoa.webp`. */
export const person = {
  name: 'Fábio Páscoa',
  role: 'É comigo que fala, desde a primeira mensagem até o site estar no ar.',
} as const;

/** Motivos de escolha, na secção "Sobre". */
export const differentiators = [
  {
    icon: 'eye',
    title: 'Vê antes de aprovar',
    body: 'Recebe o site pronto para rever. Nada é publicado sem o seu sim.',
  },
  {
    icon: 'shieldCheck',
    title: 'Tudo em seu nome',
    body: 'O domínio e o site são seus. Se sair, levamos-lhe tudo sem custos.',
  },
  {
    icon: 'receipt',
    title: 'Preço fechado',
    body: 'Sabe quanto custa antes de começar e só paga depois de aprovar o site. Extras só com orçamento aprovado.',
  },
  {
    icon: 'handshake',
    title: 'Fala sempre connosco',
    body: 'A mesma pessoa do início ao fim, por WhatsApp. Sem intermediários.',
  },
] as const;
