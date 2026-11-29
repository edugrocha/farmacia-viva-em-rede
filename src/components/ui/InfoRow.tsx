/**
 * Par rótulo/valor em linha, tipografia corpo e cores do tema.
 */

import React from 'react';
import { FONTES } from '../../core/tema/tokens';
import { usarCores } from '../../core/tema/usarCores';

export interface InfoRowProps {
  label: string;
  valor: string;
}

export const InfoRow: React.FC<InfoRowProps> = ({ label, valor }) => {
  const CORES = usarCores();
  return (
    <div
      style={{
        display: 'flex',
        gap: '0.5rem',
        fontSize: '0.83rem',
        fontFamily: FONTES.corpo,
        color: CORES.textoPrincipal,
        lineHeight: 1.5,
        paddingBottom: '0.2rem',
      }}
    >
      <span style={{ fontWeight: 600, minWidth: '7.5rem', flexShrink: 0 }}>{label}:</span>
      <span style={{ color: CORES.textoPrincipal }}>{valor}</span>
    </div>
  );
};
