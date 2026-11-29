# Plan: Contraste Botões Ação + Layout Mobile Cards Home

## Contexto
Duas melhorias de acessibilidade/UX implementadas no projeto Farmácia Viva em Rede:
1. **Contraste WCAG AA** nos botões de variante `acao` (âmbar) — texto sobre fundo não atingia 4.5:1
2. **Empilhamento mobile** dos cards de indicadores na página inicial — layout horizontal quebrava em telas ≤480px

## Decisões
- Alterar `textoSobreAcao` de `#2E4045` → `#1A1A1A` (tema claro) e `#2A2113` → `#1A1A1A` (tema escuro)
- Criar utilitário CSS `.indicadores-grid` com breakpoint 480px para stack vertical
- Aplicar na `PaginaInicio.tsx` com ARIA roles (`list`/`listitem`)
- Documentar em ARCHITECTURE.md e criar AGENTS.md com convenções atualizadas

## Riscos
- Quebra visual em componentes que usam `acao` com texto customizado (baixo — apenas `Botao` usa)
- Regressão de contraste no tema escuro (mitigado — mesmo valor `#1A1A1A` funciona em ambos)
- CSS utility não carregada se `variaveis.css` não importado (já importado via main.tsx)

## Tarefas Atômicas

### 1. Corrigir tokens de contraste (acao)
- **Arquivos:** `src/core/tema/tokens.ts`, `src/core/tema/variaveis.css`
- **Ação:** Alterar `textoSobreAcao` (claro/escuro) para `#1A1A1A`
- **Critério:** `Botao variante="acao"` passa axe/Lighthouse contraste ≥4.5:1 em ambos temas

### 2. Adicionar utilitário responsivo mobile
- **Arquivo:** `src/core/tema/variaveis.css`
- **Ação:** Adicionar `.indicadores-grid` com grid auto-fit ≥160px e `@media (max-width: 480px) { grid-template-columns: 1fr }`
- **Critério:** Cards empilham verticalmente em ≤480px, fluidos em desktop

### 3. Aplicar na página inicial + ARIA
- **Arquivo:** `src/pages/PaginaInicio.tsx`
- **Ação:** Substituir inline grid por `className="indicadores-grid" role="list"`; `Cartao` com `role="listitem"`
- **Critério:** Navegação por leitor de tela anuncia lista com 2 itens; layout responsivo funcional

### 4. Atualizar documentação arquitetura
- **Arquivo:** `ARCHITECTURE.md`
- **Ação:** Adicionar seção "Mudanças Recentes" + convenções de código
- **Critério:** Doc reflete tokens, CSS utility, regra de ouro, acessibilidade

### 5. Criar AGENTS.md convenções
- **Arquivo:** `AGENTS.md` (novo)
- **Ação:** Consolidar arquitetura, design system, acessibilidade, componentes, checklist, FAQ
- **Critério:** Agentes/humanos têm referência única para convenções do projeto

## Validação Final
- [ ] Build TypeScript passa (`npm run build`)
- [ ] Contraste botão ação ≥4.5:1 (DevTools > Accessibility)
- [ ] Mobile ≤480px: cards empilhados, sem overflow horizontal
- [ ] Teclado: foco visível preservado (outline âmbar 3px)
- [ ] Leitor de tela: lista de indicadores anunciada corretamente
- [ ] Tema claro/escuro: ambos funcionais sem regressão visual

## Fora de Escopo
- Testes automatizados (não há suite configurada)
- Outros componentes usando `acao` (não existem além de `Botao`)
- Migração para PostgreSQL (futuro, não bloqueia)