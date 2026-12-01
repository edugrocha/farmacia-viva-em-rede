import type { IAutenticacaoAdapter } from '../../core/autenticacao/contratoAutenticacao';
import type { UsuarioPublico, TipoUsuario } from '../../core/modelos/entidades';
import type { IRepositorioUsuarios } from '../../core/repositorios/contratos';

const CHAVE_SESSAO = '@farmacia-viva:sessao-usuario';

/**
 * Adaptador de autenticação do MVP.
 *
 * O localStorage é tratado como um indicador não confiável: o id guardado só
 * serve de dica e é sempre revalidado contra o repositório. Em produção, este
 * adaptador deve chamar o servidor, que emite uma sessão assinada e impõe o RBAC.
 */
export class AutenticacaoAdapterEmMemoria implements IAutenticacaoAdapter {
  constructor(private readonly usuarios: IRepositorioUsuarios) {}

  async listarPerfis(): Promise<UsuarioPublico[]> {
    return this.usuarios.listarTodos();
  }

  async restaurarSessao(): Promise<UsuarioPublico | null> {
    const bruto = localStorage.getItem(CHAVE_SESSAO);
    if (!bruto) return null;
    try {
      const dados = JSON.parse(bruto) as { id?: unknown };
      if (typeof dados.id === 'number') {
        // Revalida: um id inventado no localStorage não vira sessão.
        return await this.usuarios.buscarPorId(dados.id);
      }
    } catch {
      // Indicador corrompido: ignora e segue sem sessão.
    }
    return null;
  }

  async autenticarPorId(id: number): Promise<UsuarioPublico> {
    const usuario = await this.usuarios.buscarPorId(id);
    if (!usuario) throw new Error(`Usuário com ID ${id} não encontrado nos registros.`);
    this.salvarIndicador(usuario.id);
    return usuario;
  }

  async autenticarPorPapel(papel: TipoUsuario): Promise<UsuarioPublico> {
    const perfis = await this.usuarios.listarTodos();
    const alvo = perfis.find((u) => u.tipo_usuario === papel);
    if (!alvo) throw new Error(`Nenhum perfil cadastrado encontrado para o papel '${papel}'.`);
    this.salvarIndicador(alvo.id);
    return alvo;
  }

  async encerrarSessao(): Promise<void> {
    localStorage.removeItem(CHAVE_SESSAO);
  }

  private salvarIndicador(id: number): void {
    localStorage.setItem(CHAVE_SESSAO, JSON.stringify({ id }));
  }
}