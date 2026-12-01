// Rodapé institucional com links e contato.

import React from 'react';
import { Link } from 'react-router-dom';
import { FONTES } from '../../core/tema/tokens';
import { usarCores } from '../../core/tema/usarCores';
import { useIsMobile } from '../../core/tema/useMediaQuery';

export const Rodape: React.FC = () => {
  const isMobile = useIsMobile();
  const CORES = usarCores();
  return (
    <footer
      style={{
        backgroundColor: CORES.rodapeFundo,
        color: CORES.rodapeTexto,
        padding: isMobile ? '1.5rem 1rem 5rem' : '2rem 1.5rem 5rem',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          gap: '1.5rem',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONTES.titulos,
              fontWeight: 700,
              fontSize: '1rem',
              marginBottom: '0.5rem',
            }}
          >
            Farmácia Viva em Rede
          </div>
          <div style={{ fontSize: '0.8rem', opacity: 0.85 }}>
            Conectando comunidades a jardins medicinais certificados.
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
          <Link to="/" style={{ color: CORES.rodapeTexto, textDecoration: 'none', fontSize: '0.85rem' }}>
            Início
          </Link>
          <Link to="/jardins" style={{ color: CORES.rodapeTexto, textDecoration: 'none', fontSize: '0.85rem' }}>
            Jardins e Mapeamento
          </Link>
          <Link to="/forum" style={{ color: CORES.rodapeTexto, textDecoration: 'none', fontSize: '0.85rem' }}>
            Fórum
          </Link>
          <Link to="/publicacoes" style={{ color: CORES.rodapeTexto, textDecoration: 'none', fontSize: '0.85rem' }}>
            Publicações
          </Link>
          <Link to="/sobre" style={{ color: CORES.rodapeTexto, textDecoration: 'none', fontSize: '0.85rem' }}>
            Sobre
          </Link>
          <Link to="/assistente" style={{ color: CORES.rodapeTexto, textDecoration: 'none', fontSize: '0.85rem' }}>
            Assistente de IA
          </Link>
        </div>
      </div>
    </footer>
  );
};
