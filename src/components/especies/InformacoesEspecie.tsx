/**
 * Container de informações de uma espécie. Mobile-first: coluna única, grid 2 colunas ≥ 768px.
 * Abas: Botânica, Cultivo e Fitoterapia.
 */

import React, { useState } from 'react';
import type { EspeciePlanta } from '../../core/modelos/entidades';
import { FONTES, RAIO_BORDA, SOMBRAS } from '../../core/tema/tokens';
import { Cartao } from '../ui/Cartao';
import { CarrosselFotosEspecie } from './CarrosselFotosEspecie';
import { NomenclaturaEspecie } from './NomenclaturaEspecie';
import { MorfologiaEspecie } from './MorfologiaEspecie';
import { AgronomiaEspecie } from './AgronomiaEspecie';
import { FitoterapiaEspecie } from './FitoterapiaEspecie';
import { usarCores } from '../../core/tema/usarCores';

type Aba = 'botanica' | 'cultivo' | 'fitoterapia';

interface Props {
  especie: EspeciePlanta;
}

export const InformacoesEspecie: React.FC<Props> = ({ especie }) => {
  const [aba, setAba] = useState<Aba>('botanica');
  const CORES = usarCores();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Cabeçalho: nomenclatura */}
      <Cartao>
        <NomenclaturaEspecie especie={especie} />
      </Cartao>

      {especie.fotos.length > 0 && (
        <Cartao>
          <SectionTitle>Fotos da Espécie</SectionTitle>
          <CarrosselFotosEspecie fotos={especie.fotos} nomePopular={especie.nome_popular} />
        </Cartao>
      )}

      <Cartao style={{ padding: 0, overflow: 'hidden' }}>
        <div
          role="tablist"
          aria-label="Informações da espécie"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            borderBottom: `1px solid ${CORES.bordaSuave}`,
          }}
        >
          <TabBtn
            id="tab-botanica"
            panelId="panel-botanica"
            ativo={aba === 'botanica'}
            onClick={() => setAba('botanica')}
          >
            Informações Botânicas
          </TabBtn>
          <TabBtn
            id="tab-cultivo"
            panelId="panel-cultivo"
            ativo={aba === 'cultivo'}
            onClick={() => setAba('cultivo')}
          >
            Informações de Cultivo
          </TabBtn>
          <TabBtn
            id="tab-fitoterapia"
            panelId="panel-fitoterapia"
            ativo={aba === 'fitoterapia'}
            onClick={() => setAba('fitoterapia')}
          >
            Informações Fitoterápicas
          </TabBtn>
        </div>

        <div style={{ padding: '1rem' }}>
          <div
            id="panel-botanica"
            role="tabpanel"
            aria-labelledby="tab-botanica"
            hidden={aba !== 'botanica'}
          >
            <SectionTitle>Características Morfológicas</SectionTitle>
            <MorfologiaEspecie morfologia={especie.morfologia} />
          </div>

          <div
            id="panel-cultivo"
            role="tabpanel"
            aria-labelledby="tab-cultivo"
            hidden={aba !== 'cultivo'}
          >
            <AgronomiaEspecie especie={especie} />
          </div>

          <div
            id="panel-fitoterapia"
            role="tabpanel"
            aria-labelledby="tab-fitoterapia"
            hidden={aba !== 'fitoterapia'}
          >
            <FitoterapiaEspecie especie={especie} />
          </div>
        </div>
      </Cartao>
    </div>
  );
};

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const CORES = usarCores();
  return (
  <h3
    style={{
      fontFamily: FONTES.titulos,
      fontSize: '0.85rem',
      fontWeight: 700,
      color: CORES.primaria,
      margin: '0 0 0.75rem',
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
    }}
  >
    {children}
  </h3>
  );
};

interface TabBtnProps {
  id: string;
  panelId: string;
  ativo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const TabBtn: React.FC<TabBtnProps> = ({ id, panelId, ativo, onClick, children }) => {
  const CORES = usarCores();
  return (
  <button
    id={id}
    role="tab"
    aria-selected={ativo}
    aria-controls={panelId}
    onClick={onClick}
    style={{
      all: 'unset',
      boxSizing: 'border-box',
      padding: '0.75rem 0.5rem',
      textAlign: 'center',
      fontFamily: FONTES.corpo,
      fontSize: '0.8rem',
      fontWeight: ativo ? 700 : 500,
      color: ativo ? CORES.primaria : CORES.textoSuave,
      borderBottom: ativo ? `3px solid ${CORES.primaria}` : '3px solid transparent',
      cursor: 'pointer',
      transition: 'all 0.15s ease',
      backgroundColor: ativo ? CORES.primariaSuave : 'transparent',
    }}
  >
    {children}
  </button>
  );
};
