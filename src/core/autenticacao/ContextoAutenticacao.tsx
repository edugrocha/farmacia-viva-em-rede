/**
 * Sessão global da aplicação: guarda quem está logado, restaura a sessão
 * salva e responde perguntas de permissão (RBAC).
 *
 * A identidade chega pelo adaptador de autenticação (fronteira de confiança),
 * nunca direto do localStorage. O domínio não conhece a implementação de dados.
 */

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { UsuarioPublico, TipoUsuario } from '../modelos/entidades';
import type { IAutenticacaoAdapter } from './contratoAutenticacao';
import type { Permissao } from './permissoes';
import { usuarioPossuiPermissao, usuarioPossuiPapel } from './permissoes';

export interface ContextoAutenticacaoTipo {
  /** Usuário ativo na sessão atual (sem hash de senha) ou null se deslogado */
  usuarioAtivo: UsuarioPublico | null;
  /** Estado de carregamento da sessão */
  carregando: boolean;
  /** Lista de perfis disponíveis para login instantâneo (MVP) */
  perfisPreConfigurados: UsuarioPublico[];
  /** Autentica um usuário instantaneamente pelo tipo de perfil */
  autenticarPorPapel: (papel: TipoUsuario) => Promise<void>;
  /** Autentica um usuário diretamente pelo seu id */
  autenticarPorId: (id: number) => Promise<void>;
  /** Encerra a sessão ativa */
  encerrarSessao: () => void;
  /** Verifica se o usuário ativo possui determinada permissão */
  temPermissao: (permissao: Permissao) => boolean;
  /** Verifica se o usuário ativo possui um dos papéis especificados */
  temPapel: (papeis: TipoUsuario[]) => boolean;
}

export interface ProvedorAutenticacaoProps {
  children: React.ReactNode;
  /** Adaptador de autenticação (fronteira de confiança) injetado pela composição raiz. */
  autenticacao: IAutenticacaoAdapter;
}

const ContextoAutenticacao = createContext<ContextoAutenticacaoTipo | undefined>(undefined);

export const ProvedorAutenticacao: React.FC<ProvedorAutenticacaoProps> = ({
  children,
  autenticacao,
}) => {
  const [usuarioAtivo, setUsuarioAtivo] = useState<UsuarioPublico | null>(null);
  const [perfisPreConfigurados, setPerfisPreConfigurados] = useState<UsuarioPublico[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);

  useEffect(() => {
    let cancelado = false;

    async function inicializarSessao() {
      try {
        setCarregando(true);
        const perfis = await autenticacao.listarPerfis();
        if (cancelado) return;
        setPerfisPreConfigurados(perfis);

        // O adaptador revalida o indicador local; um id inventado não vira sessão.
        const restaurado = await autenticacao.restaurarSessao();
        if (cancelado) return;
        if (restaurado) {
          setUsuarioAtivo(restaurado);
          return;
        }

        const perfilPadrao = perfis.find((u) => u.tipo_usuario === 'comum') || perfis[0];
        if (perfilPadrao) {
          const autenticado = await autenticacao.autenticarPorId(perfilPadrao.id);
          if (!cancelado) setUsuarioAtivo(autenticado);
        }
      } catch (erro) {
        console.error('Falha ao inicializar sessão de usuário:', erro);
      } finally {
        if (!cancelado) setCarregando(false);
      }
    }

    inicializarSessao();
    return () => {
      cancelado = true;
    };
  }, [autenticacao]);

  const autenticarPorPapel = async (papel: TipoUsuario) => {
    const usuarioAlvo = await autenticacao.autenticarPorPapel(papel);
    setUsuarioAtivo(usuarioAlvo);
  };

  const autenticarPorId = async (id: number) => {
    const usuarioAlvo = await autenticacao.autenticarPorId(id);
    setUsuarioAtivo(usuarioAlvo);
  };

  const encerrarSessao = () => {
    setUsuarioAtivo(null);
    void autenticacao.encerrarSessao();
  };

  const temPermissao = (permissao: Permissao): boolean => {
    return usuarioPossuiPermissao(usuarioAtivo, permissao);
  };

  const temPapel = (papeis: TipoUsuario[]): boolean => {
    return usuarioPossuiPapel(usuarioAtivo, papeis);
  };

  const valorContexto = useMemo<ContextoAutenticacaoTipo>(
    () => ({
      usuarioAtivo,
      carregando,
      perfisPreConfigurados,
      autenticarPorPapel,
      autenticarPorId,
      encerrarSessao,
      temPermissao,
      temPapel,
    }),
    [usuarioAtivo, carregando, perfisPreConfigurados]
  );

  return (
    <ContextoAutenticacao.Provider value={valorContexto}>
      {children}
    </ContextoAutenticacao.Provider>
  );
};

/** Acesso aos dados de autenticação e RBAC. Lança erro se usado fora do provedor. */
export function usarAutenticacao(): ContextoAutenticacaoTipo {
  const contexto = useContext(ContextoAutenticacao);
  if (!contexto) {
    throw new Error('usarAutenticacao deve ser utilizado dentro de um ProvedorAutenticacao.');
  }
  return contexto;
}