# Farmácia Viva em Rede - Regras de Negócio e Fluxos de Usuário

---

## 1. REGRAS DE NEGÓCIO (RBN)

### 1.1 Identidade e Autenticação

| # | Regra | Descrição |
|---|-------|-----------|
| RBN-001 | **Tipos de usuário suportados** | O sistema define três papéis (enum `TipoUsuario`): `comum` (Usuário Comum), `extensionista` (Extensionista Rural), `responsavel_jardim` (Responsável por Jardim). |
| RBN-002 | **Autenticação simulada (MVP)** | Não há backend de autenticação real. O login é feito selecionando um perfil pré-configurado (mock) via `ModalLogin`. A sessão persiste em `localStorage` (`@farmacia-viva:sessao-usuario`). |
| RBN-003 | **Perfil padrão** | Se não houver sessão salva, o sistema autentica automaticamente o primeiro usuário do tipo `comum` encontrado nos mocks. |
| RBN-004 | **Troca de perfil** | O usuário pode alternar entre perfis pré-configurados via `select` no cabeçalho, recarregando a sessão com o novo `usuarioAtivo`. |

### 1.2 Controle de Acesso (RBAC)

| # | Regra | Descrição |
|---|-------|-----------|
| RBN-005 | **Permissões por papel** | Definidas em `PERMISSOES_POR_PAPEL` (`permissoes.ts`):<br>- **comum**: `visualizar_mapa`, `participar_forum`, `agendar_visita`, `acessar_assistente`<br>- **extensionista**: todas as de comum + `cadastrar_jardim`, `alternar_alerta_colheita`<br>- **responsavel_jardim**: todas as de comum + `alternar_alerta_colheita` |
| RBN-006 | **Verificação de permissão** | Função `usuarioPossuiPermissao(usuario, permissao)` usada via hook `usarAutenticacao().temPermissao()`. |
| RBN-007 | **Verificação de papel** | Função `usuarioPossuiPapel(usuario, papeis[])` usada via hook `usarAutenticacao().temPapel()`. |
| RBN-008 | **UI condicional** | Botões/ações (ex.: "Cadastrar Novo Jardim", alternar alerta de colheita) só são renderizados se `temPermissao('cadastrar_jardim')` ou `temPermissao('alternar_alerta_colheita')` for verdadeiro. |

### 1.3 Jardins Medicinais

| # | Regra | Descrição |
|---|-------|-----------|
| RBN-009 | **Tipos de jardim** | Dois tipos (enum `TipoJardim`): `publico` e `particular`. |
| RBN-010 | **Cadastro de jardim** | Apenas usuários com permissão `cadastrar_jardim` (extensionistas) podem cadastrar. O campo `extensionista_id` é fixado no ID `2` (João Batista de Lima) no mock atual. |
| RBN-011 | **Campos obrigatórios do jardim** | `nome`, `nome_responsavel`, `contato_responsavel`, `endereco`, `latitude`, `longitude`, `tipo_jardim`, `plantas_disponiveis` (mínimo 1). |
| RBN-012 | **Plantas disponíveis** | Armazenadas como array de strings livres (`plantas_disponiveis`). Opcionalmente referenciam `EspeciePlanta.slug` via `especies_slugs`. |
| RBN-013 | **Alerta de colheita** | Flag booleana `aviso_colheita_ativo`. Somente extensionistas e responsáveis por jardim (`alternar_alerta_colheita`) podem alternar. Exibe badge "Colheita Ativa" no card e detalhes. |
| RBN-014 | **Filtros de busca** | Por tipo (`publico`/`particular`), alerta ativo, nome da planta, termo livre (nome, endereço, responsável). |
| RBN-015 | **Ordenação por distância** | Lista de jardins é ordenada pela distância do usuário (geolocalização via `navigator.geolocation` ou coordenadas padrão do IFPE Jaboatão). |

### 1.4 Agendamento de Visitas

