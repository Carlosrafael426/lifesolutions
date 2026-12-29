# LifeSolutionsTech — site institucional

Site da **LifeSolutionsTech**, empresa de desenvolvimento de software: sistemas personalizados,
plataformas SaaS, sites e landing pages, automações, aplicativos e hospedagem.

Duas páginas (a inicial e a de [Produtos](#página-de-produtos)), só front-end (não há back-end aqui), **pré-renderizadas no build** para o Google ler o
conteúdo inteiro (ver [SEO](#seo)). O visual segue o layout aprovado (tema escuro, ciano, metais cromados).

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) (build e servidor de desenvolvimento)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) para ícones (Instagram e WhatsApp são SVGs próprios em `src/components/SocialIcons.tsx`)
- Fontes: [Sora](https://fonts.google.com/specimen/Sora) e JetBrains Mono, **servidas pelo próprio site** ([`src/fonts.css`](src/fonts.css), arquivos dos pacotes `@fontsource`, idênticos aos do Google Fonts; só os pesos usados)

## Seções

Início (hero + barra de diferenciais) · Soluções · Projetos em destaque (carrossel) · Sobre · Contato · Rodapé.

## Onde mexer

| O quê | Onde |
| --- | --- |
| Todos os textos, serviços, projetos e números | [`src/data/content.ts`](src/data/content.ts) |
| **Contatos (telefone, WhatsApp, Instagram)** | objeto `CONTACT` em `src/data/content.ts` — telefone/WhatsApp reais; o site não mostra e-mail; **`instagram` fica vazio até o perfil existir** (o ícone aparece, sem link) |
| Textos da página de Produtos | [`src/data/products.ts`](src/data/products.ts) |
| Título, descrição no Google, cartão de compartilhamento, dados estruturados | [`src/data/seo.ts`](src/data/seo.ts) |
| Endereço oficial do site (canonical, sitemap) | `VITE_SITE_URL` em [`.env`](.env) |
| Cores e estilos compartilhados | `:root` em [`src/index.css`](src/index.css) |
| Imagens | [`src/assets/img/`](src/assets/img/) |

As imagens (metais e foto do escritório) foram recortadas
do próprio layout, que tem só 1024px de largura. Para ficarem nítidas em telas grandes,
basta substituir os arquivos por versões em alta resolução **com o mesmo nome**.

As imagens dos projetos (`project-*.webp`) são montagens de notebook e celular feitas com prints
dos sites no ar, em 672×416 (o dobro do tamanho do card, para ficarem nítidas em telas retina). Para um projeto novo,
use uma imagem nessa proporção (cerca de 1,6:1) e cadastre-o em `PROJECTS`, no `content.ts`.
Card com `href` vira link para o site; sem `href`, fica sem link e sem a seta.

### Página de Produtos

Fica em `/produtos/` ([`produtos/index.html`](produtos/index.html), [`src/ProductsPage.tsx`](src/ProductsPage.tsx)).
A lista fica fixa e o conteúdo troca na própria página; cada produto tem link direto, por exemplo
`/produtos/#crm-de-vendas`. Para criar ou mudar um produto, edite `PRODUCTS` em `src/data/products.ts`.

- A página usa `<base href="../">`: todos os caminhos saem da raiz do site, iguais aos da inicial.
- Imagens em `src/assets/img/products/`, 1200×720. São telas dos projetos com marcas e nomes trocados e
  números de exemplo. Não há nome de cliente nesta página (decisão do Carlos).
- Fotos de fundo, do StockSnap, em domínio público (CC0): bot (https://stocksnap.io/photo/girl-texting-X4ZDHRVEGL) e SaaS (https://stocksnap.io/photo/laptop-working-DOLNAISHLZ).

### Rede neural de fundo

O site inteiro tem uma rede neural 3D animada atrás do conteúdo ([`src/lib/neuralNet.ts`](src/lib/neuralNet.ts)),
e o hero tem nós de serviço presos a ela que abrem um card (textos em `HERO_NODES`, em `content.ts`).
Ela foi feita para rodar em qualquer máquina:

- **um único canvas**, fixo e do tamanho da janela (nunca da altura da página);
- o brilho dos nós é desenhado uma vez e só "carimbado" a cada quadro; as linhas saem em ~12 traços por quadro;
- sem `backdrop-filter`, `mix-blend-mode` ou filtros CSS sobre o canvas (as imagens decorativas são WebP com transparência);
- **qualidade automática**: celulares e máquinas modestas já começam num nível mais leve, e se os quadros
  atrasarem o motor reduz sozinho nós, resolução e quadros por segundo;
- pausa com a aba escondida; com "reduzir movimento", mostra um quadro parado;
- com o hero fora da tela, as pílulas de serviço não são atualizadas e o cursor e a bolinha do selo pausam
  (custo de estilo zero enquanto se lê o resto da página).

Os ajustes (cores, velocidade, densidade, níveis de qualidade) ficam nas constantes do topo de `neuralNet.ts`.

A seção de contato não tem formulário: o botão abre o WhatsApp com a mensagem pronta
(`CONTACT_INTRO.message`), no número de `CONTACT.whatsapp`.

## SEO

- **Pré-renderização:** `npm run build` gera o site normal, depois um build para Node
  ([`src/entry-server.tsx`](src/entry-server.tsx)) e por fim [`scripts/prerender.mjs`](scripts/prerender.mjs),
  que grava o HTML pronto em `dist/index.html`. No navegador o React só "assume" esse HTML (`hydrateRoot`).
  Por isso o que é renderizado precisa ser igual no Node e no navegador: nada de ler `window` durante o
  render (o carrossel de projetos decide quantos cards mostra só com CSS, por exemplo).
- **`<head>`:** título, descrição, canonical, Open Graph/Twitter e dados estruturados (schema.org:
  `Organization` com os serviços, `WebSite`, `WebPage`) saem de [`src/data/seo.ts`](src/data/seo.ts) e
  entram no bloco `<!--app-head-->` do `index.html`.
- **`sitemap.xml` e `robots.txt`** são gerados no build com o endereço de `VITE_SITE_URL`.
- **`public/`:** `og-image.jpg` (cartão 1200×630 do WhatsApp/Instagram/Facebook), favicon quadrado,
  `apple-touch-icon.png`, `icon-192/512.png` e `site.webmanifest`. Os ícones e o cartão vêm do
  logo em alta (2048 px).
- **Varredura de abertura:** quem decide se ela roda é o script no `<head>` do `index.html` (antes da
  primeira pintura, para o HTML pré-renderizado não piscar). Robôs de busca e "reduzir movimento" não a veem.
  O movimento é feito com `transform` (não conta como layout pulando, o CLS do Google).

## Peso e desempenho

Medido em 2026-12-21 (build de produção, primeira visita sem cache): **464 kB em 16 arquivos**, todos do
próprio site. Animação a 60 quadros/s num PC comum (~15% de CPU) e também sem placa de vídeo; num PC fraco
sem placa de vídeo, a qualidade automática da rede segura ~30 quadros/s.

Otimizações feitas sem mudar nada do visual (conferido pixel a pixel com as animações congeladas, diferença
máxima de 2/255 em bordas): fontes locais com só os pesos usados, logo em WebP sem perda, pausas fora da tela
(acima) e a varredura de abertura animada por `transform`.

Não use `<link rel="preload">` para a fonte: medido, a fonte chegando antes muda o serrilhado das pílulas do
hero (camada própria por causa do `will-change`).

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3030
npm run build    # build de produção em dist/
npm run preview  # serve o build localmente
npm run lint     # oxlint
```

## Deploy

`vite.config.ts` usa `base: './'` (caminhos relativos), então o build funciona em qualquer
host, inclusive GitHub Pages em subpasta. O workflow
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publica no GitHub Pages a cada push na `main`
(https://carlosrafael426.github.io/lifesolutions/) e passa
ao build o endereço real do Pages (`VITE_SITE_URL`), para o canonical e o sitemap apontarem para ele.
Em outro host, defina `VITE_SITE_URL` no ambiente do build (ou no `.env`).

---

© LifeSolutionsTech
