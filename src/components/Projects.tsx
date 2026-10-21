import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS, PROJECTS_INTRO } from '../data/content';
import { Button } from './Button';
import { Kicker } from './Kicker';
import { Reveal } from './Reveal';

/** Quantos cards cabem na largura atual: 1 no celular, 2 no tablet, 3 no desktop. */
function useVisibleCount() {
  const get = () => (window.matchMedia('(min-width: 1024px)').matches ? 3 : window.matchMedia('(min-width: 640px)').matches ? 2 : 1);
  const [count, setCount] = useState(get);
  useEffect(() => {
    const onResize = () => setCount(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return count;
}

const pad = (n: number) => String(n).padStart(2, '0');

export const Projects: React.FC = () => {
  const total = PROJECTS.length;
  const visible = Math.min(useVisibleCount(), total);
  const [start, setStart] = useState(0);
  const touchX = useRef<number | null>(null);

  const prev = () => setStart((s) => (s - 1 + total) % total);
  const next = () => setStart((s) => (s + 1) % total);
  const shown = Array.from({ length: visible }, (_, k) => PROJECTS[(start + k) % total]);

  return (
    <section
      id="projetos"
      className="relative"
      style={{ background: 'linear-gradient(180deg, rgba(9,28,38,0.82) 0%, rgba(3,21,29,0.7) 28%, rgba(1,10,17,0.62) 70%, rgba(1,10,16,0.66) 100%)' }}
    >
      <div className="glow-line" />
      <div className="container-ls grid grid-cols-1 gap-10 py-16 lg:grid-cols-[1fr_775px_49px] lg:items-end lg:gap-x-6 lg:gap-y-0 lg:pt-[38px] lg:pb-[42px]">
        <Reveal className="lg:pb-px">
          <Kicker>{PROJECTS_INTRO.kicker}</Kicker>
          <h2 className="mt-2.5 text-[25px] font-medium leading-8">
            <span className="block text-[#d6fbfd]">{PROJECTS_INTRO.title[0]}</span>
            <span className="block">{PROJECTS_INTRO.title[1]}</span>
          </h2>
          <p className="mt-4 max-w-[360px] text-[12.5px] leading-[19px] text-text/90">{PROJECTS_INTRO.text}</p>
          <div className="mt-6">
            <Button href={PROJECTS_INTRO.allHref} external variant="outline" className="h-[41px] w-[201px] px-5">
              Ver todos os projetos
            </Button>
          </div>
        </Reveal>

        <ul
          className="grid grid-cols-1 gap-[17px] sm:grid-cols-2 lg:grid-cols-3"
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
          {shown.map((p) => (
            <li key={`${p.title}-${start}`} className="animate-card-in">
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group block overflow-hidden rounded-xl border border-[#1b3540] transition-colors hover:border-cyan/40"
                style={{ background: 'linear-gradient(180deg, #0a1c28 0%, #011018 100%)' }}
              >
                <img src={p.image} alt={`Projeto ${p.title}`} className="aspect-[247/155] w-full object-cover" />
                <div className="flex items-end justify-between gap-3 px-[18px] pt-[15px] pb-[19px]">
                  <span>
                    <span className="block text-[13.5px] font-semibold text-text">{p.title}</span>
                    <span className="mt-1 block text-[10.5px] text-text-2">{p.subtitle}</span>
                  </span>
                  <ArrowRight className="mb-0.5 h-4 w-4 shrink-0 text-cyan transition-transform group-hover:translate-x-0.5" />
                </div>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 lg:mb-auto lg:mt-[13px] lg:flex-col lg:gap-[9px]">
          <button
            type="button"
            onClick={prev}
            aria-label="Projeto anterior"
            className="grid h-[49px] w-[49px] place-items-center rounded-full bg-[#0c171d] text-text-2/80 transition-colors hover:text-cyan"
          >
            <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Próximo projeto"
            className="grid h-[49px] w-[49px] place-items-center rounded-full bg-[#0c171d] text-cyan transition-colors hover:bg-[#10222a]"
          >
            <ArrowRight className="icon-glow h-[18px] w-[18px]" strokeWidth={1.8} />
          </button>
          <p className="ml-2 text-[11px] lg:ml-0 lg:mt-[9px]">
            <span className="font-semibold text-text">{pad(start + 1)}</span>
            <span className="text-muted"> / {pad(total)}</span>
          </p>
          <span className="hidden h-px w-[49px] bg-white/10 lg:mt-2 lg:block" />
        </div>
      </div>
      <div className="glow-line" />
    </section>
  );
};
