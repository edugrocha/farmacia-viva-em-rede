# Arquitetura — Farmácia Viva em Rede

Este documento explica, de forma direta, como o código está organizado e por quê. É destinado a novos contribuidores que querem entender a estrutura antes de enviar alterações.

## Princípio: Clean Architecture

O projeto segue o princípio da dependência invertida (Clean Architecture):

> **Camadas internas não conhecem camadas externas.**

O domínio (entidades, contratos de repositório, tokens de tema) é puro: não importa React, não importa banco de dados, não importa framework de interface. As camadas externas (componentes, páginas, serviços, implementações de repositório) dependem das internas — nunca o contrário.

Isso torna possível trocar o repositório em memória por PostgreSQL, ou mudar o framework de interface, sem tocar no núcleo do negócio.

## Camadas

### 1. Core — Domínio e contratos (`src/core/`)

A camada mais interna. Não depende de nada externo.

- `modelos/entidades.ts` — tipos e interfaces de domínio (espécies, jardins, usuários, visitas, fórum). Cada interface anota para qual tabela futura do PostgreSQL se destina.
- `repositorios/contratos.ts` — interfaces abstratas (`IRepositorioUsuarios`, `IRepositorioJardins`, etc.) que definem o contrato de acesso a dados. Sem implementação concreta aqui.
- `tema/tokens.ts` — fonte canônica única do design system: cores (claro/escuro), fontes, raio de borda, sombras.
- `tema/variaveis.css` — espelho CSS dos tokens (variáveis globais com `[data-theme]`). Inclui utilitários responsivos (ex.: `.indicadores-grid` para empilhamento mobile).
- `tema/usarCores.ts` — hook que devolve a paleta ativa com base no tema selecionado.
- `autenticacao/permissoes.ts` — sistema RBAC (permissões por papel de usuário).
- `autenticacao/ContextoAutenticacao.tsx` — contexto de sessão. Depende de `IRepositorioUsuarios` (abstração), injetado via prop.

### 2. Data — Infraestrutura (`src/data/`)

Implementações concretas dos contratos definidos em `core/repositorios/contratos.ts`. Esta camada conhece o core, mas o core não conhece ela.

- `repositorios/` — repositórios em memória (mock) para validação de fluxo da MVP.
- `repositorios/index.ts` — wiring de dependências (instancia os repositórios e injeta onde necessário).
- `mocks/` — dados de exemplo (espécies, usuários, imagens).
- `services/servicoGeolocalizacao.ts` — serviço de geolocalização (Haversine, fallback de coordenadas).

### 3. Apresentação — Componentes e páginas (`src/components/`, `src/pages/`)

A camada mais externa. Consome tokens, entidades e contextos, mas não é consumida por nenhuma outra camada.

- `components/ui/` — componentes de interface puros e reutilizáveis (botão, cracha, cartão, campo de entrada, seção, linha de informação).
- `components/especies/` — sub-painéis de espécie (nomenclatura, morfologia, agronomia, fitoterapia, carrossel de fotos).
- `components/jardins/` — componentes específicos de jardim (cabecalho, chips de espécie, painel de detalhes, cartão, modal de cadastro).
- `components/mapa/` — mapa interativo Leaflet.
- `components/forum/`, `components/visitas/`, `components/contato/`, `components/ia/` — funcionalidades por domínio.
- `components/layout/` — cabeçalho, rodapé, layout base, seção hero.
- `pages/` — páginas completas (início, jardins, detalhes, fórum, agendamento, assistente, sobre). Cada página é uma coordenadora: carrega dados, gerencia estado e monta os componentes.

## Diretório de alto nível

```
src/
├── core/              # Domínio puro (entidades, contratos, tema, autenticação)
├── data/              # Infraestrutura (repositórios, mocks, serviços)
├── components/        # Componentes de interface por domínio
├── pages/             # Páginas (coordenadoras de dados + UI)
├── services/          # Serviços de aplicação (geolocalização)
├── main.tsx           # Ponto de entrada (provedores de tema e autenticação)
└── App.tsx            # Roteamento
```

