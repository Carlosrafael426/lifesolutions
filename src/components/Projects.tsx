import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS, PROJECTS_INTRO, type Project } from '../data/content';
import { Button } from './Button';
import { Kicker } from './Kicker';
import { Reveal } from './Reveal';

const pad = (n: number) => String(n).padStart(2, '0');

/* Todos os projetos vão para o HTML (o Google lê todos); quantos aparecem é o CSS que decide:
 * 1 no celular, 2 no tablet, 3 no desktop. Sem medir a tela em JS, o HTML pré-renderizado
 * e o do navegador são iguais. */
const SLOT_CLASS = ['', 'hidden sm:block', 'hidden lg:block'];
const slotClass = (k: number) => SLOT_CLASS[k] ?? 'hidden';

/* Uma seta de cada lado dos cards. No celular elas ficam por cima das bordas da imagem,
 * para o card não encolher. */
const ARROW_CLASS =
  'absolute top-[37%] z-10 grid h-11 w-11 shrink-0 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-cyan/40 bg-[#0c171d] text-cyan transition-colors hover:bg-[#10222a] sm:static sm:h-[49px] sm:w-[49px] sm:translate-y-0';

const ProjectCard: React.FC<{ project: Project }> = ({ project: p }) => {
  const body = (
    <>
      <div className="relative">
        <img
          src={p.image}
          alt={p.alt}
          width={336}
          height={208}
          loading="lazy"
          decoding="async"
          className="aspect-[247/155] w-full object-cover"
        />
        {p.status && (
          <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border border-cyan/45 bg-[#03161c]/85 px-2.5 py-[5px] text-[9.5px] font-semibold uppercase leading-none tracking-[0.08em] text-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
            {p.status}
          </span>
        )}
      </div>
      <div className="flex items-end justify-between gap-3 px-[18px] pt-[15px] pb-[19px]">
        <div>
          <h3 className="text-[13.5px] font-semibold text-text">{p.title}</h3>
          <p className="mt-1 text-[10.5px] text-text-2">{p.subtitle}</p>
        </div>
        {p.href && (
          <ArrowRight className="mb-0.5 h-4 w-4 shrink-0 text-cyan transition-transform group-hover:translate-x-0.5" />
        )}
      </div>
    </>
  );
  const cls = 'group block overflow-hidden rounded-xl border border-[#1b3540]';
  const bg = { background: 'linear-gradient(180deg, #0a1c28 0%, #011018 100%)' };

  return p.href ? (
    <a href={p.href} target="_blank" rel="noopener" className={`${cls} transition-colors hover:border-cyan/40`} style={bg}>
      {body}
    </a>
  ) : (
    <div className={cls} style={bg}>
      {body}
    </div>
  );
};

export const Projects: React.FC = () => {
  const total = PROJECTS.length;
  const [start, setStart] = useState(0);
  // o card novo entra pelo lado de onde vem: "próximo" pela direita, "anterior" pela esquerda
  const [dir, setDir] = useState<'next' | 'prev'>('next');
  const touchX = useRef<number | null>(null);

  const prev = () => {
    setDir('prev');
    setStart((s) => (s - 1 + total) % total);
  };
  const next = () => {
    setDir('next');
    setStart((s) => (s + 1) % total);
  };
  const ordered = PROJECTS.map((_, k) => PROJECTS[(start + k) % total]);

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="relative overflow-x-clip"
      style={{ background: 'linear-gradient(180deg, rgba(9,28,38,0.82) 0%, rgba(3,21,29,0.7) 28%, rgba(1,10,17,0.62) 70%, rgba(1,10,16,0.66) 100%)' }}
    >
      <div className="glow-line" />
      <div className="container-ls grid grid-cols-1 gap-10 py-16 lg:pt-[38px] lg:pb-[42px] xl:grid-cols-[minmax(0,1fr)_905px] xl:items-center xl:gap-x-6">
        <Reveal from="left">
          <Kicker>{PROJECTS_INTRO.kicker}</Kicker>
          <h2 id="projetos-titulo" className="mt-2.5 text-[25px] font-medium leading-8">
            <span className="block text-[#d6fbfd]">{PROJECTS_INTRO.title[0]}</span>{' '}
            <span className="block">{PROJECTS_INTRO.title[1]}</span>
          </h2>
          <p className="mt-4 max-w-[360px] text-[12.5px] leading-[19px] text-text/90">{PROJECTS_INTRO.text}</p>
          <div className="mt-6">
            <Button href="#contato" variant="outline" className="h-[41px] w-[201px] px-5">
              {PROJECTS_INTRO.cta}
            </Button>
          </div>
        </Reveal>

        <div>
          <div className="relative flex items-center gap-4">
            <button type="button" onClick={prev} aria-label="Projeto anterior" className={`${ARROW_CLASS} -left-3`}>
              <ArrowLeft className="icon-glow h-5 w-5" strokeWidth={1.8} />
            </button>
            <ul
              className="grid min-w-0 flex-1 grid-cols-1 gap-[17px] sm:grid-cols-2 lg:grid-cols-3"
              aria-live="polite"
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchX.current;
                if (dx > 40) prev();
                else if (dx < -40) next();
                touchX.current = null;
              }}
            >
              {ordered.map((p, k) => (
                <li key={`${p.title}-${start}`} className={`${dir === 'next' ? 'animate-card-in' : 'animate-card-in-prev'} ${slotClass(k)}`}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
            <button type="button" onClick={next} aria-label="Próximo projeto" className={`${ARROW_CLASS} -right-3`}>
              <ArrowRight className="icon-glow h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>
          <p className="mt-4 text-center text-[11px]">
            <span className="font-semibold text-text">{pad(start + 1)}</span>
            <span className="text-muted"> / {pad(total)}</span>
          </p>
        </div>
      </div>
      <div className="glow-line" />
    </section>
  );
};
