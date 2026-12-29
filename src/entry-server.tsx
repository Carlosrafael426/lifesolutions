/* Entrada da pré-renderização (só no build, roda no Node): gera o HTML do site para o Google
 * e para quem abre a página ler o conteúdo antes do JavaScript. Ver scripts/prerender.mjs.
 * Não passa pelo recarregamento rápido do dev server, então a regra abaixo não se aplica. */
/* eslint-disable react/only-export-components */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { ProductsPage } from './ProductsPage';
import type { PageKey } from './data/seo';

export { PAGES, SITE_URL, headTags } from './data/seo';

export function render(page: PageKey): string {
  return renderToString(
    <StrictMode>
      {page === 'products' ? <ProductsPage /> : <App />}
    </StrictMode>,
  );
}
