// Chips clicáveis das plantas do jardim; alternam a espécie selecionada.

import React from 'react';
import { buscarEspeciePorSlug } from '../../data/mocks/especiesMock';
import { RAIO_BORDA } from '../../core/tema/tokens';
import { FONTES } from '../../core/tema/tokens';
import { usarCores } from '../../core/tema/usarCores';
import type { EspeciePlanta } from '../../core/modelos/entidades';

export interface EspecieChipsProps {
  plantas: string[];
  slugs: string[];
  slugSelecionado: string | null;
  onToggle: (especie: EspeciePlanta | null) => void;
}

export const EspecieChips: React.FC<EspecieChipsProps> = ({
  plantas,
  slugs,
  slugSelecionado,
  onToggle,
}) => {
  const CORES = usarCores();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
      {plantas.map((planta, idx) => {
        const slug = slugs[idx];
        const especie = buscarEspeciePorSlug(slug);
        const ativa = slugSelecionado === slug;
        return (
          <button
            key={`${planta}-${idx}`}
            onClick={() => {
              if (!especie) return;
              onToggle(ativa ? null : especie);
            }}
            style={{
              all: 'unset',
              boxSizing: 'border-box',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.4rem 0.9rem',
              minHeight: '44px',
              borderRadius: RAIO_BORDA,
              fontFamily: FONTES.corpo,
              fontSize: '0.82rem',
              fontWeight: 600,
              letterSpacing: '0.02em',
              cursor: especie ? 'pointer' : 'default',
              border: `2px solid ${ativa ? CORES.primaria : CORES.bordaForte}`,
              backgroundColor: ativa ? CORES.primariaSuave : CORES.superficie,
              color: ativa ? CORES.primaria : CORES.textoPrincipal,
              transition: 'all 0.15s ease',
            }}
            aria-pressed={ativa}
            aria-label={`${planta}${especie ? ' — ver informações botânicas' : ' — sem dados botânicos disponíveis'}`}
            title={especie ? 'Ver informações botânicas' : 'Dados botânicos não disponíveis ainda'}
          >
            {planta}
            {especie ? (
              <span style={{ fontSize: '0.7rem', opacity: 0.7 }}>{ativa ? '▲' : '▼'}</span>
            ) : (
              <span style={{ fontSize: '0.7rem', color: CORES.textoSuave }}>(em breve)</span>
            )}
          </button>
        );
      })}
    </div>
  );
};
