import React from 'react';
import logoMark from '../assets/img/logo-mark.webp'; // WebP sem perda: os mesmos pixels do PNG, metade do peso

interface LogoProps {
  size?: 'md' | 'sm';
  className?: string;
}

/** "S" cromado + LifeSolutions + slogan, como no layout. */
export const Logo: React.FC<LogoProps> = ({ size = 'md', className = '' }) => {
  const md = size === 'md';
  return (
    <a href="#inicio" className={`flex items-center ${md ? 'gap-3' : 'gap-2.5'} ${className}`}>
      <img src={logoMark} alt="" width={96} height={100} className={md ? 'h-[68px] w-[66px]' : 'h-[54px] w-[52px]'} />
      <span className="flex flex-col leading-none">
        <span className={`font-semibold tracking-[-0.01em] ${md ? 'text-[29px]' : 'text-[21px]'}`}>
          <span className="text-text">Life</span>
          <span className="text-cyan">Solutions</span>
        </span>
        <span
          className={`mt-1.5 whitespace-nowrap font-normal uppercase text-text-2/85 ${
            md ? 'text-[8.5px] tracking-[0.21em]' : 'text-[6.2px] tracking-[0.21em]'
          }`}
        >
          Software • Ideias • Resultados
        </span>
      </span>
    </a>
  );
};
