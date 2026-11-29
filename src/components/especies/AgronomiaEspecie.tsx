/**
 * Dados agronômicos de uma espécie: ciclo, propagação, requisitos climáticos/edáficos,
 * épocas de plantio/colheita e potencial produtivo.
 */

import React from 'react';
import type { EspeciePlanta, MetodoPropagacao, ParteUtilizada } from '../../core/modelos/entidades';
import { Cracha } from '../ui/Cracha';
import { Secao } from '../ui/Secao';
import { InfoRow } from '../ui/InfoRow';

const LABEL_PROPAGACAO: Record<MetodoPropagacao, string> = {
  sementes: 'Sementes',
  estaquia: 'Estaquia',
  divisao_touceira: 'Divisão de touceira',
  rizomas: 'Rizomas',
  estoloes: 'Estolões',
  enxertia: 'Enxertia',
  mergulhia: 'Mergulhia',
  microestaquia: 'Micro-estaquia',
};

const LABEL_PARTE: Record<ParteUtilizada, string> = {
  folhas: 'Folhas',
  flores: 'Flores',
  frutos: 'Frutos',
  raizes: 'Raízes',
  cascas: 'Cascas',
  sementes: 'Sementes',
  rizomas: 'Rizomas',
  resina: 'Resina',
  latex: 'Látex',
  óleo_essencial: 'Óleo essencial',
};

const LABEL_CICLO: Record<EspeciePlanta['ciclo_desenvolvimento'], string> = {
  anual: 'Anual',
  bianual: 'Bianual',
  perene: 'Perene',
};

const LABEL_SOLAR: Record<EspeciePlanta['requisitos_climaticos']['exposicao_solar'], string> = {
  pleno_sol: 'Pleno sol',
  meia_sombra: 'Meia-sombra',
  sombra: 'Sombra',
};

const LABEL_DRENAGEM: Record<EspeciePlanta['requisitos_edaficos']['drenagem'], string> = {
  boa: 'Boa',
  moderada: 'Moderada',
  mal_drenado: 'Mal drenado',
};

interface Props {
  especie: Pick<
    EspeciePlanta,
    | 'partes_utilizadas'
    | 'ciclo_desenvolvimento'
    | 'metodos_propagacao'
    | 'requisitos_climaticos'
    | 'requisitos_edaficos'
    | 'epoca_plantio'
    | 'epoca_colheita'
    | 'potencial_produtivo'
    | 'origem'
    | 'distribuicao_geografica'
  >;
}

export const AgronomiaEspecie: React.FC<Props> = ({ especie }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

      <Secao titulo="Origem & Distribuição">
        <InfoRow label="Origem" valor={especie.origem} />
        <InfoRow label="Distribuição" valor={especie.distribuicao_geografica} />
      </Secao>

      <Secao titulo="Partes Utilizadas">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', paddingTop: '0.25rem' }}>
          {especie.partes_utilizadas.map((p: ParteUtilizada) => (
            <Cracha key={p} variante="secundaria">{LABEL_PARTE[p]}</Cracha>
          ))}
        </div>
      </Secao>

      {/* Ciclo & Propagação */}
      <Secao titulo="Ciclo & Propagação">
        <InfoRow label="Ciclo" valor={LABEL_CICLO[especie.ciclo_desenvolvimento]} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.4rem' }}>
          {especie.metodos_propagacao.map((m: MetodoPropagacao) => (
            <Cracha key={m} variante="primaria">{LABEL_PROPAGACAO[m]}</Cracha>
          ))}
        </div>
      </Secao>

      <Secao titulo="Requisitos Climáticos">
        <InfoRow
          label="Temperatura"
          valor={`${especie.requisitos_climaticos.temperatura_min_c}–${especie.requisitos_climaticos.temperatura_max_c} °C`}
        />
        <InfoRow label="Chuvas" valor={especie.requisitos_climaticos.precipitacao_descricao} />
        <InfoRow label="Insolação" valor={LABEL_SOLAR[especie.requisitos_climaticos.exposicao_solar]} />
        {especie.requisitos_climaticos.tolerancia_seca !== undefined && (
          <InfoRow
            label="Tolerância à seca"
            valor={especie.requisitos_climaticos.tolerancia_seca ? 'Sim' : 'Não'}
          />
        )}
      </Secao>

      <Secao titulo="Requisitos Edáficos (Solo)">
        <InfoRow label="Tipo de solo" valor={especie.requisitos_edaficos.tipo_solo} />
        <InfoRow
          label="pH"
          valor={`${especie.requisitos_edaficos.ph_min}–${especie.requisitos_edaficos.ph_max}`}
        />
        <InfoRow label="Drenagem" valor={LABEL_DRENAGEM[especie.requisitos_edaficos.drenagem]} />
        <InfoRow label="Fertilidade" valor={especie.requisitos_edaficos.fertilidade} />
      </Secao>

      <Secao titulo="Plantio, Colheita & Produção">
        <InfoRow label="Época de plantio" valor={especie.epoca_plantio} />
        <InfoRow label="Época de colheita" valor={especie.epoca_colheita} />
        <InfoRow label="Potencial produtivo" valor={especie.potencial_produtivo} />
      </Secao>
    </div>
  );
}