| # | Regra | Descrição |
|---|-------|-----------|
| RBN-016 | **Quem pode agendar** | Qualquer usuário autenticado com permissão `agendar_visita` (todos os papéis). |
| RBN-017 | **Dados do agendamento** | `jardim_id`, `usuario_id` (do usuário logado), `data_horario` (ISO string), `status` (padrão: `pendente`). |
| RBN-018 | **Status da visita** | Enum `StatusVisita`: `pendente`, `confirmado`, `cancelado`. |
| RBN-019 | **Fluxo de agendamento** | Usuário clica em "Agendar Visita" no card do jardim ou na página de detalhes → abre `ModalAgendarVisita` → seleciona jardim, data/hora, observação opcional → confirma → cria registro no repositório mock → feedback visual de sucesso. |
| RBN-020 | **Pré-seleção de jardim** | Se o modal for aberto via URL (`?jardim=ID`) ou botão no card, o jardim vem pré-selecionado. |
| RBN-021 | **Validação** | Requer jardim selecionado e data/hora preenchida. Requer usuário autenticado. |

### 1.5 Fórum Comunitário

| # | Regra | Descrição |
|---|-------|-----------|
| RBN-022 | **Quem pode participar** | Qualquer usuário autenticado com permissão `participar_forum` (todos os papéis). |
| RBN-023 | **Criação de tópico** | Qualquer usuário autenticado pode criar tópico (título, descrição, imagens opcionais). |
| RBN-024 | **Comentários** | Qualquer usuário autenticado pode comentar em tópicos. Comentários armazenam `usuario_id`, `usuario_nome`, `conteudo`, `badges_atribuidas`. |
| RBN-025 | **Badges** | Sistema de badges informativo (ex.: `lider_comunitaria`, `mestre_do_cultivo`) exibido ao lado do nome do autor no comentário. |

### 1.6 Espécies Vegetais (Catálogo Botânico)

| # | Regra | Descrição |
|---|-------|-----------|
| RBN-026 | **Entidade `EspeciePlanta`** | Rica em dados: nomenclatura (popular, científico, família, sinonímias), distribuição, morfologia, partes utilizadas, agronomia (ciclo, propagação, clima, solo, plantio/colheita), fotos. |
| RBN-027 | **Identificação por slug** | Chave única `slug` (ex.: `erva-cidreira`) usada para vincular a jardins (`especies_slugs`) e buscar imagens (`/assets/plants/{slug}/`). |
| RBN-028 | **Exibição no detalhe do jardim** | Chips clicáveis por planta. Se houver `slug` correspondente no mock, abre painel com abas: **Nomenclatura**, **Fotos**, **Morfologia**, **Agronomia**. |
| RBN-029 | **Dados mockados** | 8 espécies no mock: erva-cidreira, guaco, boldo-brasileiro, alecrim, capim-santo, hortelã, manjericão, camomila. |

### 1.7 Assistente de IA

| # | Regra | Descrição |
|---|-------|-----------|
| RBN-030 | **Acesso** | Permissão `acessar_assistente` (todos os papéis). |
| RBN-031 | **Interface** | Widget flutuante (canto inferior direito) + página dedicada (`/assistente`). |
| RBN-032 | **Escopo (MVP)** | Apenas UI. Integração real com IA e fontes oficiais (ANVISA, Farmacopeia, etc.) prevista no roadmap. |

### 1.8 Contato com Extensão

| # | Regra | Descrição |
|---|-------|-----------|
| RBN-033 | **Formulário de contato** | Disponível na página Início. Campos: nome, email, assunto, mensagem. Salva como `MensagemContato` (mock). |

### 1.9 Dados Geográficos

| # | Regra | Descrição |
|---|-------|-----------|
| RBN-034 | **Região de referência** | Entorno do campus IFPE Jaboatão dos Guararapes (PE). Coordenadas padrão: `-8.1620, -34.9435`. |
| RBN-035 | **Mapa interativo** | Leaflet.js com marcadores por jardim. Clique no marcador → solicita visita. |
| RBN-036 | **Geolocalização do usuário** | `navigator.geolocation.getCurrentPosition()` com fallback para coordenadas padrão. Usada para ordenar jardins por proximidade. |

### 1.10 Persistência e Arquitetura

| # | Regra | Descrição |
|---|-------|-----------|
| RBN-037 | **Repositórios em memória** | Implementações `*EmMemoria` simulam PostgreSQL. Dados iniciais em `dadosIniciais.ts`. |
| RBN-038 | **Contratos de repositório** | Interfaces `IRepositorio*` em `contratos.ts` prontas para implementação SQL. |
| RBN-039 | **Injeção de dependências** | Repositórios instanciados em `src/data/repositorios/index.ts` e dependências cruzadas configuradas (ex.: `RepositorioVisitas` recebe `RepositorioJardins` e `RepositorioUsuarios` para popular relacionamentos). |
| RBN-040 | **Idioma do código** | Todo código (componentes, variáveis, funções, comentários) em português. |

