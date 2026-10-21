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

### Rede neural de fundo

O site inteiro tem uma rede neural 3D animada atrás do conteúdo ([`src/lib/neuralNet.ts`](src/lib/neuralNet.ts)),
e o hero tem nós de serviço presos a ela que abrem um card (textos em `HERO_NODES`, em `content.ts`).
Ela foi feita para rodar em qualquer máquina:

- **um único canvas**, fixo e do tamanho da janela (nunca da altura da página);
- o brilho dos nós é desenhado uma vez e só "carimbado" a cada quadro; as linhas saem em ~12 traços por quadro;
- sem `backdrop-filter`, `mix-blend-mode` ou filtros CSS sobre o canvas (as imagens decorativas são WebP com transparência);
- **qualidade automática**: celulares e máquinas modestas já começam num nível mais leve, e se os quadros
  atrasarem o motor reduz sozinho nós, resolução e quadros por segundo;
- pausa com a aba escondida; com "reduzir movimento", mostra um quadro parado.

Os ajustes (cores, velocidade, densidade, níveis de qualidade) ficam nas constantes do topo de `neuralNet.ts`.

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
