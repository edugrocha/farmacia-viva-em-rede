import type { UsuarioPublico, TipoUsuario } from '../modelos/entidades';

/**
 * Fronteira de confiança da identidade.
 *
 * A interface nunca confia na sessão salva no navegador: ela pede ao adaptador,
 * que revalida o usuário contra a fonte de verdade. Em produção, este adaptador
 * fala com o servidor (sessão assinada, cookie HttpOnly) e é o servidor quem
 * decide o papel. A implementação em memória existe apenas para o MVP.
 */
export interface IAutenticacaoAdapter {
  /** Perfis disponíveis para o login instantâneo do MVP. */
  listarPerfis(): Promise<UsuarioPublico[]>;
  /** Restaura a sessão revalidando o indicador local contra a fonte de verdade. */
  restaurarSessao(): Promise<UsuarioPublico | null>;
  /** Autentica por id (revalida antes de aceitar). */
  autenticarPorId(id: number): Promise<UsuarioPublico>;
  /** Autentica por papel (revalida antes de aceitar). */
  autenticarPorPapel(papel: TipoUsuario): Promise<UsuarioPublico>;
  /** Encerra a sessão. */
  encerrarSessao(): Promise<void>;
}