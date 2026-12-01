// Anexos de exemplo (mock) para tópicos e comentários. Os ícones adicionam
// anexos fictícios — ainda não há upload real.

import React from 'react';
import { FONTES, RAIO_BORDA } from '../../core/tema/tokens';
import { usarCores } from '../../core/tema/usarCores';

export type TipoAnexo = 'imagens' | 'videos' | 'arquivos';

export interface AnexosTopicoValor {
  imagens: string[];
  videos: string[];
  arquivos: string[];
}

export interface AnexosTopicoProps {
  valor: AnexosTopicoValor;
  aoAlterar: (valor: AnexosTopicoValor) => void;
}

export const LIMITE_ANEXO = 3;

const ROTULOS: Record<TipoAnexo, string> = {
  imagens: 'Imagens',
  videos: 'Vídeos',
  arquivos: 'Arquivos',
};

export const ICONE_ANEXO: Record<TipoAnexo, 'imagem' | 'video' | 'arquivo'> = {
  imagens: 'imagem',
  videos: 'video',
  arquivos: 'arquivo',
};

const TIPOS: TipoAnexo[] = ['imagens', 'videos', 'arquivos'];

export function gerarAnexoMock(tipo: TipoAnexo, n: number): string {
  if (tipo === 'imagens') return `https://exemplo.com/imagem-${n}.jpg`;
  if (tipo === 'videos') return `https://exemplo.com/video-${n}.mp4`;
  return `documento-${n}.pdf`;
}

export const IconeAnexo: React.FC<{ tipo: 'imagem' | 'video' | 'arquivo' }> = ({ tipo }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {tipo === 'imagem' ? (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </>
    ) : tipo === 'video' ? (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m10 9 5 3-5 3z" />
      </>
    ) : (
      <path d="M21.44 11.05 12.25 20.24a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
    )}
  </svg>
);

interface BotaoIconeProps {
  rotulo: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}

export const BotaoIcone: React.FC<BotaoIconeProps> = ({ rotulo, onClick, disabled, children }) => {
  const CORES = usarCores();
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={rotulo}
      title={rotulo}
      style={{
        all: 'unset',
        boxSizing: 'border-box',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '44px',
        height: '44px',
        borderRadius: RAIO_BORDA,
        border: `1px solid ${CORES.bordaSuave}`,
        backgroundColor: CORES.superficie,
        color: CORES.primaria,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        transition: 'background-color 0.15s ease, border-color 0.15s ease',
      }}
      onMouseEnter={(e) => {
        if (disabled) return;
        e.currentTarget.style.backgroundColor = CORES.primariaSuave;
        e.currentTarget.style.borderColor = CORES.primaria;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = CORES.superficie;
        e.currentTarget.style.borderColor = CORES.bordaSuave;
      }}
    >
      {children}
    </button>
  );
};

export const AnexosTopico: React.FC<AnexosTopicoProps> = ({ valor, aoAlterar }) => {
  const CORES = usarCores();

  const adicionarMock = (tipo: TipoAnexo) => {
    const atual = valor[tipo];
    if (atual.length >= LIMITE_ANEXO) return;
    aoAlterar({ ...valor, [tipo]: [...atual, gerarAnexoMock(tipo, atual.length + 1)] });
  };

  const remover = (tipo: TipoAnexo, item: string) => {
    aoAlterar({ ...valor, [tipo]: valor[tipo].filter((i) => i !== item) });
  };

  const total = valor.imagens.length + valor.videos.length + valor.arquivos.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          flexWrap: 'wrap',
        }}
      >
        <span
          style={{
            fontSize: '0.85rem',
            fontWeight: 600,
            color: CORES.textoPrincipal,
            fontFamily: FONTES.corpo,
          }}
        >
          Anexos
        </span>
      </div>

      <div role="group" aria-label="Adicionar anexo" style={{ display: 'flex', gap: '0.5rem' }}>
        <BotaoIcone
          rotulo="Anexar imagem"
          onClick={() => adicionarMock('imagens')}
          disabled={valor.imagens.length >= LIMITE_ANEXO}
        >
          <IconeAnexo tipo="imagem" />
        </BotaoIcone>
        <BotaoIcone
          rotulo="Anexar vídeo"
          onClick={() => adicionarMock('videos')}
          disabled={valor.videos.length >= LIMITE_ANEXO}
        >
          <IconeAnexo tipo="video" />
        </BotaoIcone>
        <BotaoIcone
          rotulo="Anexar arquivo"
          onClick={() => adicionarMock('arquivos')}
          disabled={valor.arquivos.length >= LIMITE_ANEXO}
        >
          <IconeAnexo tipo="arquivo" />
        </BotaoIcone>
      </div>

      {TIPOS.map((tipo) =>
        valor[tipo].length > 0 ? (
          <ul
            key={tipo}
            role="list"
            aria-label={ROTULOS[tipo]}
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.35rem',
            }}
          >
            {valor[tipo].map((item) => (
              <li
                key={item}
                role="listitem"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.4rem 0.6rem',
                  backgroundColor: CORES.fundo,
                  borderRadius: RAIO_BORDA,
                  fontFamily: FONTES.corpo,
                  fontSize: '0.82rem',
                  color: CORES.textoPrincipal,
                }}
              >
                <span
                  style={{
                    minWidth: 0,
                    overflowWrap: 'break-word',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <IconeAnexo tipo={ICONE_ANEXO[tipo]} />
                  {item}
                </span>
                <button
                  type="button"
                  onClick={() => remover(tipo, item)}
                  aria-label={`Remover ${ROTULOS[tipo]}: ${item}`}
                  style={{
                    all: 'unset',
                    cursor: 'pointer',
                    color: CORES.erro,
                    fontWeight: 700,
                    padding: '0.25rem 0.5rem',
                    minHeight: '44px',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
        ) : null
      )}

      {total === 0 && (
        <span style={{ fontSize: '0.78rem', color: CORES.textoSuave, fontFamily: FONTES.corpo }}>
          Nenhum anexo. Use os ícones acima para adicionar um exemplo.
        </span>
      )}
    </div>
  );
};