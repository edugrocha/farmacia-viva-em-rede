// Repositório de usuários em memória. Simula o PostgreSQL enquanto o banco não entra.

import type { IRepositorioUsuarios } from '../../core/repositorios/contratos';
import type { Usuario, UsuarioPublico, CriarUsuarioDTO, FiltroUsuariosDTO } from '../../core/modelos/entidades';
import { paraUsuarioPublico } from '../../core/modelos/entidades';
import { usuariosIniciais } from '../mocks/dadosIniciais';

export class RepositorioUsuariosEmMemoria implements IRepositorioUsuarios {
  private usuarios: Usuario[];

  constructor() {
    this.usuarios = [...usuariosIniciais];
  }

  async listarTodos(): Promise<UsuarioPublico[]> {
    return this.usuarios.map(paraUsuarioPublico);
  }

  async buscarPorId(id: number): Promise<UsuarioPublico | null> {
    const usuario = this.usuarios.find((u) => u.id === id);
    return usuario ? paraUsuarioPublico(usuario) : null;
  }

  async buscarPorEmail(email: string): Promise<UsuarioPublico | null> {
    const usuario = this.usuarios.find((u) => u.email.toLowerCase() === email.toLowerCase());
    return usuario ? paraUsuarioPublico(usuario) : null;
  }

  async listarPorFiltro(filtro: FiltroUsuariosDTO): Promise<UsuarioPublico[]> {
    return this.usuarios
      .filter((usuario) => {
        if (filtro.tipo_usuario && usuario.tipo_usuario !== filtro.tipo_usuario) return false;
        if (filtro.termo_busca) {
          const termo = filtro.termo_busca.toLowerCase();
          const corresponde =
            usuario.nome.toLowerCase().includes(termo) ||
            usuario.email.toLowerCase().includes(termo);
          if (!corresponde) return false;
        }
        return true;
      })
      .map(paraUsuarioPublico);
  }

  async criar(dados: CriarUsuarioDTO): Promise<Usuario> {
    const proximoId = this.usuarios.length > 0 ? Math.max(...this.usuarios.map((u) => u.id)) + 1 : 1;
    const novo: Usuario = {
      id: proximoId,
      ...dados,
      criado_em: new Date().toISOString(),
    };
    this.usuarios.push(novo);
    return novo;
  }

  async atualizar(id: number, dados: Partial<Usuario>): Promise<Usuario | null> {
    const indice = this.usuarios.findIndex((u) => u.id === id);
    if (indice === -1) return null;
    this.usuarios[indice] = { ...this.usuarios[indice], ...dados };
    return this.usuarios[indice];
  }

  async remover(id: number): Promise<boolean> {
    const indice = this.usuarios.findIndex((u) => u.id === id);
    if (indice === -1) return false;
    this.usuarios.splice(indice, 1);
    return true;
  }
}
