# Design System — Farmácia Viva em Rede

Guia conciso de tokens visuais, regras de acessibilidade e implementação de tema claro/escuro. Destinado a contribuidores que vão criar ou ajustar componentes de interface.

## Fonte canônica dos tokens

`src/core/tema/tokens.ts` é a **única fonte de verdade** do design system. Os adaptadores (`tailwind.config.js`, `src/core/tema/variaveis.css`) derivam dela e não devem redefinir valores por conta própria.

Componentes consomem os tokens via `usarCores()`, `FONTES`, `RAIO_BORDA` e `SOMBRAS` importados de `tokens.ts`.

## Fontes (tipografia)

Regra das duas vozes:

| Uso | Fonte | Token |
|-----|-------|-------|
| Títulos e cabeçalhos | Montserrat | `FONTES.titulos` (`'Montserrat', sans-serif`) |
| Corpo e texto corrido | Inter | `FONTES.corpo` (`'Inter', sans-serif`) |

Nunca declare `font-family` inline em componentes. Use sempre `FONTES.titulos` ou `FONTES.corpo`.

## Cores

Duas paletas espelhadas: `CORES_CLARO` (light) e `CORES_ESCURO` (dark). Ambas compartilham as mesmas chaves, o que torna o consumo seguro independentemente do tema ativo.

Cada cor de superfície traz seu par de contraste (`textoSobre*`), garantindo legibilidade WCAG sobre aquele fundo.

Exemplo de uso:

```tsx
import { usarCores } from '../../core/tema/usarCores';
const CORES = usarCores();
// CORES.primaria, CORES.textoPrincipal, CORES.bordaSuave, etc.
```

### Nomes de cor principais

- `primaria` — verde-folha da marca
- `primariaEscura` / `primariaSuave` — variantes escura e clara da primária
- `secundaria` — lavanda
- `acao` — âmbar (CTAs)
- `fundo` / `superficie` — fundo da página e superfícies elevadas
- `textoPrincipal` / `textoSuave` — texto principal e texto secundário
- `bordaSuave` / `bordaForte` — bordas
- `erro` / `sucesso` — estados de erro e sucesso
- `rodapeFundo` / `rodapeTexto` — rodapé

Os pares de contraste (`textoSobrePrimaria`, `textoSobreAcao`, etc.) devem ser usados quando colocar texto sobre fundos coloridos.

## Espaçamento e bordas

- **Raio de borda padrão:** `RAIO_BORDA` (`8px`). Use em botões, cards, inputs e modais.
- Não existe um token de espaçamento global separado; use valores consistentes (`0.5rem`, `0.75rem`, `1rem`, `1.25rem`, `1.5rem`, `2rem`) de acordo com o componente.

## Sombras

| Token | Valor | Uso |
|-------|-------|-----|
| `SOMBRAS.suave` | `0 1px 3px rgba(46, 64, 69, 0.08)` | Elementos discretos |
| `SOMBRAS.media` | `0 4px 12px rgba(46, 64, 69, 0.12)` | Cards, seções |
| `SOMBRAS.elevada` | `0 8px 24px rgba(46, 64, 69, 0.16)` | Modais, flutuantes |

Todas as sombras são verde-tintas (`rgba(46, 64, 69, ...)`). Nunca use cinza puro (`rgba(0,0,0,...)`).

## Implementação de tema claro/escuro

O tema é controlado por `ContextoTema` (provedor em `main.tsx`) e exposto via hook `usarTema()`, que retorna `{ modo, alternarTema }` (`modo: 'claro' | 'escuro'`).

As cores são consumidas via `usarCores()`, que devolve `CORES_CLARO` ou `CORES_ESCURO` conforme o modo ativo.

Variáveis CSS globais em `src/core/tema/variaveis.css` espelham os tokens e reagem ao atributo `[data-theme]` no elemento `html`:

```css
[data-theme="claro"] { --cor-primaria: #0C5C3E; ... }
[data-theme="escuro"] { --cor-primaria: #7FC3A0; ... }
```

Ao adicionar um novo token de cor, atualize **ambos** os arquivos:
1. `src/core/tema/tokens.ts` (fonte canônica)
2. `src/core/tema/variaveis.css` (espelho CSS)

## Regras de acessibilidade (WCAG AA/AAA)

O projeto prioriza acessibilidade. Antes de enviar um componente, verifique:

### Contraste
- Texto comum sobre fundo: contraste mínimo **4.5:1** (AA).
- Texto grande (18pt+ ou 14pt+ negrito): contraste mínimo **3:1** (AA).
- Use sempre os pares `textoSobre*` ao colocar texto sobre superfícies coloridas (`primaria`, `acao`, `secundaria`, etc.).

### Foco visível
- Elementos interativos devem mostrar estado de foco ao navegar por teclado.
- O CSS global já define `:focus-visible` com outline de 3px na cor de ação (`--cor-acao`) e offset de 2px. Não remova ou oculte esse estilo.

### Alvos de toque
- Botões e elementos clicáveis devem ter pelo menos **44 × 44 CSS px** (o componente `Botao` já impõe `minHeight: 44px`).
- Evite alvos pequenos e agrupados demais.

### Navegação por teclado e leitores de tela
- Use `role`, `aria-label`, `aria-labelledby`, `aria-modal`, `aria-pressed`, `aria-live` quando apropriado.
- Modais devem ter `role="dialog"` e `aria-modal="true"`, com foco preso dentro do modal enquanto aberto.
- Imagens decorativas usam `aria-hidden="true"`.

### Movimento
- Respeite `prefers-reduced-motion: reduce`. Animações decorativas (ex.: broto crescendo) devem ser desabilitadas quando o usuário solicitar redução de movimento.
- O CSS global já trata isso para a classe `.broto-anim`.

### Leitura
- Títulos usam `text-wrap: balance`; parágrafos usam `text-wrap: pretty`.
- Tamanhos de fonte mínimo legível; evite texto abaixo de `0.8rem` em conteúdos informativos.

## Como adicionar um novo componente de interface

1. Crie o arquivo em `src/components/ui/` (se for reutilizável) ou no domínio apropriado (`components/especies/`, `components/jardins/`, etc.).
2. Importe tokens de `../../core/tema/tokens` e cores via `usarCores()`.
3. Nunca declare `font-family`, `border-radius`, cores hex ou sombras inline — use os tokens.
4. Verifique contraste, foco visível e alvos de toque.
5. Teste em ambos os temas (claro e escuro) antes de enviar.
