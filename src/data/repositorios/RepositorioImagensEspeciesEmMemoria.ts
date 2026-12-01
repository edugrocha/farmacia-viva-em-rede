// Repositório de imagens de espécies. Lê o manifesto estático de assets;
// no futuro pode consultar a tabela/assets do PostgreSQL sem mudar quem usa.

import { IMAGENS_POR_ESPECIE, obterFotosEspecie } from '../../data/mocks/imagensEspecies';
import type { IRepositorioImagensEspecies } from '../../core/repositorios/contratos';

export class RepositorioImagensEspeciesEmMemoria
  implements IRepositorioImagensEspecies
{
  async obterFotosEspecie(slug: string): Promise<string[]> {
    return Promise.resolve(obterFotosEspecie(slug));
  }

  // Slugs cadastrados no manifesto (útil para validação/debug).
  listarSlugsCadastrados(): string[] {
    return Object.keys(IMAGENS_POR_ESPECIE);
  }
}

const instancia = new RepositorioImagensEspeciesEmMemoria();

export const repositorioImagensEspecies: IRepositorioImagensEspecies = instancia;
