// Manifesto de imagens: liga o slug da espécie aos caminhos das fotos em
// /assets/plants/{slug}/. É a fonte única desse mapeamento.
//
// - Chave = slug (lowercase, hifenizado, ASCII).
// - Valor = caminhos relativos a /public.
// - Os nomes no disco são mantidos como estão (case-sensitive), pois nem todos
//   seguem {slug}N.ext (ex.: 'Guaco1.png', 'capimsanto1.jpg').
// - Espécies com menos de 2 fotos expõem só o que existe.

import type { EspeciePlanta } from '../../core/modelos/entidades';

export const IMAGENS_POR_ESPECIE: Record<string, string[]> = {
  alecrim: [
    '/assets/plants/alecrim/alecrim1.jpg',
    '/assets/plants/alecrim/alecrim2.jpg',
  ],
  'boldo-brasileiro': [
    '/assets/plants/boldo-brasileiro/boldo1.jpg',
    '/assets/plants/boldo-brasileiro/boldo2.jpg',
  ],
  camomila: [
    '/assets/plants/camomila/camomila1.jpg',
    '/assets/plants/camomila/camomila2.jpg',
  ],
  'capim-santo': [
    '/assets/plants/capim-santo/capimsanto1.jpg',
    '/assets/plants/capim-santo/capimsanto2.jpg',
  ],
  'erva-cidreira': ['/assets/plants/erva-cidreira/ervacidreira1.jpg'],
  guaco: ['/assets/plants/guaco/Guaco1.png'],
  hortela: [
    '/assets/plants/hortela/hortela1.jpg',
    '/assets/plants/hortela/hortela2.jpg',
  ],
  manjericao: [
    '/assets/plants/manjericao/manjericao1.jpg',
    '/assets/plants/manjericao/manjericao2.jpg',
  ],
};

/** Fotos cadastradas para o slug, ou lista vazia quando não houver. */
export function obterFotosEspecie(slug: string): string[] {
  return IMAGENS_POR_ESPECIE[slug] ?? [];
}

/** Aplica as fotos do manifesto a uma espécie (sem alterar a original). */
export function especieComFotos(especie: EspeciePlanta): EspeciePlanta {
  return { ...especie, fotos: obterFotosEspecie(especie.slug) };
}
