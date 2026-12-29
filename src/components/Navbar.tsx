import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { Logo } from './Logo';

/** Qual seção está no meio da tela agora (para acender o link do menu). */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const SECTION_IDS = NAV_LINKS.filter((l) => l.href.startsWith('#')).map((l) => l.href.slice(1));

/** `current`: link da página aberta, quando não é a inicial (lá quem decide é a seção na tela). */
export const Navbar: React.FC<{ current?: string }> = ({ current }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const section = useActiveSection(SECTION_IDS);
  const active = current ?? `#${section}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // No topo o menu deixa a rede neural aparecer por trás; ao rolar, fica quase sólido.
  // (sem backdrop-filter: desfocar o canvas animado a cada quadro pesa em máquinas modestas)
  const translucent = !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/[0.05] transition-[background-color] duration-300 ${
        translucent ? 'nav-top' : 'nav-solid'
      }`}
    >
      <nav aria-label="Principal" className="container-ls flex h-20 items-center lg:h-24">
        <Logo />

        <ul className="ml-10 hidden items-center gap-6 lg:flex xl:ml-16 xl:gap-8">
          {NAV_LINKS.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? (current ? 'page' : 'location') : undefined}
                  className={`text-[13.5px] font-medium transition-colors ${
                    isActive ? 'text-cyan' : 'text-text hover:text-cyan'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href="#contato"
          className="btn-outline ml-auto hidden h-[42px] w-[185px] items-center justify-center gap-2.5 rounded-full text-[12px] font-semibold transition-colors sm:inline-flex lg:hidden xl:inline-flex"
        >
          Vamos conversar
          <ArrowRight className="h-3.5 w-3.5" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="ml-auto grid h-10 w-10 place-items-center rounded-lg border border-line text-text sm:ml-4 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/[0.05] bg-bg-nav lg:hidden">
          <ul className="container-ls flex flex-col py-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 text-[15px] ${active === l.href ? 'text-cyan' : 'text-text'}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2 pb-1 sm:hidden">
              <a
                href="#contato"
                onClick={() => setOpen(false)}
                className="btn-gradient flex h-11 items-center justify-center gap-2 rounded-full text-[13px] font-semibold"
              >
                Vamos conversar
                <ArrowRight className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};
