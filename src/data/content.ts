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
import financeMateImg from '../assets/img/project-financemate.jpg';
import taskMateImg from '../assets/img/project-taskmate.jpg';
import marciaImg from '../assets/img/project-marcia.jpg';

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
  href: string;
}

/* ---------------- CONTATO ----------------
 * Todo o site lê daqui (formulário e coluna de contato).
 * O e-mail e as redes Instagram/LinkedIn ainda são PLACEHOLDERS do layout.
 */
export const CONTACT = {
  email: 'contato@lifesolutions.com.br',
  /** Telefone e WhatsApp (o mesmo número). */
  phone: '(41) 98864-8412',
  /** Número do WhatsApp só com dígitos (55 + DDD + número), usado no formulário e no link. */
  whatsapp: '5541988648412',
  social: {
    instagram: '#',
    linkedin: '#',
    github: 'https://github.com/Carlosrafael426',
  },
};

/* ---------------- NAV ---------------- */
export const NAV_LINKS: NavItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
];

/* ---------------- HERO ---------------- */
export const HERO = {
  badge: 'desenvolvimento_de_software',
  title: 'Transformamos ideias em',
  highlight: 'soluções digitais.',
  lead:
    'Na LifeSolutions, desenvolvemos sistemas, sites e plataformas que impulsionam o seu negócio. Tecnologia, performance e um time que realmente se importa com o seu resultado.',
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
    desc: 'Sua ideia, do jeito que você precisa. Sistemas sob medida para otimizar seus processos.',
    icon: CodeXml,
  },
  {
    title: 'Plataformas SaaS',
    desc: 'Soluções em nuvem, escaláveis e prontas para o futuro do seu negócio.',
    icon: Cloud,
  },
  {
    title: 'Sites e Landing Pages',
    desc: 'Design moderno, alta performance e foco em conversão.',
    icon: Monitor,
  },
  {
    title: 'Automações e Integrações',
    desc: 'Conecte seus sistemas e elimine tarefas manuais. Mais tempo para o que importa.',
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
  allHref: 'https://github.com/Carlosrafael426?tab=repositories',
};

/* As imagens são recortes do layout; os links apontam para os repositórios
 * porque os deploys na Vercel (finance-mate-mauve, marciaporto) estão fora do ar. */
export const PROJECTS: Project[] = [
  {
    title: 'Finance Mate',
    subtitle: 'SaaS • Finanças Pessoais',
    image: financeMateImg,
    href: 'https://github.com/Carlosrafael426/FinanceMate',
  },
  {
    title: 'Task Mate',
    subtitle: 'Organização e Produtividade',
    image: taskMateImg,
    href: 'https://github.com/Carlosrafael426/TaskMate',
  },
  {
    title: 'Marcia Porto Cakes',
    subtitle: 'Site Institucional',
    image: marciaImg,
    href: 'https://github.com/Carlosrafael426/Marcia_porto',
  },
];

/* ---------------- SOBRE ---------------- */
export const ABOUT = {
  kicker: 'Sobre a LifeSolutions',
  title: 'Tecnologia com propósito.',
  paragraphs: [
    'Somos uma equipe apaixonada por tecnologia e por resolver problemas reais. Acreditamos que o software pode simplificar processos, melhorar experiências e abrir novas possibilidades.',
    'Na LifeSolutions, unimos criatividade, técnica e compromisso para transformar ideias em soluções digitais que fazem a diferença.',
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
    'A LifeSolutions cria sistemas, sites, plataformas e automações sob medida para fazer o seu negócio vender mais, trabalhar menos no manual e crescer com segurança. Você fala com quem desenvolve: sem intermediários, sem enrolação e com tudo combinado por escrito.',
    'Quer saber como a tecnologia pode ajudar a sua empresa? Vamos bater um papo. É rápido, é de graça e sem nenhum compromisso: você conhece nosso jeito de trabalhar e sai com ideias novas, fechando ou não com a gente.',
  ],
  perks: ['Conversa 100% gratuita', 'Sem compromisso', 'Resposta rápida'],
  cta: 'Conversar no WhatsApp',
  message: 'Olá! Vim pelo site da LifeSolutions e gostaria de conhecer o trabalho de vocês, sem compromisso.',
};
