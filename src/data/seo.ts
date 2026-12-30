/* ---------------- SEO ----------------
 * Tudo o que o Google lê antes do conteúdo: título da aba, descrição do resultado de busca,
 * cartão de compartilhamento (WhatsApp, Instagram, Facebook, LinkedIn) e dados estruturados.
 * O build injeta isto no <head> do HTML pré-renderizado (scripts/prerender.mjs).
 */
import { CONTACT, SOLUTIONS } from './content';
import { PRODUCTS } from './products';

/** Endereço público do site, sem barra no fim. Vem de VITE_SITE_URL (.env); no GitHub Pages o
 * workflow de deploy passa o endereço real. Canonical, sitemap e cartões dependem dele. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://lifesolutionstech.com.br').replace(/\/+$/, '');

const HOME = `${SITE_URL}/`;
const abs = (path: string) => `${SITE_URL}/${path.replace(/^\.?\//, '')}`;

export const SEO = {
  siteName: 'LifeSolutionsTech',
  /** Até ~60 caracteres aparecem inteiros no Google. As palavras buscadas vêm primeiro. */
  title: 'Criação de Sites, Sistemas e Software Sob Medida | LifeSolutionsTech',
  /** Até ~155 caracteres aparecem inteiros no Google. */
  description:
    'Criação de sites, sistemas web, aplicativos, plataformas SaaS e automações com IA sob medida. Fale direto com quem desenvolve e peça um orçamento grátis.',
  /** Versões do cartão de compartilhamento (pode ser mais "vendedor" que o resultado de busca). */
  shareTitle: 'LifeSolutionsTech | Sites, sistemas e software sob medida',
  shareDescription:
    'Transformamos ideias em soluções digitais: sites, sistemas, aplicativos e automações que impulsionam o seu negócio.',
  /** Imagem do cartão (1200×630, em public/). */
  image: { path: 'og-image.jpg', width: 1200, height: 630, alt: 'LifeSolutionsTech: software, ideias, resultados' },
  logo: { path: 'icon-512.png', width: 512, height: 512 },
};

/** Páginas do site: o build pré-renderiza cada uma e monta o sitemap a partir daqui. */
export const PAGES = {
  home: { path: '', title: SEO.title, description: SEO.description, shareTitle: SEO.shareTitle, shareDescription: SEO.shareDescription },
  products: {
    path: 'produtos/',
    title: 'Bot de Atendimento, Sites, SaaS e Sistemas | LifeSolutionsTech',
    description:
      'Bot de atendimento no WhatsApp, landing page, site, SaaS, sistema de gestão, agendamento, CRM e loja virtual. Tudo sob encomenda, do jeito do seu negócio.',
    shareTitle: 'Produtos sob encomenda | LifeSolutionsTech',
    shareDescription: 'Bots, sites, sistemas e lojas feitos do jeito que o seu negócio precisa. Veja como funciona cada um.',
  },
};
export type PageKey = keyof typeof PAGES;

/** Telefone no formato internacional (+55 41 98864-8412), a partir dos dígitos do WhatsApp. */
const phoneIntl = (() => {
  const d = CONTACT.whatsapp; // 55 + DDD + número
  return `+${d.slice(0, 2)} ${d.slice(2, 4)} ${d.slice(4, -4)}-${d.slice(-4)}`;
})();

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Dados estruturados (schema.org): dizem ao Google quem é a empresa, o que ela faz e como falar com ela. */
export function structuredData(key: PageKey = 'home') {
  const page = PAGES[key];
  const url = HOME + page.path;
  const orgId = `${HOME}#organizacao`;
  const siteId = `${HOME}#site`;
  const image = { '@type': 'ImageObject', url: abs(SEO.image.path), width: SEO.image.width, height: SEO.image.height };

  const organization = {
    '@type': 'Organization',
    '@id': orgId,
    name: SEO.siteName,
    alternateName: 'Life Solutions Tech',
    url: HOME,
    logo: { '@type': 'ImageObject', url: abs(SEO.logo.path), width: SEO.logo.width, height: SEO.logo.height },
    image,
    description: SEO.description,
    slogan: 'Software • Ideias • Resultados',
    telephone: phoneIntl,
    // sem e-mail: o site não divulga e-mail (contato pelo WhatsApp e telefone)
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: phoneIntl,
      contactType: 'customer service',
      areaServed: 'BR',
      availableLanguage: ['Portuguese'],
    },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    knowsAbout: [
      'Desenvolvimento de software',
      'Criação de sites',
      'Landing pages',
      'Sistemas web',
      'Plataformas SaaS',
      'Aplicativos web e mobile',
      'Automação de processos',
      'Inteligência artificial',
      'SEO',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de desenvolvimento de software',
      itemListElement: SOLUTIONS.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.desc, provider: { '@id': orgId }, areaServed: 'BR' },
      })),
    },
    ...(CONTACT.instagram ? { sameAs: [CONTACT.instagram] } : {}),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      { '@type': 'WebSite', '@id': siteId, url: HOME, name: SEO.siteName, inLanguage: 'pt-BR', publisher: { '@id': orgId } },
      {
        '@type': 'WebPage',
        '@id': `${url}#pagina`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': siteId },
        about: { '@id': orgId },
        primaryImageOfPage: image,
      },
      ...(key === 'products'
        ? [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Início', item: HOME },
                { '@type': 'ListItem', position: 2, name: 'Produtos', item: url },
              ],
            },
            {
              '@type': 'ItemList',
              name: 'Produtos da LifeSolutionsTech',
              itemListElement: PRODUCTS.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                item: { '@type': 'Service', name: p.name, description: p.paragraphs[0], url: `${url}#${p.id}`, provider: { '@id': orgId }, areaServed: 'BR' },
              })),
            },
          ]
        : []),
    ],
  };
}

/** Tags do <head> que o build injeta no HTML. */
export function headTags(key: PageKey = 'home'): string {
  const page = PAGES[key];
  const url = HOME + page.path;
  const img = abs(SEO.image.path);
  // "<" escapado: um texto com </script> nunca fecha o bloco antes da hora
  const jsonLd = JSON.stringify(structuredData(key)).replace(/</g, '\\u003c');
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${esc(SEO.siteName)}" />`,
    `<meta property="og:title" content="${esc(page.shareTitle)}" />`,
    `<meta property="og:description" content="${esc(page.shareDescription)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="${SEO.image.width}" />`,
    `<meta property="og:image:height" content="${SEO.image.height}" />`,
    `<meta property="og:image:alt" content="${esc(SEO.image.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.shareTitle)}" />`,
    `<meta name="twitter:description" content="${esc(page.shareDescription)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}
