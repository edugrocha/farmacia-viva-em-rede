/**
 * Contexto global de autenticação e sessão. Gerencia o usuário ativo com
 * persistência local e verificação de permissões (RBAC).
 *
 * Depende da abstração `IRepositorioUsuarios` (core), não de uma implementação
 * concreta de dados. A instância é injetada via prop.
 */

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { Usuario, TipoUsuario } from '../modelos/entidades';
import type { IRepositorioUsuarios } from '../repositorios/contratos';
import { Permissao, usuarioPossuiPermissao, usuarioPossuiPapel } from './permissoes';
import { repositorioUsuarios as repositorioUsuariosPadrao } from '../../data/repositorios';

const CHAVE_ARMAZENAMENTO_SESSAO = '@farmacia-viva:sessao-usuario';

interface SessaoSalva {
  id: number;
}

/**
 * Valida que o objeto armazenado no localStorage tem o formato esperado
 * de sessão ({ id: number }), evitando cast inseguro em JSON.parse.
 */
function ehSessaoValida(dados: unknown): dados is SessaoSalva {
  return (
    typeof dados === 'object' &&
    dados !== null &&
    'id' in dados &&
    typeof (dados as SessaoSalva).id === 'number'
  );
}

export interface ContextoAutenticacaoTipo {
  /** Usuário ativo na sessão atual ou null se deslogado */
  usuarioAtivo: Usuario | null;
  /** Estado de carregamento da sessão */
  carregando: boolean;
  /** Lista de usuários pré-configurados para login instantâneo */
  perfisPreConfigurados: Usuario[];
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
  /** Repositório de usuários (abstração). Padrão: instância em memória wireada. */
  repositorioUsuarios?: IRepositorioUsuarios;
}

const ContextoAutenticacao = createContext<ContextoAutenticacaoTipo | undefined>(undefined);

export const ProvedorAutenticacao: React.FC<ProvedorAutenticacaoProps> = ({
  children,
  repositorioUsuarios = repositorioUsuariosPadrao,
}) => {
  const [usuarioAtivo, setUsuarioAtivo] = useState<Usuario | null>(null);
  const [perfisPreConfigurados, setPerfisPreConfigurados] = useState<Usuario[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);

  // Inicialização e recuperação da sessão salva
  useEffect(() => {
    async function inicializarSessao() {
      try {
        setCarregando(true);
        const todosUsuarios = await repositorioUsuarios.listarTodos();
        setPerfisPreConfigurados(todosUsuarios);

        const sessaoSalva = localStorage.getItem(CHAVE_ARMAZENAMENTO_SESSAO);
        if (sessaoSalva) {
          try {
            const dadosParsed = JSON.parse(sessaoSalva);
            if (ehSessaoValida(dadosParsed)) {
              const usuarioEncontrado = todosUsuarios.find((u) => u.id === dadosParsed.id);
              if (usuarioEncontrado) {
                setUsuarioAtivo(usuarioEncontrado);
                return;
              }
            }
          } catch {
            // Ignora sessão corrompida e cai para o perfil padrão.
          }
        }

        const perfilPadrao =
          todosUsuarios.find((u) => u.tipo_usuario === 'comum') || todosUsuarios[0];
        if (perfilPadrao) {
          setUsuarioAtivo(perfilPadrao);
          localStorage.setItem(
            CHAVE_ARMAZENAMENTO_SESSAO,
            JSON.stringify({ id: perfilPadrao.id })
          );
        }
      } catch (erro) {
        console.error('Falha ao inicializar sessão de usuário:', erro);
      } finally {
        setCarregando(false);
      }
    }

    inicializarSessao();
  }, [repositorioUsuarios]);

  const autenticarPorPapel = async (papel: TipoUsuario) => {
    const usuarioAlvo = perfisPreConfigurados.find((u) => u.tipo_usuario === papel);
    if (!usuarioAlvo) {
      throw new Error(`Nenhum perfil cadastrado encontrado para o papel '${papel}'.`);
    }
    setUsuarioAtivo(usuarioAlvo);
    localStorage.setItem(
      CHAVE_ARMAZENAMENTO_SESSAO,
      JSON.stringify({ id: usuarioAlvo.id })
    );
  };

  const autenticarPorId = async (id: number) => {
    const usuarioAlvo = perfisPreConfigurados.find((u) => u.id === id);
    if (!usuarioAlvo) {
      throw new Error(`Usuário com ID ${id} não encontrado nos registros.`);
    }
    setUsuarioAtivo(usuarioAlvo);
    localStorage.setItem(
      CHAVE_ARMAZENAMENTO_SESSAO,
      JSON.stringify({ id: usuarioAlvo.id })
    );
  };

  const encerrarSessao = () => {
    setUsuarioAtivo(null);
    localStorage.removeItem(CHAVE_ARMAZENAMENTO_SESSAO);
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

/**
 * Hook de acesso aos dados de autenticação e RBAC. Lança erro se usado fora do provedor.
 */
export function usarAutenticacao(): ContextoAutenticacaoTipo {
  const contexto = useContext(ContextoAutenticacao);
  if (!contexto) {
    throw new Error('usarAutenticacao deve ser utilizado dentro de um ProvedorAutenticacao.');
  }
  return contexto;
}
