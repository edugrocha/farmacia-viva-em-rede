/**
 * Farmácia Viva em Rede - Contexto de Tema (Light/Dark Mode)
 * Gerencia o estado do tema visual com persistência no localStorage.
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ModoTema } from './tokens';

const CHAVE_TEMA = '@farmacia-viva:tema';

export interface ContextoTemaTipo {
  modo: ModoTema;
  alternarTema: () => void;
  definirTema: (modo: ModoTema) => void;
}

const ContextoTema = createContext<ContextoTemaTipo | undefined>(undefined);

export const ProvedorTema: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [modo, setModo] = useState<ModoTema>(() => {
    if (typeof window !== 'undefined') {
      const salvo = localStorage.getItem(CHAVE_TEMA) as ModoTema | null;
      if (salvo) return salvo;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro';
    }
    return 'claro';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', modo);
    localStorage.setItem(CHAVE_TEMA, modo);
  }, [modo]);

  const alternarTema = useCallback(() => {
    setModo((atual) => (atual === 'claro' ? 'escuro' : 'claro'));
  }, []);

  const definirTema = useCallback((novoModo: ModoTema) => {
    setModo(novoModo);
  }, []);

  return (
    <ContextoTema.Provider value={{ modo, alternarTema, definirTema }}>
      {children}
    </ContextoTema.Provider>
  );
};

export function usarTema(): ContextoTemaTipo {
  const contexto = useContext(ContextoTema);
  if (!contexto) {
    throw new Error('usarTema deve ser utilizado dentro de um ProvedorTema.');
  }
  return contexto;
}