import type { LucideIcon } from 'lucide-react';
import {
  Cloud,
  CloudUpload,
  CodeXml,
  Heart,
  Monitor,
  Package,
  Settings,
  ShieldCheck,
  Smartphone,
  Users,
  Zap,
} from 'lucide-react';
import barbeariaImg from '../assets/img/project-barbearia.webp';
import faustinaImg from '../assets/img/project-faustina.webp';
import historiasImg from '../assets/img/project-historias.webp';
import marciaImg from '../assets/img/project-marcia.webp';

export interface NavItem {
  label: string;
  href: string;
}

export interface IconItem {
  title: string;
  desc: string;
  icon: LucideIcon;
}

export interface Project {
  title: string;
  subtitle: string;
  image: string;
  /** Descrição da imagem (leitores de tela e Google Imagens). */
  alt: string;
  /** Link do projeto no ar. Sem link, o card aparece sem seta e não é clicável. */
  href?: string;
  /** Selo sobre a imagem, por exemplo "Em desenvolvimento". Sem ele, não aparece selo. */
  status?: string;
}

/* ---------------- CONTATO ----------------
 * Todo o site lê daqui (seção de contato e dados estruturados para o Google).
 * Sem e-mail no site: o contato é pelo WhatsApp e pelo telefone.
 */
export const CONTACT = {
  /** Telefone e WhatsApp (o mesmo número). */
  phone: '(41) 98864-8412',
  /** Número do WhatsApp só com dígitos (55 + DDD + número), usado no botão do WhatsApp. */
  whatsapp: '5541988648412',
  /** Única rede do site. Vazio = o ícone aparece, mas ainda não leva a lugar nenhum.
   * Quando o perfil existir, cole aqui o link completo (https://www.instagram.com/...). */
  instagram: '',
};

/** Link do WhatsApp com a mensagem já escrita. */
export const whatsappUrl = (message: string) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

/* ---------------- NAV ---------------- */
/** Página de Produtos (relativo à raiz do site; ver o <base> em produtos/index.html). */
export const PRODUCTS_HREF = './produtos/';

export const NAV_LINKS: NavItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Produtos', href: PRODUCTS_HREF },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
];

/* ---------------- HERO ---------------- */
export const HERO = {
  badge: 'desenvolvimento_de_software',
  title: 'Transformamos ideias em',
  highlight: 'soluções digitais.',
  lead:
    'Na LifeSolutionsTech, criamos sites, sistemas web, aplicativos e plataformas SaaS sob medida que impulsionam o seu negócio. Tecnologia, performance e um time que realmente se importa com o seu resultado.',
};

export interface HeroNode {
  sigla: string;
  nome: string;
  texto: string;
  tags: string[];
  /** 0 = ciano, 1 = azul */
  accent: 0 | 1;
  /** posição na área da rede (fração da largura e da altura): desktop e celular */
  pos: [number, number];
  posMobile: [number, number];
}

/** Nós de serviço presos à rede neural do hero (abrem um card no hover/clique). */
export const HERO_NODES: HeroNode[] = [
  {
    sigla: 'SW',
    nome: 'Sistemas Web',
    texto: 'Sistemas sob medida para organizar e automatizar a operação da sua empresa.',
    tags: ['React', 'Node', 'PostgreSQL'],
    accent: 0,
    pos: [0.32, 0.15],
    posMobile: [0.3, 0.1],
  },
  {
    sigla: 'LP',
    nome: 'Sites e Landing Pages',
    texto: 'Sites rápidos e bonitos, pensados para transformar visitantes em clientes.',
    tags: ['SEO', 'Mobile', 'Performance'],
    accent: 1,
    pos: [0.12, 0.62],
    posMobile: [0.33, 0.64],
  },
  {
    sigla: 'SaaS',
    nome: 'Plataformas SaaS',
    texto: 'Produtos em nuvem com login, planos e painel, prontos para crescer.',
    tags: ['Cloud', 'APIs', 'Assinaturas'],
    accent: 0,
    pos: [0.8, 0.3],
    posMobile: [0.7, 0.37],
  },
  {
    sigla: 'IA',
    nome: 'Automação e IA',
    texto: 'Integrações e agentes de IA que tiram o trabalho manual do seu dia a dia.',
    tags: ['Integrações', 'Agentes', 'WhatsApp'],
    accent: 1,
    pos: [0.64, 0.84],
    posMobile: [0.68, 0.9],
  },
];

export const FEATURES: { icon: LucideIcon; lines: [string, string] }[] = [
  { icon: CodeXml, lines: ['Código limpo', 'e escalável'] },
  { icon: Zap, lines: ['Performance', 'e segurança'] },
  { icon: Users, lines: ['Suporte próximo', 'e contínuo'] },
  { icon: ShieldCheck, lines: ['Soluções sob medida', 'para o seu negócio'] },
];

/* ---------------- SOLUÇÕES ---------------- */
export const SOLUTIONS_INTRO = {
  kicker: 'Nossas soluções',
  title: 'Mais do que códigos,',
  titleLead: 'entregamos',
  highlight: 'resultados.',
  text:
    'Desenvolvemos soluções digitais completas, do planejamento à manutenção, com foco em performance, usabilidade e crescimento do seu negócio.',
};

