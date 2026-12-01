// Painel com os detalhes da espécie selecionada (nada aparece se não houver seleção).

import React from 'react';
import { usarCores } from '../../core/tema/usarCores';
import { InformacoesEspecie } from '../especies';
import type { EspeciePlanta } from '../../core/modelos/entidades';

export interface EspecieDetalhesPanelProps {
  especie: EspeciePlanta | null;
}

export const EspecieDetalhesPanel: React.FC<EspecieDetalhesPanelProps> = ({
  especie,
}) => {
  if (!especie) return null;
  const CORES = usarCores();
  return (
    <div
      style={{
        borderTop: `1px solid ${CORES.bordaSuave}`,
        paddingTop: '1rem',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <InformacoesEspecie especie={especie} />
    </div>
  );
};
