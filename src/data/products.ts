/* ---------------- PRODUTOS (página /produtos/) ----------------
 * Todos os textos da página de Produtos. Para criar um produto novo, acrescente um item em
 * PRODUCTS (com uma imagem 1200×720 em src/assets/img/products/): a lista, o conteúdo e os dados
 * para o Google saem daqui.
 * Decisões do Carlos (2026-12-29): tudo sob encomenda e sob consulta (sem preço), sem nome de
 * cliente. As telas são dos projetos dele, com marcas e nomes trocados e números de exemplo.
 */
import type { LucideIcon } from 'lucide-react';
import {
  Bot,
  CalendarCheck,
  Cloud,
  Globe,
  LayoutDashboard,
  Rocket,
  ShoppingCart,
  UsersRound,
} from 'lucide-react';
import agendaImg from '../assets/img/products/agenda.webp';
import botImg from '../assets/img/products/bot.webp';
import crmImg from '../assets/img/products/crm.webp';
import gestaoImg from '../assets/img/products/gestao.webp';
import landingImg from '../assets/img/products/landing.webp';
import lojaImg from '../assets/img/products/loja.webp';
import saasImg from '../assets/img/products/saas.webp';
import siteImg from '../assets/img/products/site.webp';

export interface Product {
  /** Vai no endereço: /produtos/#bot-de-atendimento */
  id: string;
  name: string;
  /** Linha pequena na lista lateral. */
  short: string;
  icon: LucideIcon;
  image: string;
  alt: string;
  /** Título de venda. */
  title: string;
  paragraphs: string[];
  /** Como funciona, em 3 passos. */
  steps: { title: string; text: string }[];
  /** O que pode ter. */
  features: string[];
  /** Para quem é. */
  audience: string[];
  faq: { q: string; a: string };
  /** Mensagem que já vai escrita no WhatsApp. */
  message: string;
}

export const PRODUCTS_PAGE = {
  kicker: 'Produtos',
  title: 'Do jeito que o seu negócio',
  highlight: 'precisa.',
  text: 'Aqui nada é de prateleira. Escolha o que você procura, veja como funciona e conte para a gente como é a sua rotina: nós fazemos sob encomenda, do seu jeito.',
  cta: 'Pedir orçamento',
  ctaNote: 'Valor sob consulta, sem compromisso',
  imageNote: 'Imagem ilustrativa, com dados de exemplo.',
  labels: {
    list: 'Escolha um produto',
    steps: 'Como funciona',
    features: 'O que pode ter',
    audience: 'Para quem é',
    faq: 'Dúvida comum',
    prev: 'Anterior',
    next: 'Próximo',
  },
  custom: {
    title: 'Não encontrou o que procura?',
    text: 'Conte a sua ideia, mesmo que ela ainda esteja no papel. Se o seu negócio precisa, a gente desenvolve do zero.',
    cta: 'Contar minha ideia',
    message: 'Olá! Vim pelo site da LifeSolutionsTech e tenho uma ideia que não encontrei na página de produtos. Podemos conversar?',
  },
};

const ask = (what: string) => `Olá! Vim pelo site da LifeSolutionsTech e quero pedir um orçamento: ${what}.`;

