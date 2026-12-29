import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { whatsappUrl } from '../data/content';
import { PRODUCTS, PRODUCTS_PAGE, type Product } from '../data/products';
import { WhatsappIcon } from './SocialIcons';

const L = PRODUCTS_PAGE.labels;
const tabId = (p: Product) => `aba-${p.id}`;
const panelId = (p: Product) => `painel-${p.id}`;

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-[12px] font-medium uppercase tracking-[0.18em] text-cyan-pale">{children}</h3>
);

const ProductPanel: React.FC<{ product: Product; eager: boolean }> = ({ product: p, eager }) => (
  <>
    <figure>
      <img
        src={p.image}
        alt={p.alt}
        width={1200}
        height={720}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="aspect-[5/3] w-full rounded-2xl border border-cyan/20 object-cover"
      />
      <figcaption className="mt-2 text-[11px] text-muted">{PRODUCTS_PAGE.imageNote}</figcaption>
    </figure>

    <p className="mt-7 text-[13px] font-medium text-cyan">{p.name}</p>
    <h2 className="mt-2 max-w-[680px] text-[26px] font-semibold leading-[1.2] sm:text-[32px]">{p.title}</h2>
    {p.paragraphs.map((t) => (
      <p key={t} className="mt-4 max-w-[700px] text-[15px] leading-[1.7] text-text/90">
        {t}
      </p>
    ))}

    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
      <a
        href={whatsappUrl(p.message)}
        target="_blank"
        rel="noopener"
        className="btn-gradient inline-flex h-[50px] items-center gap-3 rounded-full px-7 text-[14px] font-semibold transition-transform hover:-translate-y-0.5"
      >
        <WhatsappIcon className="h-7 w-7 shrink-0" />
        {PRODUCTS_PAGE.cta}
      </a>
      <span className="text-[13px] text-text-2">{PRODUCTS_PAGE.ctaNote}</span>
    </div>

    <div className="mt-11">
      <SectionTitle>{L.steps}</SectionTitle>
      <ol className="mt-4 grid gap-4 md:grid-cols-3">
        {p.steps.map((s, i) => (
          <li key={s.title} className="glass-card rounded-[14px] p-5">
            <span className="font-mono text-[20px] text-cyan" aria-hidden="true">
              {i + 1}
            </span>
            <h4 className="mt-2 text-[15px] font-medium">{s.title}</h4>
            <p className="mt-1.5 text-[13px] leading-[1.6] text-text-2">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>

    <div className="mt-11 grid gap-10 md:grid-cols-[1.25fr_1fr]">
      <div>
        <SectionTitle>{L.features}</SectionTitle>
        <ul className="mt-4 space-y-3">
          {p.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-[14px] leading-[1.5]">
              <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-cyan" strokeWidth={2.2} />
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <SectionTitle>{L.audience}</SectionTitle>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.audience.map((a) => (
            <li key={a} className="rounded-full border border-white/15 bg-bg/70 px-3.5 py-1.5 text-[13px] text-text/90">
              {a}
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="mt-11 rounded-[14px] border border-cyan/25 bg-[#04161e]/90 p-6">
      <SectionTitle>{L.faq}</SectionTitle>
      <p className="mt-3 text-[16px] font-medium">{p.faq.q}</p>
      <p className="mt-2 max-w-[680px] text-[14px] leading-[1.7] text-text-2">{p.faq.a}</p>
    </div>
  </>
);

/** Lista de produtos + conteúdo que troca na própria página (sem modal).
 * Todos os textos ficam no HTML (o Google lê os oito); o CSS mostra só o escolhido. O produto
 * escolhido vai para o endereço (/produtos/#loja-virtual), para dar para mandar o link certo. */
export const ProductsBrowser: React.FC = () => {
  const [active, setActive] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // abre no produto do endereço, e acompanha se ele mudar com a página aberta
  useEffect(() => {
    const read = () => {
      const i = PRODUCTS.findIndex((p) => p.id === window.location.hash.slice(1));
      if (i >= 0) setActive(i);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  // no celular a lista rola para o lado: mantém o escolhido à vista (sem mexer na rolagem da página)
  useEffect(() => {
    const tab = tabs.current[active];
    const list = tab?.parentElement;
    if (tab && list) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2 });
  }, [active]);

  const select = useCallback((i: number) => {
    setActive(i);
    // pathname explícito: a página tem <base href="../">, e só "#id" apontaria para a inicial
    window.history.replaceState(null, '', `${window.location.pathname}#${PRODUCTS[i].id}`);
    // se a pessoa já desceu no texto, volta para o começo do novo produto
    const top = topRef.current;
    if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = PRODUCTS.length;
    const to: Record<string, number> = {
      ArrowDown: (active + 1) % n,
      ArrowRight: (active + 1) % n,
      ArrowUp: (active - 1 + n) % n,
      ArrowLeft: (active - 1 + n) % n,
      Home: 0,
      End: n - 1,
    };
    if (!(e.key in to)) return;
    e.preventDefault();
    select(to[e.key]);
    tabs.current[to[e.key]]?.focus({ preventScroll: true });
  };

  const prev = PRODUCTS[active - 1];
  const next = PRODUCTS[active + 1];

  return (
    <div ref={topRef} className="scroll-mt-20 lg:scroll-mt-28">
      <div className="container-ls grid grid-cols-1 gap-8 lg:grid-cols-[290px_minmax(0,1fr)] lg:items-start lg:gap-12">
        <div
          role="tablist"
          aria-label={L.list}
          onKeyDown={onKeyDown}
          className="products-tabs sticky top-20 z-20 -mx-5 flex gap-2 overflow-x-auto px-5 py-3 sm:-mx-6 sm:px-6 lg:top-28 lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:p-0"
        >
          {PRODUCTS.map((p, i) => {
            const on = i === active;
            const Icon = p.icon;
            return (
              <button
                key={p.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={tabId(p)}
                aria-selected={on}
                aria-controls={panelId(p)}
                tabIndex={on ? 0 : -1}
                onClick={() => select(i)}
                className={`flex shrink-0 cursor-pointer items-center gap-3 rounded-full border px-4 py-2.5 text-left transition-colors lg:rounded-xl lg:py-3 ${
                  on ? 'border-cyan/60 bg-[#06222b] text-text' : 'border-white/10 bg-[#04111a] text-text-2 hover:border-cyan/30 hover:text-text'
                }`}
              >
                <Icon className={`h-5 w-5 shrink-0 ${on ? 'text-cyan' : ''}`} strokeWidth={1.6} />
                <span>
                  <span className="block whitespace-nowrap text-[13.5px] font-medium">{p.name}</span>
                  <span className="mt-0.5 hidden text-[11.5px] text-text-2 lg:block">{p.short}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="min-w-0">
          {PRODUCTS.map((p, i) => (
            <div
              key={p.id}
              role="tabpanel"
              id={panelId(p)}
              aria-labelledby={tabId(p)}
              hidden={i !== active}
              className="animate-card-in"
            >
              <ProductPanel product={p} eager={i === 0} />
            </div>
          ))}

          <nav aria-label="Outros produtos" className="mt-8 flex justify-between gap-4 border-t border-white/10 pt-6">
            {prev ? (
              <button type="button" onClick={() => select(active - 1)} className="group flex cursor-pointer items-center gap-3 text-left">
                <ArrowLeft className="h-5 w-5 shrink-0 text-cyan transition-transform group-hover:-translate-x-1" />
                <span>
                  <span className="block text-[12px] text-text-2">{L.prev}</span>
                  <span className="block text-[14px] font-medium">{prev.name}</span>
                </span>
              </button>
            ) : (
              <span />
            )}
            {next && (
              <button type="button" onClick={() => select(active + 1)} className="group flex cursor-pointer items-center gap-3 text-right">
                <span>
                  <span className="block text-[12px] text-text-2">{L.next}</span>
                  <span className="block text-[14px] font-medium">{next.name}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-cyan transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </nav>
        </div>
      </div>
    </div>
  );
};