## Direção da dependência (resumo)

```
páginas/componentes  →  serviços  →  core (entidades, contratos, tokens)
                              ↑
                       data (implementações concretas)
```

Qualquer novo código deve respeitar essa direção: nunca importe algo de `data/` ou `components/` dentro de `core/`.

## Como adicionar uma nova funcionalidade

1. **Defina o domínio** — adicione tipos em `src/core/modelos/entidades.ts` se for uma nova entidade.
2. **Defina o contrato** — adicione a interface do repositório em `src/core/repositorios/contratos.ts`.
3. **Implemente o repositório** — crie a implementação concreta em `src/data/repositorios/` e registre o wiring em `src/data/repositorios/index.ts`.
4. **Crie a UI** — adicione componentes em `src/components/` e, se for uma página nova, em `src/pages/`. Consome tokens via `usarCores()` e entidades do core.
5. **Registre a rota** — adicione a rota em `src/App.tsx`.

Nunca coloque lógica de negócio dentro de componentes de UI. Componentes só devem renderizar e encaminhar eventos.

## Mudanças Recentes (Novembro 2026)

### Correção de Contraste — Botões de Ação (Âmbar)
- **Arquivos:** `src/core/tema/tokens.ts`, `src/core/tema/variaveis.css`
- **Alteração:** `textoSobreAcao` alterado de `#2E4045` para `#1A1A1A` em ambos os temas
- **Resultado:** Contraste passou de ~2.58:1 (falha WCAG AA) para ~4.87:1 (passa WCAG AA para texto normal)
- **Impacto:** Botões `variante="acao"` agora têm texto legível sobre fundo âmbar

### Utilitários Responsivos — Empilhamento Mobile de Cards
- **Arquivo:** `src/core/tema/variaveis.css`
- **Adição:** Classe `.indicadores-grid` com grid responsivo
  - Desktop/tablet: `repeat(auto-fit, minmax(160px, 1fr))`
  - Mobile (≤480px): `1fr` (empilhamento vertical)
- **Aplicação:** `src/pages/PaginaInicio.tsx` — indicadores quantitativos usam a nova classe
- **Acessibilidade:** Adicionados `role="list"` no container e `role="listitem"` nos cards

## Convenções de Código

### Design System
- **Fonte única de verdade:** `src/core/tema/tokens.ts` — nunca declare cores, fontes, raios ou sombras inline
- **CSS espelho:** `src/core/tema/variaveis.css` deve ser mantido sincronizado com `tokens.ts`
- **Consumo:** Use `usarCores()` para cores, `FONTES`, `RAIO_BORDA`, `SOMBRAS` de `tokens.ts`

### Acessibilidade (WCAG AA)
- Contraste mínimo 4.5:1 para texto normal, 3:1 para texto grande
- Sempre use pares `textoSobre*` ao colocar texto sobre superfícies coloridas
- Alvos de toque mínimos 44×44 CSS px (`Botao` já impõe `minHeight: 44px`)
- `:focus-visible` global definido — não remova ou oculte
- Respeite `prefers-reduced-motion: reduce`

### Componentes
- Um componente por arquivo em `src/components/ui/` (reutilizáveis) ou domínio específico
- Props tipadas com `React.*HTMLAttributes` para estender nativo
- Variantes via prop `variante` (não classes CSS múltiplas)
- Estados: `disabled`, `loading`, `erro` quando aplicável

### Arquitetura
- **Regra de ouro:** Camadas internas não conhecem externas
- `core/` → puro (sem React, sem banco, sem framework)
- `data/` → implementa contratos do `core/`
- `components/`, `pages/` → consomem `core/` e `data/`, não são consumidos
- Nunca importe de `data/` ou `components/` dentro de `core/`
