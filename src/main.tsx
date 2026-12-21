import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './fonts.css';
import './index.css';
import App from './App.tsx';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// No build o HTML já vem pré-renderizado: o React só "assume" a página (hidratação).
// No `npm run dev` a div chega vazia e o React desenha tudo.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
