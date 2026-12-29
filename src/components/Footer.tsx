import React from 'react';
import { NAV_LINKS } from '../data/content';
import { Logo } from './Logo';

/** O HTML é gerado no build, com o ano daquele dia. O React não corrige sozinho um texto diferente
 * na hidratação (só cala o alerta), então o ano certo é gravado quando a página abre. */
const CurrentYear: React.FC = () => {
  const year = String(new Date().getFullYear());
  return (
    <span
      suppressHydrationWarning
      ref={(el) => {
        if (el) el.textContent = year;
      }}
    >
      {year}
    </span>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#01070d]/90">
      <div className="h-px bg-[#15a8b4] shadow-[0_0_10px_rgba(21,168,180,0.7)]" />
      <div className="container-ls flex flex-col items-center gap-6 py-8 lg:h-[113px] lg:flex-row lg:py-0 lg:pb-4">
        <Logo size="sm" className="lg:-ml-1.5" />

        <nav aria-label="Rodapé" className="lg:ml-[218px]">
          <ul className="flex flex-wrap justify-center gap-x-[27px] gap-y-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[10.5px] font-semibold text-text/90 transition-colors hover:text-cyan">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4 lg:ml-auto min-[1440px]:-mr-5">
          <p className="text-[10px] text-text-2">
            © <CurrentYear /> LifeSolutionsTech. Todos os direitos reservados.
          </p>
          <span className="hidden h-px w-[30px] bg-cyan lg:block" />
        </div>
      </div>
    </footer>
  );
};
