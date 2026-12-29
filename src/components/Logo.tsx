import React from 'react';
import logoMark from '../assets/img/logo-mark.webp'; 

interface LogoProps {
  size?: 'md' | 'sm';
  className?: string;
}

/** Símbolo LS + LifeSolutionsTech + slogan, nas cores da marca (Tech em cinza). */
export const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
  const md = size === 'md';
  return (
    <a href="#inicio" className={`flex items-center ${md ? 'gap-3' : 'gap-2.5'} ${className}`}>
      <img src={logoMark} alt="" width={234} height={204} className={`w-auto ${md ? 'h-[44px] sm:h-[54px]' : 'h-[44px]'}`} />
      <span className="flex flex-col leading-none">
        <span className={`font-semibold tracking-[-0.01em] ${md ? 'text-[20px] sm:text-[25px]' : 'text-[20px]'}`}>
          <span className="text-text">Life</span>
          <span className="text-cyan">Solutions</span>
          <span className="font-normal text-[#b4bac8]">Tech</span>
        </span>
        <span
          className={`mt-1.5 whitespace-nowrap font-normal uppercase text-text-2/85 ${
            md ? 'text-[6.6px] tracking-[0.21em] sm:text-[8.3px]' : 'text-[6.6px] tracking-[0.21em]'
          }`}
        >
          Software • Ideias • Resultados
        </span>
      </span>
    </a>
  );
};
