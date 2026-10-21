import React, { useEffect, useRef } from 'react';
import { NeuralNet } from '../lib/neuralNet';

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Rede neural fixa atrás do site inteiro (um só canvas, do tamanho da tela). */
export const NeuralBackground: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let net: NeuralNet;
    try {
      net = new NeuralNet(canvas, { reduced: prefersReduced() });
    } catch {
      return; // sem canvas 2D: fica só a cor de fundo do body
    }
    net.start();
    return () => net.destroy();
  }, []);

  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 block h-full w-full" />
      {/* vinheta estática: escurece as bordas sem custo por quadro */}
      <div aria-hidden="true" className="neural-vignette pointer-events-none fixed inset-0 z-0" />
    </>
  );
};
