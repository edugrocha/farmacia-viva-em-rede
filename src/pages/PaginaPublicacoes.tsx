/**
 * Biblioteca de materiais (PDFs) da rede. Cada card abre o PDF em nova aba;
 * o botão de envio só aparece para quem tem papel de extensionista.
 */

import React from 'react';
import { Cartao } from '../components/ui/Cartao';
import { Botao } from '../components/ui/Botao';
import { Cracha } from '../components/ui/Cracha';
import { usarAutenticacao } from '../core/autenticacao/ContextoAutenticacao';
import { FONTES, RAIO_BORDA } from '../core/tema/tokens';
import { useIsMobile } from '../core/tema/useMediaQuery';
import { usarCores } from '../core/tema/usarCores';

interface Publicacao {
  titulo: string;
  arquivo: string;
  descricao: string;
}

const DIRETORIO_PUBLICACOES = '/assets/publicacoes/';

const PUBLICACOES: Publicacao[] = [
  {
    titulo: 'Cards da Farmácia Viva em Rede',
    arquivo: 'cards_farmacia_viva.pdf',
    descricao: 'Cartões-resumo das principais plantas medicinais e orientações de uso da rede.',
  },
  {
    titulo: 'Apostila: Uso Seguro Caseiro das Plantas Medicinais',
    arquivo: 'apostila_uso_correto_farmacia_viva.pdf',
    descricao: 'Guia de uso correto e seguro, com base em fontes oficiais brasileiras.',
  },
];

export const PaginaPublicacoes: React.FC = () => {
  const isMobile = useIsMobile();
  const CORES = usarCores();
  const { temPapel } = usarAutenticacao();
  const podeEnviarPublicacao = temPapel(['extensionista']);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <style>{`
        .pub-row { transition: background-color 0.15s ease; }
        .pub-row:hover { background-color: ${CORES.fundo}; }
      `}</style>
      {/* Cabeçalho / abas superiores */}
      <header
        style={{
          padding: isMobile ? '2rem 1rem' : '2.5rem 2rem',
          background: `linear-gradient(135deg, ${CORES.primariaSuave} 0%, ${CORES.secundariaSuave} 100%)`,
          borderRadius: RAIO_BORDA,
          border: `1px solid ${CORES.bordaSuave}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        <div>
          <Cracha variante="primaria">Biblioteca de Materiais</Cracha>
          <h1
            style={{
              fontFamily: FONTES.titulos,
              fontSize: isMobile ? 'clamp(1.75rem, 6vw, 2.5rem)' : 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              color: CORES.primaria,
              margin: '0.75rem 0 0.5rem',
              lineHeight: 1.2,
            }}
          >
            Publicações
          </h1>
          <p
            style={{
              fontFamily: FONTES.corpo,
              fontSize: isMobile ? '1rem' : '1.1rem',
              color: CORES.textoPrincipal,
              maxWidth: '680px',
              margin: 0,
              lineHeight: 1.7,
            }}
          >
            Materiais educativos e guias de uso seguro das plantas medicinais, disponíveis para
            consulta e download em formato PDF.
          </p>
        </div>
      </header>

      {/* Bloco único: materiais + envio */}
      <Cartao style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'stretch' : 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <h2
            id="titulo-materiais"
            style={{
              fontFamily: FONTES.titulos,
              fontSize: isMobile ? '1.35rem' : '1.6rem',
              fontWeight: 700,
              color: CORES.textoPrincipal,
              margin: 0,
            }}
          >
            Materiais disponíveis
          </h2>

          {podeEnviarPublicacao && (
            <Botao variante="acao" larguraTotal={isMobile}>
              Adicionar novo material
            </Botao>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {PUBLICACOES.map((publicacao, indice) => {
            const url = `${DIRETORIO_PUBLICACOES}${publicacao.arquivo}`;
            return (
              <a
                className="pub-row"
                key={publicacao.arquivo}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir PDF: ${publicacao.titulo} (nova aba)`}
                style={{
                  display: 'flex',
                  alignItems: isMobile ? 'flex-start' : 'center',
                  gap: '1rem',
                  padding: '0.9rem 0.25rem',
                  borderTop: indice === 0 ? 'none' : `1px solid ${CORES.bordaSuave}`,
                  textDecoration: 'none',
                  borderRadius: RAIO_BORDA,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    flexShrink: 0,
                    width: '44px',
                    height: '44px',
                    borderRadius: RAIO_BORDA,
                    backgroundColor: CORES.acaoSuave,
                    color: CORES.textoSobreAcao,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONTES.titulos,
                    fontWeight: 800,
                    fontSize: '0.75rem',
                    letterSpacing: '0.03em',
                  }}
                >
                  PDF
                </span>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem',
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <h3
                    style={{
                      fontFamily: FONTES.titulos,
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      color: CORES.primaria,
                      margin: 0,
                    }}
                  >
                    {publicacao.titulo}
                  </h3>
                  <p
                    style={{
                      fontFamily: FONTES.corpo,
                      fontSize: '0.9rem',
                      color: CORES.textoPrincipal,
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {publicacao.descricao}
                  </p>
                  <span
                    style={{
                      fontFamily: FONTES.corpo,
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: CORES.primaria,
                      marginTop: '0.25rem',
                    }}
                  >
                    Abrir PDF em nova aba →
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </Cartao>

      {/* Nota de rodapé (conteúdo preservado; o rodapé do site é o landmark global) */}
      <div
        role="note"
        style={{
          marginTop: '0.5rem',
          padding: isMobile ? '1.25rem 1rem' : '1.5rem 1.75rem',
          backgroundColor: CORES.rodapeFundo,
          color: CORES.rodapeTexto,
          borderRadius: RAIO_BORDA,
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        <span style={{ fontFamily: FONTES.corpo, fontSize: '0.85rem', opacity: 0.9 }}>
          Farmácia Viva em Rede — materiais educativos de uso seguro.
        </span>
      </div>
    </div>
  );
};
