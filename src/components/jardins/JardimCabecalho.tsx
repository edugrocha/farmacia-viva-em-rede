/**
 * Cabeçalho da página de detalhes do jardim: nome, crachá e ações (voltar / agendar visita).
 */

import React from 'react';
import { Cracha } from '../ui/Cracha';
import { Botao } from '../ui/Botao';
import { FONTES } from '../../core/tema/tokens';
import { usarCores } from '../../core/tema/usarCores';
import type { JardimMedicinal } from '../../core/modelos/entidades';

export interface JardimCabecalhoProps {
  jardim: JardimMedicinal;
  onVoltar: () => void;
  onAgendar: () => void;
}

export const JardimCabecalho: React.FC<JardimCabecalhoProps> = ({
  jardim,
  onVoltar,
  onAgendar,
}) => {
  const CORES = usarCores();
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '0.75rem',
      }}
    >
      <div>
        <Cracha variante="primaria">Detalhes do Jardim</Cracha>
        <h1
          style={{
            fontFamily: FONTES.titulos,
            fontSize: 'clamp(1.1rem, 5vw, 1.5rem)',
            fontWeight: 700,
            color: CORES.textoPrincipal,
            marginTop: '0.4rem',
            marginBottom: 0,
          }}
        >
          {jardim.nome}
        </h1>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <Botao variante="contorno" onClick={onVoltar}>
          ← Voltar
        </Botao>
        <Botao variante="acao" onClick={onAgendar}>
          Agendar Visita
        </Botao>
      </div>
    </div>
  );
};