---

## 2. FLUXOS DE USUÁRIO

### 2.1 USUÁRIO COMUM (Acesso a Informações)
**Papel:** `comum` | **Permissões:** `visualizar_mapa`, `participar_forum`, `agendar_visita`, `acessar_assistente`

| Etapa | Ação | Tela/Componente | Regras Envolvidas |
|-------|------|-----------------|-------------------|
| 1 | Acessa o sistema | Página Inicial (`/`) | RBN-002, RBN-003 |
| 2 | Visualiza indicadores da rede | `PaginaInicio` → `SecaoHero`, cards de indicadores | RBN-013 (colheitas ativas), RBN-026 (espécies) |
| 3 | Navega pelo mapa de jardins | `PaginaInicio` → `MapaLeaflet` OU `PaginaJardins` → `MapaLeaflet` | RBN-034, RBN-035, RBN-036 |
| 4 | Filtra/busca jardins | `PaginaJardins` → filtros (tipo, busca, planta) | RBN-014 |
| 5 | Vê detalhes de um jardim | Clica no card/marcador → `PaginaJardimDetalhes` (`/jardins/:id`) | RBN-011, RBN-012, RBN-013, RBN-028 |
| 6 | Consulta informações botânicas | Em `PaginaJardimDetalhes`, clica no chip da planta → `InformacoesEspecie` (abas Morfologia/Agronomia) | RBN-026, RBN-027, RBN-028 |
| 7 | Agenda visita a um jardim | Botão "Agendar Visita" no card ou detalhe → `ModalAgendarVisita` | RBN-016, RBN-017, RBN-019, RBN-020, RBN-021 |
| 8 | Participa do fórum | `PaginaForum` → `VisualizacaoForum` → lê tópicos, comenta, cria tópico | RBN-022, RBN-023, RBN-024, RBN-025 |
| 9 | Usa Assistente de IA | Widget flutuante ou página `/assistente` → `InterfaceAssistenteIA` | RBN-030, RBN-031, RBN-032 |
| 10 | Envia contato para extensão | Página Inicial → `FormularioContatoExtensionista` | RBN-033 |
| 11 | Alterna perfil (simula outro usuário) | Cabeçalho → `select` de perfis → `autenticarPorId` | RBN-004 |

---

### 2.2 EXTENSIONISTA RURAL
**Papel:** `extensionista` | **Permissões:** todas do comum + `cadastrar_jardim`, `alternar_alerta_colheita`

| Etapa | Ação | Tela/Componente | Regras Envolvidas |
|-------|------|-----------------|-------------------|
| 1-10 | **Todos os fluxos do Usuário Comum** | (mesmos componentes) | RBN-005 (permissões estendidas) |
| 11 | Cadastra novo jardim medicinal | `PaginaJardins` → botão "Cadastrar Novo Jardim" → `ModalCadastrarJardim` | RBN-010, RBN-011, RBN-012 |
| 12 | Alterna alerta de colheita | `PaginaJardins` ou `PaginaJardimDetalhes` → botão/badge no card → `aoAlternarAlertaColheita` | RBN-013, RBN-005 (`alternar_alerta_colheita`) |
| 13 | Gerencia jardins cadastrados | Visualiza seus jardins no mapa/lista (filtrados por `extensionista_id` no futuro) | RBN-010 (extensionista_id fixado no mock) |
| 14 | Orienta a comunidade no fórum | Cria tópicos técnicos, responde dúvidas, compartilha saberes | RBN-023, RBN-024, RBN-025 (badges como `mestre_do_cultivo`) |
| 15 | Recebe contatos da comunidade | Mensagens via `FormularioContatoExtensionista` chegam à equipe | RBN-033 |

> **Nota:** No MVP, o `extensionista_id` no cadastro de jardim é fixo (`2` - João Batista). Em versão real, seria o ID do extensionista logado.

---

### 2.3 AGENTE COMUNITÁRIO DE SAÚDE (ACS)
**Papel:** No modelo atual, o ACS mapeia para **`comum`** ou **`responsavel_jardim`**, dependendo da atuação.

