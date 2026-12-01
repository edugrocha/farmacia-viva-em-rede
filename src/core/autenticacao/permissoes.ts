/**
 * Módulo de política RBAC — a fonte única de papéis e permissões.
 *
 * É puro (sem React, sem I/O), então pode ser chamado tanto pela UI quanto,
 * no futuro, pelos handlers do servidor. As checagens na UI são cosméticas:
 * a aplicação real das permissões precisa acontecer no servidor, usando estas
 * mesmas funções sobre a identidade revalidada na fronteira de confiança.
 */

import type { Usuario, TipoUsuario } from '../modelos/entidades';

export type Permissao =
  | 'cadastrar_jardim'
  | 'alternar_alerta_colheita'
  | 'agendar_visita'
  | 'visualizar_mapa'
  | 'participar_forum'
  | 'gerenciar_usuarios'
  | 'acessar_assistente';

const PERMISSOES_POR_PAPEL: Record<TipoUsuario, Permissao[]> = {
  comum: ['visualizar_mapa', 'participar_forum', 'agendar_visita', 'acessar_assistente'],
  extensionista: [
    'visualizar_mapa',
    'participar_forum',
    'agendar_visita',
    'acessar_assistente',
    'cadastrar_jardim',
    'alternar_alerta_colheita',
  ],
  responsavel_jardim: [
    'visualizar_mapa',
    'participar_forum',
    'agendar_visita',
    'acessar_assistente',
    'alternar_alerta_colheita',
  ],
};

export const ROTULOS_PAPEIS: Record<TipoUsuario, { titulo: string; descricao: string }> = {
  comum: {
    titulo: 'Usuário Comum',
    descricao: 'Acesso a consultas, agendamentos e fórum comunitário',
  },
  extensionista: {
    titulo: 'Extensionista',
    descricao: 'Gerencia jardins, alertas de colheita e orienta a comunidade',
  },
  responsavel_jardim: {
    titulo: 'Responsável por Jardim',
    descricao: 'Administra um horto específico e seus alertas de colheita',
  },
};

export function usuarioPossuiPermissao(
  usuario: Pick<Usuario, 'tipo_usuario'> | null,
  permissao: Permissao
): boolean {
  if (!usuario) return false;
  const permissoes = PERMISSOES_POR_PAPEL[usuario.tipo_usuario];
  return permissoes.includes(permissao);
}

export function usuarioPossuiPapel(
  usuario: Pick<Usuario, 'tipo_usuario'> | null,
  papeis: TipoUsuario[]
): boolean {
  if (!usuario) return false;
  return papeis.includes(usuario.tipo_usuario);
}
