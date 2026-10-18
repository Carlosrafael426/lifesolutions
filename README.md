# LifeSolutions — site institucional

Site da **LifeSolutions**, empresa de desenvolvimento de software: sistemas personalizados,
plataformas SaaS, sites e landing pages, automações, aplicativos e hospedagem.

Página única, só front-end (não há back-end aqui). O visual segue o layout aprovado
(tema escuro, ciano, metais cromados).

## Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) (build e servidor de desenvolvimento)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) para ícones (Instagram, LinkedIn, GitHub e WhatsApp são SVGs próprios em `src/components/SocialIcons.tsx`)
- Fonte: [Sora](https://fonts.google.com/specimen/Sora) (Google Fonts)

## Seções

Início (hero + barra de diferenciais) · Soluções · Projetos em destaque (carrossel) · Sobre · Contato · Rodapé.

## Onde mexer

| O quê | Onde |
| --- | --- |
| Todos os textos, serviços, projetos e números | [`src/data/content.ts`](src/data/content.ts) |
| **Contatos (e-mail, telefone, WhatsApp, redes)** | objeto `CONTACT` em `src/data/content.ts` — telefone/WhatsApp reais; **e-mail, Instagram e LinkedIn ainda são placeholders** |
| Cores e estilos compartilhados | `:root` em [`src/index.css`](src/index.css) |
| Imagens | [`src/assets/img/`](src/assets/img/) |

As imagens (metais, foto do escritório, logo e telas dos projetos) foram recortadas
do próprio layout, que tem só 1024px de largura. Para ficarem nítidas em telas grandes,
basta substituir os arquivos por versões em alta resolução **com o mesmo nome**.

O hero usa um vídeo (`src/assets/video/hero.mp4`, convertido de um GIF): a animação toca uma vez
ao abrir o site e depois fica num vai-e-volta suave da parte final (ver `src/components/HeroVideo.tsx`;
o arquivo já termina com esse trecho de trás para frente). A capa (`hero-poster.jpg`) aparece
enquanto o vídeo carrega e para quem ativou "reduzir movimento".

O formulário de contato não envia nada para servidor: ele abre o WhatsApp com a mensagem
pronta, no número de `CONTACT.whatsapp`.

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
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publica no GitHub Pages a cada push.

---

© LifeSolutions
