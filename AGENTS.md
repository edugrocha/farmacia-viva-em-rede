# AGENTS.md — Convenções para Agentes de Código

Este documento orienta agentes de IA (e contribuidores humanos) sobre as convenções, arquitetura e padrões do projeto **Farmácia Viva em Rede**.

## Referências Principais

| Documento | Descrição |
|-----------|-----------|
| `ARCHITECTURE.md` | Arquitetura em camadas (Clean Architecture), fluxo de dependências, como adicionar funcionalidades |
| `DESIGN.md` | Design system: tokens, cores, tipografia, acessibilidade, tema claro/escuro, como criar componentes |
| `PRODUCT.md` | Contexto de produto: usuários, propósito, posicionamento, princípios |
| `CONTRIBUTING.md` | Processo de contribuição, padrões de commit, revisão |

**Leia `ARCHITECTURE.md` e `DESIGN.md` antes de fazer alterações.**

---

## Resumo de Arquitetura (Clean Architecture)

```
src/
├── core/              # Domínio PURO — não conhece React, DB, frameworks
│   ├── modelos/       # Entidades (tipos TypeScript)
│   ├── repositorios/  # Contratos (interfaces abstratas)
│   ├── tema/          # Tokens, CSS variables, hook de cores
│   └── autenticacao/  # RBAC, contexto de sessão
├── data/              # Infraestrutura — implementa contratos do core
│   ├── repositorios/  # Implementações concretas (mock para MVP)
│   ├── mocks/         # Dados de exemplo
│   └── services/      # Serviços (geolocalização)
├── components/        # UI por domínio (ui/, especies/, jardins/, mapa/, etc.)
├── pages/             # Páginas — coordenadoras de dados + UI
├── main.tsx           # Entry point (provedores de tema + auth)
└── App.tsx            # Roteamento
```

**Regra de ouro:** `core/` não importa de `data/`, `components/` ou `pages/`. Dependência sempre aponta para dentro.

---

## Convenções de Design System

### Tokens (fonte canônica: `src/core/tema/tokens.ts`)
- **Cores:** `CORES_CLARO` / `CORES_ESCURO` com pares `textoSobre*` para contraste garantido
- **Fontes:** `FONTES.titulos` (Montserrat), `FONTES.corpo` (Inter) — nunca `font-family` inline
- **Raio:** `RAIO_BORDA` = `8px`
- **Sombras:** `SOMBRAS.suave|media|elevada` (verde-tintas, nunca cinza puro)

### CSS Variables (`src/core/tema/variaveis.css`)
- Espelha `tokens.ts` com `[data-theme="claro|escuro"]`
- **Manter sincronizado** ao adicionar tokens
- Inclui utilitários responsivos (ex.: `.indicadores-grid`)

### Consumo em Componentes
```tsx
import { usarCores } from '../../core/tema/usarCores';
import { FONTES, RAIO_BORDA, SOMBRAS } from '../../core/tema/tokens';

const CORES = usarCores();
// use CORES.primaria, CORES.textoSobreAcao, etc.
```

---

## Acessibilidade (WCAG AA — Obrigatório)

| Requisito | Padrão |
|-----------|--------|
| Contraste texto normal | ≥ 4.5:1 |
| Contraste texto grande (≥18pt ou ≥14pt bold) | ≥ 3:1 |
| Alvos de toque | ≥ 44×44 CSS px |
| Foco visível | `:focus-visible` global (3px outline âmbar) — **não remova** |
| Movimento | Respeite `prefers-reduced-motion: reduce` |
| ARIA | `role`, `aria-label`, `aria-labelledby`, `aria-modal` quando apropriado |

**Pares de contraste:** Sempre use `textoSobrePrimaria`, `textoSobreAcao`, `textoSobreSecundaria`, etc., ao colocar texto sobre fundos coloridos.

---

## Convenções de Componentes

