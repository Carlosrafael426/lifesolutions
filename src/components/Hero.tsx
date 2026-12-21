import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FEATURES, HERO, HERO_NODES } from '../data/content';
import { heroBridge } from '../lib/neuralNet';

/* Hero no formato do projeto DevClub: texto à esquerda, rede neural 3D (o fundo do site, ver
 * NeuralBackground) com nós de serviço que abrem um card, e uma varredura de abertura que
 * "revela" a cena uma vez por sessão.
 *
 * Quem decide se a varredura roda é o script no <head> do index.html (marca <html data-scan>),
 * antes da primeira pintura: o HTML pré-renderizado já nasce com o conteúdo coberto pelo CSS,
 * sem piscar o texto antes do JavaScript chegar. Se o JS não carregar, o CSS revela tudo sozinho. */

const SCAN_KEY = 'ls_hero_scan_seen'; // o mesmo nome do script do index.html
const SCAN_MS = 3100;
/** Se o JS chegar depois disto, a animação de segurança do CSS já mostrou o conteúdo: não varre. */
const SCAN_LATE_MS = 4500;
const easeInOut = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

export const Hero: React.FC = () => {
  const rootRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const openRef = useRef(-1); // lido pelo canvas a cada quadro; state chegaria tarde
  const [open, setOpen] = useState(-1);
  const [pinned, setPinned] = useState(-1);
  const [nodesIn, setNodesIn] = useState(false);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // Liga os nós de serviço à rede: posição medida só quando o layout muda (não a cada quadro)
  useLayoutEffect(() => {
    const field = fieldRef.current;
    if (!field) return;
    const box = { left: 0, top: 0, w: 0, h: 0, desktop: true };
    const measure = () => {
      const r = field.getBoundingClientRect();
      box.left = r.left + window.scrollX;
      box.top = r.top + window.scrollY;
      box.w = r.width;
      box.h = r.height;
      box.desktop = window.matchMedia('(min-width: 1024px)').matches;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(field);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => {});

    heroBridge.anchors = () =>
      HERO_NODES.map((n, i) => {
        const [px, py] = box.desktop ? n.pos : n.posMobile;
        return {
          x: box.left + px * box.w - window.scrollX,
          y: box.top + py * box.h - window.scrollY,
          color: n.accent,
          open: openRef.current === i,
        };
      });
    // a pílula flutua junto com o brilho desenhado no canvas (transform não mexe no layout)
    heroBridge.onFloat = (i, dx, dy) => {
      const el = nodeRefs.current[i];
      if (el) el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    };

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      heroBridge.anchors = null;
      heroBridge.onFloat = null;
    };
  }, []);

  // Fora da tela, as animações em loop do hero (cursor piscando e bolinha pulsando) pausam: sem
  // isso o navegador recalcula o estilo delas 60 vezes por segundo mesmo com ninguém vendo.
  // Voltam a piscar iguais quando o hero reaparece (index.css, [data-away]).
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) delete root.dataset.away;
      else root.dataset.away = '';
    });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  // Varredura de abertura: uma vez por sessão, sem biblioteca de animação (só CSS vars num rAF)
  useLayoutEffect(() => {
    const root = rootRef.current;
    const content = contentRef.current;
    const scan = scanRef.current;
    if (!root || !content || !scan) return;

    const html = document.documentElement;
    const finish = () => {
      html.removeAttribute('data-scan');
      content.style.clipPath = '';
      content.style.animation = '';
      heroBridge.reveal = 1;
      scan.classList.add('is-done');
      setNodesIn(true);
    };
    if (!html.hasAttribute('data-scan') || performance.now() > SCAN_LATE_MS) {
      scan.style.display = 'none';
      finish();
      return;
    }

    // daqui em diante o JS controla o recorte (estilo inline) e a animação de segurança sai
    content.style.animation = 'none';
    content.style.clipPath = 'inset(0 0 100% 0)';
    heroBridge.reveal = 0;
    const height = root.getBoundingClientRect().height;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / SCAN_MS);
      const y = -40 + easeInOut(k) * (height + 80);
      const pct = Math.min(100, Math.max(0, (y / height) * 100));
      scan.style.setProperty('--scan-y', `${y}px`);
      scan.style.setProperty('--scan-pct', `${Math.round(pct)}`);
      content.style.clipPath = `inset(0 0 ${100 - pct}% 0)`;
      heroBridge.reveal = Math.min(1, pct / 70);
      if (k < 1) {
        raf = requestAnimationFrame(step);
      } else {
        try {
          sessionStorage.setItem(SCAN_KEY, '1');
        } catch {
          /* ignora */
        }
        finish();
      }
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      content.style.clipPath = '';
      content.style.animation = '';
      heroBridge.reveal = 1;
    };
  }, []);

  const enter = (i: number) => setOpen(i);
  const leave = (i: number) => {
    if (pinned !== i) setOpen((cur) => (cur === i ? -1 : cur));
  };
  const toggle = (i: number) => {
    if (pinned === i) {
      setPinned(-1);
      setOpen(-1);
    } else {
      setPinned(i);
      setOpen(i);
    }
  };
  const close = () => {
    setPinned(-1);
    setOpen(-1);
  };

  return (
    <section
      ref={rootRef}
      id="inicio"
      className="hero relative flex min-h-[100svh] flex-col overflow-hidden"
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      {/* halo escuro atrás do texto e vinheta: legibilidade sem esconder a rede */}
      <div aria-hidden="true" className="hero-halo pointer-events-none absolute inset-0" />

      <div ref={contentRef} className="hero-content relative z-[3] flex flex-1 flex-col">
        <div className="container-ls flex flex-1 flex-col gap-8 pt-28 pb-6 lg:flex-row lg:items-center lg:gap-14 lg:pt-28">
          <div className="max-w-[500px] shrink-0">
            <span className="hero-badge inline-flex items-center gap-2 rounded-md px-3.5 py-[5px] font-mono text-[13px] text-cyan">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" aria-hidden="true" />
              {HERO.badge}
              <span className="hero-caret" aria-hidden="true">_</span>
            </span>
            <h1 className="mt-5 text-[clamp(2.15rem,4.7vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.01em] text-text">
              {HERO.title} <span className="text-cyan">{HERO.highlight}</span>
            </h1>
            <p className="mt-5 max-w-[440px] text-[15px] leading-[1.65] text-text-2">{HERO.lead}</p>

            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href="#contato" className="hero-cta group inline-flex items-center gap-3 rounded-[10px] px-5 py-3 text-[14px] font-semibold">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#03161c]">
                  <ArrowRight className="h-3.5 w-3.5 text-cyan" />
                </span>
                <span className="transition-transform duration-300 group-hover:scale-[0.965]">Solicite um orçamento</span>
              </a>
              <a href="#solucoes" className="text-[13px] font-medium text-cyan transition-opacity hover:opacity-80">
                Ver todas as soluções →
              </a>
            </div>
          </div>

          {/* área da rede onde ficam os nós de serviço */}
          <div
            ref={fieldRef}
            className={`hero-field relative h-[300px] min-w-0 shrink-0 sm:h-[380px] lg:h-[470px] lg:flex-1 ${nodesIn ? 'is-in' : ''}`}
          >
            {HERO_NODES.map((n, i) => (
              <div
                key={n.nome}
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                className={`node ${open === i ? 'is-open' : ''}`}
                data-accent={n.accent}
                style={{ '--x': `${n.pos[0] * 100}%`, '--y': `${n.pos[1] * 100}%`, '--mx': `${n.posMobile[0] * 100}%`, '--my': `${n.posMobile[1] * 100}%` } as React.CSSProperties}
                onMouseEnter={() => enter(i)}
                onMouseLeave={() => leave(i)}
              >
                <div className="node__inner" style={{ transitionDelay: `${i * 110}ms` }}>
                  <button
                    type="button"
                    className="node__pill"
                    onClick={() => toggle(i)}
                    onFocus={() => enter(i)}
                    onBlur={() => leave(i)}
                    aria-expanded={open === i}
                  >
                    <span className="node__dot" aria-hidden="true" />
                    <span className="node__name">{n.nome}</span>
                  </button>
                  <div className="node__card" role="note">
                    <div className="node__head">
                      <span className="node__sigla" aria-hidden="true">
                        {n.sigla}
                      </span>
                      <span className="node__title">{n.nome}</span>
                    </div>
                    <p className="node__text">{n.texto}</p>
                    <div className="node__tags">
                      {n.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* barra de diferenciais, no rodapé do hero */}
        <div className="container-ls pb-8 lg:pb-10">
          <ul className="features-bar relative grid grid-cols-2 gap-y-6 rounded-2xl px-4 py-6 sm:px-6 lg:mr-[9px] lg:h-24 lg:grid-cols-[303fr_329fr_315fr_339fr] lg:gap-y-0 lg:px-0 lg:py-0">
            {FEATURES.map(({ icon: Icon, lines }, i) => (
              <li key={lines[0]} className="relative flex items-center gap-4 lg:justify-center lg:gap-[26px]">
                {i > 0 && <span className="absolute left-0 top-1/2 hidden h-9 w-px -translate-y-1/2 bg-[#304447] lg:block" />}
                <Icon className="icon-glow h-8 w-8 shrink-0 text-cyan lg:h-10 lg:w-10" strokeWidth={1.4} />
                <span className="text-[12.5px] leading-5 text-text lg:text-[13px]">
                  {lines[0]}{' '}
                  <br />
                  {lines[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* varredura de abertura */}
      <div ref={scanRef} className="scan" aria-hidden="true">
        <div className="scan__glow" />
        <div className="scan__line" />
        <div className="scan__bracket scan__bracket--l" />
        <div className="scan__bracket scan__bracket--r" />
        <div className="scan__readout" />
      </div>
    </section>
  );
};