#### Cenário A: ACS como Usuário Comum (consulta e encaminhamento)
| Etapa | Ação | Regras |
|-------|------|--------|
| 1-10 | Mesmos fluxos do Usuário Comum | RBN-005 (papel `comum`) |
| Específico | Encaminha pacientes para jardins com plantas indicadas | Usa mapa + detalhes + informações botânicas (RBN-028) |
| Específico | Agenda visitas técnicas para grupos/comunidades | RBN-019 |

#### Cenário B: ACS como Responsável por Jardim (gestão de horto local)
**Papel:** `responsavel_jardim` | **Permissões:** comum + `alternar_alerta_colheita`

| Etapa | Ação | Tela/Componente | Regras Envolvidas |
|-------|------|-----------------|-------------------|
| 1-10 | **Todos os fluxos do Usuário Comum** | | RBN-005 (papel `responsavel_jardim`) |
| 11 | Alterna alerta de colheita do seu jardim | `PaginaJardins`/`PaginaJardimDetalhes` → botão no card do seu jardim | RBN-013, RBN-005 (`alternar_alerta_colheita`) |
| 12 | Gerencia informações do seu horto | (Futuro: edição de plantas, responsável, contato) | RBN-011, RBN-012 |
| 13 | Recebe agendamentos de visita | Visitas aparecem com status `pendente`/`confirmado` | RBN-018, RBN-019 |
| 14 | Participa do fórum como referência local | Cria tópicos sobre manejo local, responde comunidade | RBN-023, RBN-024, RBN-025 |

> **Observação:** O sistema não distingue hoje "meus jardins" por `responsavel_jardim` logado. A associação é via `nome_responsavel`/`contato_responsavel` no cadastro do jardim. Em versão real, haveria vinculo `usuario_id` → `JardimMedicinal`.

---

## 3. RESUMO DE PERMISSÕES POR FUNCIONALIDADE

| Funcionalidade | Comum | Extensionista | Responsável Jardim |
|----------------|:-----:|:-------------:|:------------------:|
| Ver mapa e jardins | ✅ | ✅ | ✅ |
| Filtrar/buscar jardins | ✅ | ✅ | ✅ |
| Ver detalhes do jardim | ✅ | ✅ | ✅ |
| Ver informações botânicas | ✅ | ✅ | ✅ |
| Agendar visita | ✅ | ✅ | ✅ |
| Participar do fórum (ler/criar/comentar) | ✅ | ✅ | ✅ |
| Usar Assistente de IA | ✅ | ✅ | ✅ |
| Enviar contato extensão | ✅ | ✅ | ✅ |
| **Cadastrar jardim** | ❌ | ✅ | ❌ |
| **Alternar alerta de colheita** | ❌ | ✅ | ✅ |
| Gerenciar usuários (admin) | ❌ | ❌ | ❌ |

---

## 4. ENTIDADES PRINCIPAIS E RELACIONAMENTOS

```
Usuario (1) ──────< (N) VisitaAgendada >────── (1) JardimMedicinal
    │                                               │
    │                                               │
    └───────────< (N) TopicoForum                   │
                     │                              │
                     └───────────< (N) ComentarioForum
JardimMedicinal (N) ───> (N) EspeciePlanta (via especies_slugs / plantas_disponiveis)
```

---

## 5. PONTOS DE ATENÇÃO PARA EVOLUÇÃO (BACKLOG TÉCNICO)

1. **Autenticação real** — Substituir mock por JWT/OAuth, hash de senha, refresh token.
2. **Vinculação Responsável↔Jardim** — Adicionar `responsavel_usuario_id` em `JardimMedicinal` para ACL fina.
3. **Vinculação Extensionista↔Jardim** — Usar `extensionista_id` do usuário logado no cadastro (não fixo).
4. **Gestão de visitas** — Tela para extensionista/responsável confirmar/cancelar visitas (`status`).
5. **Notificações** — Email/push para agendamento, confirmação, alerta de colheita.
6. **Validação de coordenadas** — Verificar se lat/lng estão dentro da região de atuação.
7. **Versionamento de espécies** — Controle de alterações no catálogo botânico.
8. **Auditoria** — Log de ações sensíveis (cadastro jardim, alteração alerta, exclusão).
9. **LGPD** — Consentimento, direito ao esquecimento, anonimização.
10. **Testes automatizados** — Unitários (regras), integração (repositórios), E2E (fluxos críticos).