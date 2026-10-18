import React, { useEffect, useState } from 'react';
import { CirclePlay } from 'lucide-react';
import { FEATURES, HERO } from '../data/content';
import { Button } from './Button';
import { HeroVisual } from './HeroVisual';
import { Kicker } from './Kicker';
import heroFace from '../assets/img/hero-face.jpg';
import heroDepth from '../assets/img/hero-face-depth.png';
import swirlLeft from '../assets/img/swirl-hero-left.jpg';

/** true a partir de 1024px: o rosto vai para a direita; abaixo disso fica embaixo do texto. */
function useIsDesktop() {
  const query = '(min-width: 1024px)';
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatch(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return match;
}

export const Hero: React.FC = () => {
  const isDesktop = useIsDesktop();
  return (
    <section id="inicio" className="relative overflow-hidden bg-bg-deep pt-20 lg:pt-24">
      {/* metal no canto superior esquerdo */}
      <img
        src={swirlLeft}
        alt=""
        className="blend-screen absolute left-0 top-24 hidden w-[79px] lg:block"
        style={{ maskImage: 'radial-gradient(90% 80% at 0% 30%, #000 45%, transparent 100%)' }}
      />

      {/* rosto animado: no desktop fica à direita, encostado na borda da tela e passando por trás do menu */}
      {isDesktop && (
        <HeroVisual
          src={heroFace}
          depthSrc={heroDepth}
          className="hero-face-mask pointer-events-none absolute top-0 block aspect-[1260/792] select-none"
          style={{ left: 'calc(50% - 11.5vw)', width: 'min(886px, 61.5vw)' }}
        />
      )}

      <div className="container-ls relative">
        {/* texto vertical da direita */}
        <div className="absolute right-6 top-[161px] hidden min-[1360px]:block" aria-hidden="true">
          {HERO.side.map((line) => (
            <p key={line} className="text-[10.5px] font-normal uppercase leading-[23px] tracking-[0.25em] text-[#dfe7ea]">
              {line}
            </p>
          ))}
          <span className="mt-3 block h-[2px] w-10 bg-cyan" />
        </div>

        <div className="relative max-w-[520px] pt-14 lg:pt-[80px]">
          <Kicker>{HERO.kicker}</Kicker>
          <h1 className="mt-2.5 text-[38px] font-medium leading-[1.02] tracking-[0.005em] sm:text-[46px]">
            {HERO.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="block font-bold text-cyan">{HERO.highlight}</span>
          </h1>
          <p className="mt-4 max-w-[480px] text-[15px] leading-[22.5px] text-text/90">{HERO.lead}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Button href="#contato" className="h-[46px] w-[221px] px-0">
              Solicite um orçamento
            </Button>
            <a
              href="#sobre"
              className="inline-flex items-center gap-3 text-[13px] font-medium text-cyan transition-opacity hover:opacity-80"
            >
              <CirclePlay className="h-[26px] w-[26px]" strokeWidth={1.4} />
              Conheça a LifeSolutions
            </a>
          </div>
        </div>

        {/* rosto no celular/tablet: abaixo do texto (sem a faixa do menu que vem no topo da imagem) */}
        {!isDesktop && (
          <HeroVisual
            src={heroFace}
            depthSrc={heroDepth}
            cropTop={72 / 396}
            className="hero-face-mask mt-8 block aspect-[630/324] w-[118%] max-w-none -translate-x-[9%]"
          />
        )}

        {/* barra de recursos */}
        <ul className="relative mt-4 grid grid-cols-2 gap-y-6 rounded-2xl border border-line-strong bg-[#001017]/70 px-4 py-6 shadow-[0_0_24px_-10px_rgba(89,159,174,0.55),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm sm:px-6 lg:mt-[55px] lg:mr-[9px] lg:h-24 lg:grid-cols-[303fr_329fr_315fr_339fr] lg:gap-y-0 lg:px-0 lg:py-0">
          {FEATURES.map(({ icon: Icon, lines }, i) => (
            <li key={lines[0]} className="relative flex items-center gap-4 lg:justify-center lg:gap-[26px]">
              {i > 0 && <span className="absolute left-0 top-1/2 hidden h-9 w-px -translate-y-1/2 bg-[#304447] lg:block" />}
              <Icon className="icon-glow h-8 w-8 shrink-0 text-cyan lg:h-10 lg:w-10" strokeWidth={1.4} />
              <span className="text-[12.5px] leading-5 text-text lg:text-[13px]">
                {lines[0]}
                <br />
                {lines[1]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
