import React, { useEffect, useRef, useState } from 'react';

type Variant = 'up' | 'fade' | 'scale';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: Variant;
}

const HIDDEN: Record<Variant, string> = {
  up: 'opacity-0 translate-y-8',
  fade: 'opacity-0',
  scale: 'opacity-0 scale-95',
};

/** Fade / slide-in quando entra na viewport. Dispara uma vez.
 * Começa escondido também no HTML pré-renderizado (igual ao do navegador, sem divergência na
 * hidratação). Pelo atributo data-reveal, o CSS mostra tudo direto com "reduzir movimento"
 * (index.css) e sem JavaScript (<noscript> do index.html). */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  variant = 'up',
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
          shown ? 'opacity-100' : `will-change-transform ${HIDDEN[variant]}`
        }` + (className ? ` ${className}` : '')
      }
    >
      {children}
    </div>
  );
};
