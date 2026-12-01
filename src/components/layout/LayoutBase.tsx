// Estrutura de página: cabeçalho, conteúdo e rodapé, mais os widgets flutuantes.

import React from 'react';
import { Cabecalho } from './Cabecalho';
import { Rodape } from './Rodape';
import { WidgetFlutuanteIA } from '../ia/WidgetFlutuanteIA';
import { WidgetFlutuanteMobile } from '../ui/WidgetFlutuanteMobile';
import { FONTES } from '../../core/tema/tokens';
import { usarCores } from '../../core/tema/usarCores';
import { useIsMobile } from '../../core/tema/useMediaQuery';

export const LayoutBase: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const isMobile = useIsMobile();
  const CORES = usarCores();
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: CORES.fundo,
        color: CORES.textoPrincipal,
        fontFamily: FONTES.corpo,
      }}
    >
      <Cabecalho />
      <main
        style={{
          flex: 1,
          maxWidth: '1280px',
          width: '100%',
          margin: '0 auto',
          padding: isMobile ? '1rem' : '1.5rem',
          paddingBottom: 'calc(5rem + env(safe-area-inset-bottom))',
          display: 'flex',
          flexDirection: 'column',
          gap: isMobile ? '1.5rem' : '2rem',
        }}
      >
        {children}
      </main>
      <Rodape />
      <WidgetFlutuanteIA />
      <WidgetFlutuanteMobile />
    </div>
  );
};
