/**
 * Farmácia Viva em Rede - Hook para acessar cores do tema atual
 * Retorna a paleta de cores correspondente ao modo ativo (claro/escuro).
 */

import { usarTema } from './ContextoTema';
import { CORES_CLARO, CORES_ESCURO } from './tokens';
import type { PaletaCores } from './tokens';

export function usarCores(): PaletaCores {
  const { modo } = usarTema();
  return modo === 'escuro' ? CORES_ESCURO : CORES_CLARO;
}