import React from 'react';
import { SOLUTIONS, SOLUTIONS_INTRO } from '../data/content';
import { Button } from './Button';
import { Kicker } from './Kicker';
import { Reveal } from './Reveal';
import swirlSolutions from '../assets/img/swirl-solutions.webp';

/* Cada card entra pelo lado da coluna em que fica: com 2 colunas (e no celular, alternando),
 * esquerda/direita; com 3 colunas (xl), a do meio só cresce no lugar. */
const cardHidden = (i: number) =>
  `opacity-0 ${i % 2 === 0 ? '-translate-x-8' : 'translate-x-8'} ${
    ['xl:-translate-x-8', 'xl:translate-x-0 xl:scale-95', 'xl:translate-x-8'][i % 3]
  }`;

export const Solutions: React.FC = () => {
  const s = SOLUTIONS_INTRO;
  return (
    <section id="solucoes" aria-labelledby="solucoes-titulo" className="relative overflow-hidden pt-16 pb-24 lg:pt-[62px] lg:pb-[30px]">
      <img src={swirlSolutions} alt="" width={724} height={160} loading="lazy" decoding="async" className="deco absolute bottom-0 left-0 w-[340px] sm:w-[509px]" />

      <div className="container-ls relative grid grid-cols-1 items-start gap-12 lg:grid-cols-[455px_1fr] lg:gap-[49px]">
        <Reveal from="left" className="lg:pt-6">
          <Kicker>{s.kicker}</Kicker>
          <h2 id="solucoes-titulo" className="mt-2.5 text-[28px] font-semibold leading-[1.22] sm:text-[30px]">
            {s.title}{' '}
            <br />
            {s.titleLead} <span className="text-cyan">{s.highlight}</span>
          </h2>
          <p className="mt-3.5 max-w-[446px] text-[14px] leading-[22px] text-text/90">{s.text}</p>
          <div className="mt-[26px]">
            <Button href="#contato" variant="outline" className="w-[221px]">
              Ver todos os serviços
            </Button>
          </div>
        </Reveal>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-[18px] sm:grid-cols-2 xl:grid-cols-3">
          {SOLUTIONS.map(({ title, desc, icon: Icon }, i) => (
            <li key={title}>
              <Reveal delay={i * 60} hiddenClass={cardHidden(i)} className="h-full">
                <div className="glass-card h-full min-h-[166px] rounded-[14px] px-6 pt-4 pb-5 transition-colors hover:border-cyan/30">
                  <Icon className="icon-glow h-10 w-10 text-cyan" strokeWidth={1.3} />
                  <h3 className="mt-3 text-[14px] font-medium text-text">{title}</h3>
                  <p className="mt-2 text-[12px] font-light leading-[18px] text-text-2">{desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