export const SOLUTIONS: IconItem[] = [
  {
    title: 'Sistemas Personalizados',
    desc: 'Sua ideia, do jeito que você precisa. Sistemas web sob medida para organizar e automatizar a sua empresa.',
    icon: CodeXml,
  },
  {
    title: 'Plataformas SaaS',
    desc: 'Soluções em nuvem, escaláveis e prontas para o futuro do seu negócio.',
    icon: Cloud,
  },
  {
    title: 'Sites e Landing Pages',
    desc: 'Sites profissionais com design moderno, alta performance, otimizados para o Google e com foco em conversão.',
    icon: Monitor,
  },
  {
    title: 'Automações e Integrações',
    desc: 'Conecte seus sistemas, automatize processos com IA e elimine tarefas manuais. Mais tempo para o que importa.',
    icon: Settings,
  },
  {
    title: 'Aplicativos Web e Mobile',
    desc: 'Experiências completas em todas as telas. Do navegador ao celular.',
    icon: Smartphone,
  },
  {
    title: 'Hospedagem e Deploy',
    desc: 'Seu projeto no ar com segurança, monitoramento e alta performance.',
    icon: CloudUpload,
  },
];

/* ---------------- PROJETOS ---------------- */
export const PROJECTS_INTRO = {
  kicker: 'Projetos em destaque',
  title: ['Ideias reais.', 'Soluções que funcionam.'],
  text:
    'Cada projeto é único. Confira alguns dos trabalhos que já desenvolvemos e veja como ajudamos nossos clientes a alcançarem seus objetivos.',
  cta: 'Quero um projeto assim',
};

/* As imagens dos projetos são montagens (notebook + celular) com prints dos sites no ar; a da
 * Barbearia AMB usa telas do sistema com dados de demonstração. O sistema ainda está em
 * desenvolvimento: fica sem link, a pedido do Carlos, só com o selo e as imagens. */
export const PROJECTS: Project[] = [
  {
    title: 'Barbearia AMB',
    subtitle: 'Sistema de Gestão para Barbearia',
    image: barbeariaImg,
    alt: 'Telas do sistema de gestão da Barbearia AMB, com a agenda do painel administrativo e a área do barbeiro no celular, desenvolvido pela LifeSolutionsTech',
    status: 'Em desenvolvimento',
  },
  {
    title: 'Missão Santa Faustina',
    subtitle: 'Site • Comunidade Católica',
    image: faustinaImg,
    alt: 'Site da Missão Santa Faustina, comunidade católica de Fazenda Rio Grande (PR), criado pela LifeSolutionsTech',
    href: 'https://santafaustinafrg.com.br/',
  },
  {
    title: 'Histórias para a Vida',
    subtitle: 'Site de Livros Infantis',
    image: historiasImg,
    alt: 'Site Histórias para a Vida, de livros infantis da autora Izabel Devecchi, criado pela LifeSolutionsTech',
    href: 'https://historiasparavida.com.br/',
  },
  {
    title: 'Márcia Porto Cakes',
    subtitle: 'Site • Confeitaria',
    image: marciaImg,
    alt: 'Site da Márcia Porto Cakes, confeitaria de bolos e doces artesanais com encomendas pelo WhatsApp, criado pela LifeSolutionsTech',
    href: 'https://marciaportocakes.com.br/',
  },
];

/* ---------------- SOBRE ---------------- */
export const ABOUT = {
  kicker: 'Sobre a LifeSolutionsTech',
  title: 'Tecnologia com propósito.',
  paragraphs: [
    'Somos uma equipe apaixonada por tecnologia e por resolver problemas reais. Acreditamos que o software pode simplificar processos, melhorar experiências e abrir novas possibilidades.',
    'Na LifeSolutionsTech, unimos criatividade, técnica e compromisso para transformar ideias em soluções digitais que fazem a diferença.',
  ],
  // Números do layout: confirmar antes de divulgar.
  stats: [
    { icon: Package, value: '+15', label: 'Projetos entregues' },
    { icon: Heart, value: '+5', label: 'Clientes satisfeitos' },
    { icon: ShieldCheck, value: '100%', label: 'Foco no seu sucesso' },
  ] as { icon: LucideIcon; value: string; label: string }[],
};

/* ---------------- CONTATO (seção) ---------------- */
export const CONTACT_INTRO = {
  kicker: 'Vamos conversar',
  title: ['Sua ideia merece', 'virar realidade.'],
  paragraphs: [
    'A LifeSolutionsTech cria sistemas, sites, plataformas e automações sob medida para fazer o seu negócio vender mais, trabalhar menos no manual e crescer com segurança. Você fala com quem desenvolve: sem intermediários, sem enrolação e com tudo combinado por escrito.',
    'Quer saber como a tecnologia pode ajudar a sua empresa? Vamos bater um papo. É rápido, é de graça e sem nenhum compromisso: você conhece nosso jeito de trabalhar e sai com ideias novas, fechando ou não com a gente.',
  ],
  perks: ['Conversa 100% gratuita', 'Sem compromisso', 'Resposta rápida'],
  cta: 'Conversar no WhatsApp',
  message: 'Olá! Vim pelo site da LifeSolutionsTech e gostaria de conhecer o trabalho de vocês, sem compromisso.',
};