### Estrutura
- Um componente por arquivo
- Reutilizáveis → `src/components/ui/`
- Domínio-específicos → `src/components/<dominio>/`
- Props tipadas estendendo `React.*HTMLAttributes<Element>`

### Variantes
```tsx
type Variante = 'primario' | 'secundario' | 'acao' | 'contorno' | 'texto' | 'perigo';
```
Use prop `variante` (não classes CSS múltiplas).

### Estados Obrigatórios
- `disabled` — `opacity: 0.6`, `cursor: not-allowed`
- `loading` — quando operação assíncrona
- `erro` — quando validação falha

### Exemplo Mínimo (Botão)
```tsx
export const Botao: React.FC<BotaoProps> = ({
  variante = 'primario',
  tamanho = 'medio',
  disabled,
  children,
  ...props
}) => {
  const CORES = usarCores();
  const estiloVariante = ESTILOS_VARIANTES[variante];
  const estiloTamanho = ESTILOS_TAMANHOS[tamanho];

  return (
    <button
      style={{
        ...estiloVariante,
        ...estiloTamanho,
        borderRadius: RAIO_BORDA,
        fontFamily: FONTES.corpo,
        fontWeight: 600,
        minHeight: '44px',
        opacity: disabled ? 0.6 : 1,
        transition: 'filter 0.15s ease, transform 0.15s ease',
      }}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
```

---

## Mudanças Recentes (Novembro 2026)

### 1. Correção de Contraste — Botões Ação (Âmbar)
- **Arquivos:** `tokens.ts`, `variaveis.css`
- `textoSobreAcao`: `#2E4045` → `#1A1A1A` (tema claro); `#2A2113` → `#1A1A1A` (tema escuro)
- **Antes:** 2.58:1 (falha AA) → **Depois:** 4.87:1 (passa AA) no tema claro. Contraste no tema escuro deve ser verificado separadamente.

### 2. Utilitário Responsivo — Cards Mobile
- **Arquivo:** `variaveis.css` → `.indicadores-grid`
  - Desktop: `repeat(auto-fit, minmax(160px, 1fr))`
  - Mobile (≤480px): `1fr` (stack vertical)
- **Aplicado em:** `PaginaInicio.tsx` (indicadores quantitativos)
- **A11y:** `role="list"` + `role="listitem"`

---

## Checklist Antes de Enviar Código

- [ ] Tokens consumidos via `usarCores()`, `FONTES`, `RAIO_BORDA`, `SOMBRAS`
- [ ] Contraste verificado (use pares `textoSobre*`)
- [ ] `variaveis.css` sincronizado se adicionou tokens
- [ ] Tema claro e escuro testados
- [ ] Foco visível preservado
- [ ] Alvos de toque ≥ 44px
- [ ] `prefers-reduced-motion` respeitado
- [ ] ARIA attributes onde necessário
- [ ] Sem import de `data/` ou `components/` em `core/`
- [ ] TypeScript sem erros (`tsc` passa)
- [ ] Build passa (`npm run build`)

---

## Comandos Úteis

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # TypeScript + Vite build (valida tipos)
npm run preview  # Preview do build de produção
```

---

## Dúvidas Frequentes

**Posso criar um novo token de cor?**
Sim — adicione em `tokens.ts` (claro + escuro + par `textoSobre*`), depois espelhe em `variaveis.css`.

**Como adiciono uma página nova?**
1. Crie em `src/pages/`
2. Consome dados via repositórios (contratos do `core/`)
3. Registre rota em `App.tsx`

**Onde coloco lógica de negócio?**
Nunca em componentes. Use `core/` para domínio puro, `data/services/` para serviços de aplicação, repositórios para acesso a dados.

**Como testo acessibilidade?**
- Navegue só por teclado (Tab, Enter, Esc)
- Verifique contraste com DevTools (Lighthouse / axe)
- Teste com leitor de tela (NVDA, VoiceOver)
- Reduza movimento nas configurações do SO