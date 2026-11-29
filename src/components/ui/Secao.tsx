/**
 * Título de seção padronizado (h4, caixa-alta, cor primária) + filhos.
 */

import React from 'react';
import { FONTES } from '../../core/tema/tokens';
import { usarCores } from '../../core/tema/usarCores';

export interface SecaoProps {
  titulo: string;
  children: React.ReactNode;
}

export const Secao: React.FC<SecaoProps> = ({ titulo, children }) => {
  const CORES = usarCores();
  return (
    <div>
      <h4
        style={{
          fontFamily: FONTES.titulos,
          fontSize: '0.85rem',
          fontWeight: 700,
          color: CORES.primaria,
          margin: '0 0 0.5rem',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
        }}
      >
        {titulo}
      </h4>
      {children}
    </div>
  );
};
