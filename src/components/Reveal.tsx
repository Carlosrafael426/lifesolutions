import React, { useEffect, useRef, useState } from 'react';

type Side = 'left' | 'right';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** lado de onde o bloco entra: o mesmo lado da tela em que ele fica */
  from?: Side;
  /** classes do estado escondido no lugar das do `from`, para quando o lado muda com a largura
   * da tela (os cards das Soluções, por exemplo) */
  hiddenClass?: string;
}

const HIDDEN: Record<Side, string> = {
  left: 'opacity-0 -translate-x-8',
  right: 'opacity-0 translate-x-8',
};

/** Fade + desliza da lateral quando entra na viewport. Dispara uma vez.
 * Começa escondido também no HTML pré-renderizado (igual ao do navegador, sem divergência na
 * hidratação). Pelo atributo data-reveal, o CSS mostra tudo direto com "reduzir movimento"
 * (index.css) e sem JavaScript (<noscript> do index.html). */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  from = 'left',
  hiddenClass,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      style={{ transitionDelay: `${delay}ms` }}
      className={
        // só opacidade e posição (baratas para a GPU); will-change só enquanto escondido,
        // senão dezenas de camadas ficariam ocupando memória à toa
        `transition-[opacity,translate,scale] duration-700 ease-out ${
          shown ? 'opacity-100' : `will-change-transform ${hiddenClass ?? HIDDEN[from]}`
        }` + (className ? ` ${className}` : '')
      }
    >
      {children}
    </div>
  );
};
