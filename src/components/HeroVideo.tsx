import React, { useEffect, useRef, useState } from 'react';

/* Vídeo do hero (convertido do GIF): toca a animação inteira uma vez e depois fica num
 * vai-e-volta suave da parte final. O próprio arquivo termina com esse trecho de trás para
 * frente, então basta voltar para LOOP_START quando ele acaba para a emenda não aparecer.
 * Pausa fora da tela; com "reduzir movimento", mostra só a capa. */

const LOOP_START = 8.0; // segundos: início do trecho final que fica em loop

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

interface HeroVideoProps {
  src: string;
  poster: string;
  className?: string;
  style?: React.CSSProperties;
}

export const HeroVideo: React.FC<HeroVideoProps> = ({ src, poster, className = '', style }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced] = useState(prefersReduced);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // o iPhone só toca sozinho se estiver mudo (o atributo do React nem sempre chega a tempo)
    video.muted = true;
    const play = () => void video.play().catch(() => {});

    const onEnded = () => {
      video.currentTime = LOOP_START;
      play();
    };
    video.addEventListener('ended', onEnded);

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : video.pause()));
    io.observe(video);

    return () => {
      video.removeEventListener('ended', onEnded);
      io.disconnect();
    };
  }, []);

  if (reduced) return <img src={poster} alt="" className={className} style={style} />;

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      autoPlay
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
      className={className}
      style={style}
    />
  );
};