export const PRODUCTS: Product[] = [
  {
    id: 'bot-de-atendimento',
    name: 'Bot de Atendimento',
    short: 'WhatsApp com IA, dia e noite',
    icon: Bot,
    image: botImg,
    alt: 'Conversa de WhatsApp em que o bot informa horários e preço e confirma a reserva do cliente',
    title: 'Seu cliente chama às 23h. Quem responde?',
    paragraphs: [
      'Quem pergunta o preço e fica sem resposta procura o concorrente. O bot atende no WhatsApp da sua empresa na hora, a qualquer hora, e conversa de um jeito natural: entende o que a pessoa escreveu, em vez de mandar "digite 1, digite 2".',
      'Ele é treinado com as informações do seu negócio, fala no tom da sua marca e passa a conversa para uma pessoa quando o assunto pede. Você para de repetir as mesmas respostas o dia inteiro e fica com o que importa: atender bem e vender.',
    ],
    steps: [
      { title: 'Você conta como atende', text: 'Serviços, preços, horários, endereço e as perguntas que mais chegam.' },
      { title: 'Montamos e treinamos', text: 'O bot aprende o seu negócio e você testa antes de qualquer cliente falar com ele.' },
      { title: 'Ele entra em ação', text: 'Responde no WhatsApp e avisa a sua equipe quando precisa de gente.' },
    ],
    features: [
      'Respostas com inteligência artificial',
      'Preços, endereço e horários sempre à mão',
      'Agendamento ou envio do link para agendar',
      'Passagem para um atendente humano',
      'Tom de voz da sua marca',
      'Integração com o seu sistema ou agenda',
    ],
    audience: ['Barbearias e salões', 'Clínicas e consultórios', 'Lojas e delivery', 'Imobiliárias', 'Prestadores de serviço'],
    faq: {
      q: 'O cliente vai sentir que fala com um robô?',
      a: 'A conversa é natural e no tom da sua empresa. E, sempre que a pessoa pedir ou o assunto for delicado, o bot chama alguém da sua equipe.',
    },
    message: ask('Bot de Atendimento'),
  },
  {
    id: 'landing-page',
    name: 'Landing Page',
    short: 'Uma página, um objetivo: vender',
    icon: Rocket,
    image: landingImg,
    alt: 'Landing page de uma barbearia no computador e no celular, com chamada forte e botão para agendar horário',
    title: 'Uma página com uma única missão: fazer o cliente chamar.',
    paragraphs: [
      'Anúncio bom que leva para uma página ruim é dinheiro jogado fora. A landing page recebe quem clicou, mostra em poucos segundos por que escolher você e leva direto ao botão que interessa: chamar no WhatsApp, agendar ou comprar.',
      'Cada parte tem um motivo para estar ali: a chamada, as provas, as respostas às objeções e o convite para agir. Tudo com a cara da sua marca, rápido e perfeito no celular, onde a maioria das pessoas vai abrir.',
    ],
    steps: [
      { title: 'Entendemos a oferta', text: 'O que você vende, para quem e o que faz o cliente decidir.' },
      { title: 'Criamos texto e visual', text: 'Você aprova a página antes de ela ir para o ar.' },
      { title: 'Publicamos e medimos', text: 'No seu domínio, pronta para receber seus anúncios.' },
    ],
    features: [
      'Textos de venda escritos para o seu público',
      'Design exclusivo, sem modelo pronto',
      'Botão direto para o seu WhatsApp',
      'Carregamento rápido no celular',
      'Formulário para captar contatos',
      'Medição de visitas e cliques',
    ],
    audience: ['Quem anuncia no Google ou no Instagram', 'Lançamento de produto ou serviço', 'Profissionais autônomos', 'Eventos e promoções'],
    faq: {
      q: 'Já tenho Instagram. Preciso de uma landing page?',
      a: 'No Instagram, seu post disputa atenção com todo mundo. Na landing page, a pessoa vê só a sua oferta e um caminho claro para fechar com você. Os dois funcionam melhor juntos.',
    },
    message: ask('Landing Page'),
  },
  {
    id: 'site-institucional',
    name: 'Site Institucional',
    short: 'Sua empresa encontrada e respeitada',
    icon: Globe,
    image: siteImg,
    alt: 'Site colorido de livros infantis, com menu, chamada principal e destaque de lançamento',
    title: 'Antes de comprar, o cliente pesquisa. O que ele encontra?',
    paragraphs: [
      'O site é a sua loja aberta o tempo todo na internet. Ele mostra quem você é, o que faz e por que confiar, sem depender de rede social e sem deixar o cliente com dúvida se a empresa existe mesmo.',
      'Criamos um site com a personalidade do seu negócio, organizado para a pessoa achar o que procura e preparado para o Google entender cada página. Nada de modelo igual ao do vizinho.',
    ],
    steps: [
      { title: 'Conhecemos a empresa', text: 'Sua história, seus serviços e o que faz você ser diferente.' },
      { title: 'Desenhamos com você', text: 'Visual, textos e páginas aprovados etapa por etapa.' },
      { title: 'Colocamos no ar', text: 'Com domínio próprio, segurança e suporte depois da entrega.' },
    ],
    features: [
      'Páginas de serviços, sobre e contato',
      'Preparado para aparecer no Google',
      'Perfeito no celular, tablet e computador',
      'Galeria de trabalhos ou catálogo',
      'WhatsApp, mapa e redes sociais',
      'Blog ou área que você mesmo atualiza',
    ],
    audience: ['Empresas locais', 'Clínicas e escritórios', 'Escritores e artistas', 'Igrejas e associações', 'Quem ainda não tem site'],
    faq: {
      q: 'Qual a diferença para uma landing page?',
      a: 'A landing page foca em uma oferta e uma ação. O site apresenta a empresa inteira, com várias páginas. Se tiver dúvida, a gente indica o que faz mais sentido para o seu momento.',
    },
    message: ask('Site Institucional'),
  },
  {
    id: 'plataforma-saas',
    name: 'Plataforma SaaS',
    short: 'Sua ideia vira assinatura',
    icon: Cloud,
    image: saasImg,
    alt: 'Pessoa usando um notebook, com painéis de receita recorrente e assinantes de uma plataforma',
    title: 'Transforme o que você sabe em um produto que se vende todo mês.',
    paragraphs: [
      'SaaS é um sistema que o cliente usa pela internet e paga por assinatura. Você cria uma vez e vende para muitos: em vez de recomeçar do zero a cada venda, constrói uma receita que se repete.',
      'Cuidamos da parte técnica de ponta a ponta: cadastro, planos, cobrança, painel e estrutura para crescer. Começamos pela versão enxuta, com o essencial para colocar na mão dos primeiros clientes, e evoluímos com o que eles pedirem.',
    ],
    steps: [
      { title: 'Lapidamos a ideia', text: 'Definimos o problema, o público e o que entra na primeira versão.' },
      { title: 'Construímos o essencial', text: 'Você acompanha e testa cada etapa funcionando.' },
      { title: 'Lançamos e evoluímos', text: 'Novas funções entram conforme os usuários usam de verdade.' },
    ],
    features: [
      'Cadastro e login seguros',
      'Planos e cobrança recorrente',
      'Painel do cliente e painel do dono',
      'Níveis de acesso para equipes',
      'Integração com outros sistemas',
      'Estrutura em nuvem pronta para crescer',
    ],
    audience: ['Empreendedores com uma ideia', 'Consultores e especialistas', 'Empresas que querem vender o sistema que usam', 'Startups'],
    faq: {
      q: 'Minha ideia ainda está no papel. Dá para começar?',
      a: 'Dá, e é o melhor momento. A primeira conversa serve para separar o que é essencial do que pode ficar para depois, e assim você investe primeiro no que valida a ideia.',
    },
    message: ask('Plataforma SaaS'),
  },
  {
    id: 'sistema-de-gestao',
    name: 'Sistema de Gestão',
    short: 'O negócio inteiro em uma tela',
    icon: LayoutDashboard,
    image: gestaoImg,
    alt: 'Painel de gestão com faturamento do dia e do mês, ticket médio, assinaturas ativas e metas da equipe',
    title: 'Saia da planilha e enxergue o seu negócio de verdade.',
    paragraphs: [
      'Caderno, planilha, conversa perdida no WhatsApp: quando a informação está espalhada, você decide no escuro. Um sistema de gestão reúne agenda, clientes, vendas, equipe e financeiro em um lugar só.',
      'E o principal: ele se adapta à sua empresa, não o contrário. As regras de comissão, os planos, as metas e os relatórios seguem o jeito que você já trabalha, sem um monte de botão que ninguém usa.',
    ],
    steps: [
      { title: 'Mapeamos sua rotina', text: 'Como a empresa funciona hoje e onde o tempo se perde.' },
      { title: 'Desenvolvemos por partes', text: 'Você já usa o que é mais urgente enquanto o resto fica pronto.' },
      { title: 'Acompanhamos o uso', text: 'Ensinamos a equipe e ajustamos o que for preciso.' },
    ],
    features: [
      'Painel com os números do dia e do mês',
      'Cadastro de clientes e histórico',
      'Vendas, produtos e serviços',
      'Comissões, metas e fechamento',
      'Acesso separado para dono e equipe',
      'Relatórios do jeito que você precisa',
    ],
    audience: ['Barbearias, salões e estética', 'Oficinas e assistências', 'Comércios', 'Empresas com equipe comissionada', 'Quem vive de planilha'],
    faq: {
      q: 'Por que não usar um sistema pronto?',
      a: 'Se um pronto atende, ótimo. O sob medida vale a pena quando você paga por funções que não usa, ou quando falta justamente a que o seu negócio precisa.',
    },
    message: ask('Sistema de Gestão'),
  },
  {
    id: 'agendamento-online',
    name: 'Agendamento Online',
    short: 'A agenda que se preenche sozinha',
    icon: CalendarCheck,
    image: agendaImg,
    alt: 'Tela de agendamento online em etapas: serviço, profissional, dia, horário e confirmação',
    title: 'Seu cliente marca sozinho. Você só atende.',
    paragraphs: [
      'Quantas mensagens são trocadas até fechar um horário? Com o agendamento online, o cliente escolhe o serviço, o profissional, o dia e a hora em poucos toques, mesmo quando você está atendendo ou dormindo.',
      'O sistema só mostra o que está realmente livre, respeita a duração de cada serviço, as folgas e os feriados, e evita dois clientes no mesmo horário. A agenda fica organizada e a sua equipe para de ser interrompida a cada mensagem.',
    ],
    steps: [
      { title: 'Configuramos a agenda', text: 'Serviços, duração, profissionais, folgas e horários.' },
      { title: 'Você divulga o link', text: 'No WhatsApp, no Instagram, no Google e no seu site.' },
      { title: 'O cliente agenda', text: 'Ele confirma em poucos toques e você vê tudo no painel.' },
    ],
    features: [
      'Escolha de serviço, profissional e horário',
      'Bloqueio de folgas e feriados',
      'Cancelamento e remarcação pelo cliente',
      'Agenda individual por profissional',
      'Lembretes para reduzir faltas',
      'Planos e assinaturas de clientes',
    ],
    audience: ['Barbearias e salões', 'Clínicas e terapeutas', 'Estúdios e personal trainers', 'Pet shops', 'Aulas particulares'],
    faq: {
      q: 'E quem prefere marcar pelo WhatsApp?',
      a: 'Continua podendo. Sua equipe lança o horário no painel, ou o bot de atendimento envia o link na conversa. Tudo cai na mesma agenda.',
    },
    message: ask('Agendamento Online'),
  },
  {
    id: 'crm-de-vendas',
    name: 'CRM de Vendas',
    short: 'Nenhum contato esquecido',
    icon: UsersRound,
    image: crmImg,
    alt: 'Lista de contatos de um CRM com origem, interesse, vendedor responsável e situação do atendimento',
    title: 'Você paga para o contato chegar. Não deixe ele esfriar.',
    paragraphs: [
      'O cliente chamou, alguém ia responder depois e ninguém lembrou. O CRM reúne em uma lista só quem chega pelo WhatsApp e pelo Instagram, com o interesse de cada pessoa e em que pé está a conversa.',
      'Cada novo contato vai automaticamente para um vendedor, por rodízio e na regra que você definir, com aviso na hora. Acaba a briga por cliente, ninguém fica sem retorno e você acompanha o desempenho da equipe em tempo real.',
    ],
    steps: [
      { title: 'Ligamos seus canais', text: 'Os contatos do WhatsApp e do Instagram passam a chegar no mesmo lugar.' },
      { title: 'Definimos as regras', text: 'Quem recebe, em que ordem e o que acontece se ninguém atender.' },
      { title: 'A equipe vende', text: 'Cada um com a sua lista, e você com a visão de tudo.' },
    ],
    features: [
      'Contatos do WhatsApp e do Instagram juntos',
      'Distribuição automática por rodízio',
      'Aviso imediato para o vendedor',
      'Etapas do atendimento até a venda',
      'Filtros por origem, período e responsável',
      'Taxa de conversão e ranking da equipe',
    ],
    audience: ['Imobiliárias e corretores', 'Lojas de veículos', 'Escolas e cursos', 'Equipes de vendas', 'Quem investe em anúncios'],
    faq: {
      q: 'Minha equipe é pequena. Vale a pena?',
      a: 'Vale quando os contatos já passam do que a memória dá conta. Fazemos só com o que vocês vão usar, simples o bastante para entrar na rotina.',
    },
    message: ask('CRM de Vendas'),
  },
  {
    id: 'loja-virtual',
    name: 'Loja Virtual e Pedidos',
    short: 'Venda sem limite de horário',
    icon: ShoppingCart,
    image: lojaImg,
    alt: 'Vitrine de loja virtual de peças automotivas com fotos, medidas, preços e disponibilidade em estoque',
    title: 'Sua vitrine aberta 24 horas, para vender além do bairro.',
    paragraphs: [
      'Mandar foto, passar preço, conferir estoque, anotar o pedido: vender só por mensagem tem limite. Na loja virtual, o cliente encontra o produto certo, tira as dúvidas na própria página e faz o pedido sozinho.',
      'Montamos a busca pensando em como o seu cliente compra: por tamanho, por modelo, por aplicação ou por ocasião. Do outro lado, sua equipe recebe os pedidos organizados em um painel, do pagamento à entrega.',
    ],
    steps: [
      { title: 'Organizamos o catálogo', text: 'Produtos, fotos, variações, preços e estoque.' },
      { title: 'Montamos a loja', text: 'Com a sua marca, os meios de pagamento e a entrega que você usa.' },
      { title: 'Você recebe pedidos', text: 'Tudo cai no painel para a sua equipe separar e enviar.' },
    ],
    features: [
      'Catálogo com busca e filtros',
      'Carrinho e pagamento online',
      'Pedido finalizado pelo WhatsApp, se preferir',
      'Controle de estoque',
      'Cálculo de frete ou retirada no local',
      'Painel para acompanhar cada pedido',
    ],
    audience: ['Lojas físicas que querem vender online', 'Fábricas e distribuidores', 'Confeitarias e delivery', 'Autopeças', 'Marcas próprias'],
    faq: {
      q: 'Preciso ter pagamento online desde o começo?',
      a: 'Não. Dá para começar com um catálogo em que o pedido chega pronto no seu WhatsApp e incluir o pagamento online quando fizer sentido.',
    },
    message: ask('Loja Virtual'),
  },
];
