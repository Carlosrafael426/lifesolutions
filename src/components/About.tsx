import React from 'react';
import { ABOUT } from '../data/content';
import { Button } from './Button';
import { Kicker } from './Kicker';
import { Reveal } from './Reveal';
import officePhoto from '../assets/img/about-office.jpg';
import ring from '../assets/img/ring-about.webp';

export const About: React.FC = () => {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="relative overflow-hidden lg:min-h-[349px]">
      {/* foto do escritório: no desktop ocupa a esquerda até a borda */}
      <img
        src={officePhoto}
        width={880}
        height={494}
        loading="lazy"
        decoding="async"
        alt="Escritório da LifeSolutionsTech com monitores e as palavras Ideias, Código, Soluções e Life Solutions na parede"
        className="fade-bottom aspect-[440/247] w-full object-cover lg:fade-right lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:h-full lg:w-[42.6%]"
      />
      {/* abaixo de 1440px o anel desliza para fora da tela, para não cobrir o texto */}
      <img
        src={ring}
        alt=""
        width={438}
        height={496}
        loading="lazy"
        decoding="async"
        className="deco absolute top-0 hidden h-full w-auto lg:block"
        style={{ right: 'min(0px, calc((100vw - 1440px) / 2))' }}
      />

      <div className="container-ls relative">
        <Reveal from="right" className="pt-6 pb-16 lg:ml-[44.2%] lg:max-w-[450px] lg:pt-[33px] lg:pb-[25px]">
          <Kicker>{ABOUT.kicker}</Kicker>
          <h2 id="sobre-titulo" className="mt-2 text-[25px] font-semibold leading-tight">{ABOUT.title}</h2>
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i} className={`${i === 0 ? 'mt-2.5' : 'mt-3'} text-[12.5px] leading-[18.5px] text-text/90`}>
              {p}
            </p>
          ))}

          <ul className="mt-[26px] grid grid-cols-3 gap-3 sm:flex sm:w-max sm:gap-0">
            {ABOUT.stats.map(({ icon: Icon, value, label }, i) => (
              <li
                key={label}
                className={`flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-2.5 ${
                  i > 0 ? 'sm:ml-4 sm:border-l sm:border-white/10 sm:pl-4' : ''
                }`}
              >
                <Icon className="icon-glow h-[22px] w-[22px] text-cyan" strokeWidth={1.5} />
                <span className="leading-tight">
                  <span className="block text-[13px] font-semibold text-text">{value}</span>
                  <span className="block text-[10px] text-text-2/85">{label}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-[22px]">
            <Button href="#contato" variant="outline" className="h-[38px] w-[188px] px-5">
              Saiba mais sobre nós
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
