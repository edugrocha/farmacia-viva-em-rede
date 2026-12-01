// Devolve a paleta de cores do tema ativo (claro ou escuro).

import { usarTema } from './ContextoTema';
import { CORES_CLARO, CORES_ESCURO } from './tokens';
import type { PaletaCores } from './tokens';

export function usarCores(): PaletaCores {
  const { modo } = usarTema();
  return modo === 'escuro' ? CORES_ESCURO : CORES_CLARO;
}