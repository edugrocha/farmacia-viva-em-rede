// Verificação mínima (sem navegador) dos fixes de acessibilidade/responsividade.
// Serve de "seam" de CI: falha se um padrão esperado sumir do código-fonte.
import { readFileSync } from 'node:fs';

const ler = (caminho) => readFileSync(new URL(`../${caminho}`, import.meta.url), 'utf8');

const casos = [
  {
    nome: 'Mapa: container focável + setas + fallback em lista',
    arquivo: 'src/components/mapa/MapaLeaflet.tsx',
    contem: ['tabindex', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', '<details', 'Ver jardins como lista'],
  },
  {
    nome: 'Widget IA: foco preso, aria-modal e rótulo',
    arquivo: 'src/components/ia/WidgetFlutuanteIA.tsx',
    contem: ['useDialogA11y', 'aria-modal="true"', 'aria-labelledby="titulo-assistente-ia"'],
  },
  {
    nome: 'Widget Mobile: foco preso, aria-modal e rótulo',
    arquivo: 'src/components/ui/WidgetFlutuanteMobile.tsx',
    contem: ['useDialogA11y', 'aria-modal="true"', 'aria-labelledby="titulo-app-mobile"'],
  },
  {
    nome: 'Modal cadastro: grid fluido e sem 2 colunas fixas',
    arquivo: 'src/components/jardins/ModalCadastrarJardim.tsx',
    contem: ['auto-fit', 'minmax'],
    naoContem: ["gridTemplateColumns: '1fr 1fr'"],
  },
];

let falhas = 0;
for (const caso of casos) {
  const fonte = ler(caso.arquivo);
  const faltando = (caso.contem ?? []).filter((trecho) => !fonte.includes(trecho));
  const indevidos = (caso.naoContem ?? []).filter((trecho) => fonte.includes(trecho));
  if (faltando.length === 0 && indevidos.length === 0) {
    console.log(`PASS  ${caso.nome}`);
  } else {
    falhas += 1;
    console.error(`FAIL  ${caso.nome}`);
    if (faltando.length) console.error(`      faltando: ${faltando.join(', ')}`);
    if (indevidos.length) console.error(`      remover: ${indevidos.join(', ')}`);
  }
}

if (falhas > 0) {
  console.error(`\n${falhas} verificação(ões) falharam.`);
  process.exit(1);
}
console.log('\nTodas as verificações passaram.');