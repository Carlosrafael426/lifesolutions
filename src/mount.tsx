import { StrictMode, type ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './fonts.css';
import './index.css';

/** Liga o React à página (usado pela inicial e pela de Produtos). */
export function mount(page: ReactNode) {
  const root = document.getElementById('root')!;
  const app = <StrictMode>{page}</StrictMode>;

  // No build o HTML já vem pré-renderizado: o React só "assume" a página (hidratação).
  // No `npm run dev` a div chega vazia e o React desenha tudo.
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
