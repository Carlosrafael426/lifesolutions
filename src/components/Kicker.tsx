import React from 'react';

/** Rótulo pequeno em caixa alta que abre cada seção ("NOSSAS SOLUÇÕES"). */
export const Kicker: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`text-[11px] font-medium uppercase tracking-[0.3em] text-cyan-pale ${className}`}>{children}</p>
);
