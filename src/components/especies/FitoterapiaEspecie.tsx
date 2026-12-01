// Dados fitoterápicos: partes, indicações, contraindicações, interações,
// posologia e validação regulatória (ANVISA/SUS).

import React from 'react';
import type { EspeciePlanta, ParteUtilizada, ValidacaoRegulatoria } from '../../core/modelos/entidades';
import { FONTES, RAIO_BORDA } from '../../core/tema/tokens';
import { Cracha } from '../ui/Cracha';
import { usarCores } from '../../core/tema/usarCores';
import { BrotoBotanico } from '../ui/BrotoBotanico';
import { Secao } from '../ui/Secao';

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

interface Props {
  especie: Pick<
    EspeciePlanta,
    | 'partes_utilizadas'
    | 'indicacoes_terapeuticas'
    | 'contraindicacoes'
    | 'interacoes_medicamentosas'
    | 'posologia_orientativa'
    | 'validacao_regulatoria'
  >;
}

export const FitoterapiaEspecie: React.FC<Props> = ({ especie }) => {
  const CORES = usarCores();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

      {/* Partes utilizadas */}
      <Secao titulo="Partes Utilizadas">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', paddingTop: '0.25rem' }}>
          {especie.partes_utilizadas.map((p: ParteUtilizada) => (
            <Cracha key={p} variante="secundaria">{LABEL_PARTE[p]}</Cracha>
          ))}
        </div>
      </Secao>

      {/* Indicações terapêuticas */}
      {especie.indicacoes_terapeuticas && especie.indicacoes_terapeuticas.length > 0 && (
        <Secao titulo="Indicações Terapêuticas">
          <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {especie.indicacoes_terapeuticas.map((indicacao, idx) => (
              <li key={idx} style={{ fontSize: '0.83rem', fontFamily: FONTES.corpo, color: CORES.textoPrincipal, lineHeight: 1.5, display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span style={{ flexShrink: 0, marginTop: '0.15rem', fontSize: '0.7rem' }}><BrotoBotanico /></span>
                <span>{indicacao}</span>
              </li>
            ))}
          </ul>
        </Secao>
      )}

      {/* Contraindicações */}
      {especie.contraindicacoes && especie.contraindicacoes.length > 0 && (
        <Secao titulo="Contraindicações">
          <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {especie.contraindicacoes.map((contra, idx) => (
              <li key={idx} style={{ fontSize: '0.83rem', fontFamily: FONTES.corpo, color: CORES.erro, lineHeight: 1.5, display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span aria-hidden="true" style={{ flexShrink: 0, fontWeight: 700 }}>⚠</span>
                <span>{contra}</span>
              </li>
            ))}
          </ul>
        </Secao>
      )}

      {/* Interações medicamentosas */}
      {especie.interacoes_medicamentosas && especie.interacoes_medicamentosas.length > 0 && (
        <Secao titulo="Interações Medicamentosas">
          <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {especie.interacoes_medicamentosas.map((interacao, idx) => (
              <li key={idx} style={{ fontSize: '0.83rem', fontFamily: FONTES.corpo, color: CORES.textoSuave, lineHeight: 1.5, display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span aria-hidden="true" style={{ flexShrink: 0 }}>🔄</span>
                <span>{interacao}</span>
              </li>
            ))}
          </ul>
        </Secao>
      )}

      {/* Posologia orientativa */}
      {especie.posologia_orientativa && (
        <Secao titulo="Posologia Orientativa">
          <p style={{ margin: 0, fontSize: '0.83rem', fontFamily: FONTES.corpo, color: CORES.textoPrincipal, lineHeight: 1.6, fontStyle: 'italic' }}>
            {especie.posologia_orientativa}
          </p>
        </Secao>
      )}

      {/* Validação Regulatória (ANVISA/SUS) */}
      <Secao titulo="Validação Regulatória">
        <ValidacaoRegulatoriaPainel validacao={especie.validacao_regulatoria} />
      </Secao>

    </div>
  );
}

interface ValidacaoRegulatoriaPainelProps {
  validacao: ValidacaoRegulatoria;
}

const ValidacaoRegulatoriaPainel: React.FC<ValidacaoRegulatoriaPainelProps> = ({ validacao }) => {
  const CORES = usarCores();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {/* ANVISA */}
      <div
        style={{
          padding: '0.75rem',
          borderRadius: RAIO_BORDA,
          backgroundColor: validacao.anvisa.validado ? CORES.sucessoSuave : CORES.erroSuave,
          border: `1px solid ${validacao.anvisa.validado ? CORES.sucesso : CORES.erro}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.35rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.85rem', fontFamily: FONTES.corpo }}>
          <span style={{ fontSize: '1.1rem' }}>{validacao.anvisa.validado ? '✓' : '✗'}</span>
          <span style={{ color: validacao.anvisa.validado ? CORES.sucesso : CORES.erro }}>
            ANVISA — {validacao.anvisa.validado ? 'Validado' : 'Não validado'}
          </span>
        </div>
        {validacao.anvisa.numero_registro && (
          <div style={{ fontSize: '0.78rem', fontFamily: FONTES.corpo, color: CORES.textoSuave }}>
            <strong>Registro:</strong> {validacao.anvisa.numero_registro}
          </div>
        )}
        {validacao.anvisa.data_validacao && (
          <div style={{ fontSize: '0.78rem', fontFamily: FONTES.corpo, color: CORES.textoSuave }}>
            <strong>Data:</strong> {new Date(validacao.anvisa.data_validacao).toLocaleDateString('pt-BR')}
          </div>
        )}
        {validacao.anvisa.observacoes && (
          <div style={{ fontSize: '0.78rem', fontFamily: FONTES.corpo, color: CORES.textoPrincipal, fontStyle: 'italic' }}>
            {validacao.anvisa.observacoes}
          </div>
        )}
      </div>

      {/* SUS / RENISUS */}
      <div
        style={{
          padding: '0.75rem',
          borderRadius: RAIO_BORDA,
          backgroundColor: validacao.sus.incluido_renisus ? CORES.sucessoSuave : CORES.fundo,
          border: `1px solid ${validacao.sus.incluido_renisus ? CORES.sucesso : CORES.bordaSuave}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.35rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.85rem', fontFamily: FONTES.corpo }}>
          <span style={{ fontSize: '1.1rem' }}>{validacao.sus.incluido_renisus ? '✓' : '○'}</span>
          <span style={{ color: validacao.sus.incluido_renisus ? CORES.sucesso : CORES.textoSuave }}>
            SUS / RENISUS — {validacao.sus.incluido_renisus ? 'Incluído' : 'Não incluído'}
          </span>
        </div>
        {validacao.sus.codigo_renisus && (
          <div style={{ fontSize: '0.78rem', fontFamily: FONTES.corpo, color: CORES.textoSuave }}>
            <strong>Código RENISUS:</strong> {validacao.sus.codigo_renisus}
          </div>
        )}
        {validacao.sus.data_inclusao && (
          <div style={{ fontSize: '0.78rem', fontFamily: FONTES.corpo, color: CORES.textoSuave }}>
            <strong>Inclusão:</strong> {new Date(validacao.sus.data_inclusao).toLocaleDateString('pt-BR')}
          </div>
        )}
        {validacao.sus.finalidade_terapeutica && (
          <div style={{ fontSize: '0.78rem', fontFamily: FONTES.corpo, color: CORES.textoPrincipal }}>
            <strong>Finalidade:</strong> {validacao.sus.finalidade_terapeutica}
          </div>
        )}
      </div>

      {/* Referências oficiais */}
      {validacao.referencias_oficiais && validacao.referencias_oficiais.length > 0 && (
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: CORES.textoSuave, fontFamily: FONTES.corpo, marginBottom: '0.35rem' }}>
            Fontes de Referência:
          </div>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            {validacao.referencias_oficiais.map((ref, idx) => (
              <li key={idx} style={{ fontSize: '0.72rem', fontFamily: FONTES.corpo, color: CORES.textoSuave, lineHeight: 1.4 }}>
                {ref}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};