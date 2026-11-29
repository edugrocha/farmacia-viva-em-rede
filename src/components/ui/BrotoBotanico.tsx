/**
 * Ícone de broto decorativo que cresce ao contribuir com a rede. Respeita prefers-reduced-motion.
 */
import React from 'react';
import { usarCores } from '../../core/tema/usarCores';

export interface BrotoBotanicoProps {
  tamanho?: number;
}

export const BrotoBotanico: React.FC<BrotoBotanicoProps> = ({ tamanho = 22 }) => {
  const CORES = usarCores();

  return (
    <svg
      className="broto-anim"
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={{ flexShrink: 0 }}
    >
      <path d="M12 21v-7" stroke={CORES.primaria} strokeWidth="2" strokeLinecap="round" />
      <path d="M12 14c0-3-2-5-5-5 0 3 2 5 5 5Z" fill={CORES.primaria} />
      <path d="M12 12c0-3 2-5 5-5 0 3-2 5-5 5Z" fill={CORES.acao} />
    </svg>
  );
};