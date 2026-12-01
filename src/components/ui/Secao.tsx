// Título de seção em caixa-alta seguido do conteúdo.
// O nível do heading é configurável para manter a hierarquia (h1→h2→h3…)
// sem acoplar o tamanho visual ao nível semântico.

import React from 'react';
import { FONTES } from '../../core/tema/tokens';
import { usarCores } from '../../core/tema/usarCores';

export interface SecaoProps {
  titulo: string;
  children: React.ReactNode;
  nivel?: 2 | 3 | 4 | 5 | 6;
}

export const Secao: React.FC<SecaoProps> = ({ titulo, children, nivel = 4 }) => {
  const CORES = usarCores();
  const Elemento = `h${nivel}` as 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  return (
    <div>
      <Elemento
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
      </Elemento>
      {children}
    </div>
  );
};
