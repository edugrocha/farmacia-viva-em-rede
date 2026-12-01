# DEPLOY.md — Handoff de produção

Documento de passagem de bastão. Não é checklist de "pronto": registra o que
ainda **não** está fechado, o que foi apenas preparado e o que precisa de
servidor. Onde um achado já vive em um relatório de auditoria, o relatório é
referenciado em vez de reescrito.

Auditorias de referência (locais, não versionadas — ver `.gitignore`):

- `.impeccable/audit/2026-12-01T16-59-23Z__project.md` — auditoria do projeto
  inteiro (15/20). Fonte dos achados P1 de segurança.
- `.impeccable/audit/2026-12-01T15-03-31Z__src-pages-paginapublicacoes-tsx.md`
  — auditoria da página Publicações (18/20).
- `.impeccable/audit/2026-11-26T23-24-06Z__project.md` — auditoria anterior
  (14/20), contexto histórico.

Estado do build nesta data: `npm run build` passa (`tsc` + `vite build`, 474 kB
/ 140 kB gzip, majoritariamente Leaflet).

---

## Blockers de produção (fora do alcance do /impeccable)

### 1. Backend de autenticação — o adaptador é só a costura

O que existe hoje é uma **fronteira de confiança** (`IAutenticacaoAdapter` em
`src/core/autenticacao/contratoAutenticacao.ts`), não um backend. A sessão
continua 100% client-side.

- **Impersonação reduzida, não encerrada.** Um id inventado é rejeitado (o
  adaptador revalida contra a fonte de verdade; um id inexistente não vira
  sessão). Mas **qualquer id que exista ainda vira sessão** — não há senha nem
  credencial real validada. O vetor "assumir o id de outro usuário existente"
  segue aberto.
- **RBAC é chamável pelo cliente.** As permissões vivem em
  `src/core/autenticacao/permissoes.ts` e são consultadas no cliente
  (`ControleAcesso`, `temPapel`/`temPermissao`). É cosmético até o servidor
  revalidar.
- **P1.1 e P1.3 = preparados, não aplicados.** A estrutura (adaptador,
  `UsuarioPublico` sem `senha_hash`, injeção em `main.tsx`) está pronta para
  receber um backend, mas nenhum controle é imposto no servidor.

Obrigações do servidor (contrato mínimo que o adaptador de produção precisa
cumprir):

1. **Sessão assinada** — token assinado/criptografado com expiração, validado a
   cada requisição.
2. **Cookie HttpOnly** (+ `Secure`, `SameSite`) — o token não pode ser lido por
   JavaScript.
3. **Revalidação de papel no servidor** — toda mutação revalida o papel; nunca
   confiar no papel que o cliente diz ter.
4. **Loja de credenciais separada de `IRepositorioUsuarios`** — o repositório
   atual já devolve `UsuarioPublico` (sem `senha_hash`), então a tabela de
   credenciais (hash+salt) precisa viver fora dele, acessível só ao servidor.

### 2. CSP no servidor — `public/_headers` só vale em Netlify/Cloudflare Pages

`public/_headers` (versionado) carrega o CSP e os cabeçalhos de segurança, mas
esse arquivo **só é lido** por Netlify e Cloudflare Pages. Em qualquer outro
host o CSP **não é aplicado** e a superfície de XSS/injeção fica aberta.

Cabeçalho a replicar (idêntico ao de `public/_headers`):

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://tile.openstreetmap.org https://a.tile.openstreetmap.org https://b.tile.openstreetmap.org https://c.tile.openstreetmap.org; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Permissions-Policy: geolocation=(self), camera=(), microphone=()
```

Notas: `style-src 'unsafe-inline'` é necessário (React aplica estilos inline e
há `<style>` em componentes); `script-src` é `'self'` sem `unsafe-inline`/
`unsafe-eval` (o bootstrap de tema virou `/theme-init.js`); `img-src` inclui os
tiles a/b/c do OpenStreetMap usados pelo Leaflet.

**nginx** (`server` ou `location /`):

```nginx
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://tile.openstreetmap.org https://a.tile.openstreetmap.org https://b.tile.openstreetmap.org https://c.tile.openstreetmap.org; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Permissions-Policy "geolocation=(self), camera=(), microphone=()" always;
```

**Apache** (`.htaccess`):

```apache
<IfModule mod_headers.c>
  Header always set Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://tile.openstreetmap.org https://a.tile.openstreetmap.org https://b.tile.openstreetmap.org https://c.tile.openstreetmap.org; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "DENY"
  Header always set Permissions-Policy "geolocation=(self), camera=(), microphone=()"
</IfModule>
```

**S3** — o S3 puro não define cabeçalhos de resposta por objeto de forma
prática. Use **CloudFront** com uma *Response Headers Policy* contendo os
valores acima (é o caminho suportado).

**Vercel** (`vercel.json`):

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Content-Security-Policy", "value": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://tile.openstreetmap.org https://a.tile.openstreetmap.org https://b.tile.openstreetmap.org https://c.tile.openstreetmap.org; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Permissions-Policy", "value": "geolocation=(self), camera=(), microphone=()" }
      ]
    }
  ]
}
```

**Kubernetes ingress (nginx)** — anotações no `Ingress`:

```yaml
metadata:
  annotations:
    nginx.ingress.kubernetes.io/configuration-snippet: |
      more_set_headers "Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://tile.openstreetmap.org https://a.tile.openstreetmap.org https://b.tile.openstreetmap.org https://c.tile.openstreetmap.org; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";
      more_set_headers "Referrer-Policy: strict-origin-when-cross-origin";
      more_set_headers "X-Content-Type-Options: nosniff";
      more_set_headers "X-Frame-Options: DENY";
      more_set_headers "Permissions-Policy: geolocation=(self), camera=(), microphone=()";
```

### 3. Verificação visual com browser real — não houve

Nenhum ciclo teve Chromium disponível; não há screenshots de referência
(goldens). Os itens abaixo foram validados **só por build/detector** (leitura de
código), não por render real:

- **Fontes** — auto-hospedadas com `font-display: swap`
  (`public/assets/fonts/fonts.css`), mas o carregamento e o fallback reais não
  foram confirmados em navegador.
- **Hierarquia de títulos** — conferida por leitura estática do JSX (ver
  "Pendências abertas" abaixo), não pelo outline renderizado.
- **De-duplicação de rodapé** — conferida por leitura estática (ver abaixo).
- **Acesso por teclado ao mapa** — **não testado**. O mapa Leaflet continua
  sem alternativa focável por teclado/leitor de tela (P2 da auditoria).

---

## Pendências abertas do polish

### Rodapé "duplicado" na página Publicações

O landmark `<footer>` interno foi removido (agora é um `<div role="note">`), então
**não há mais landmark duplicado**. Resta checar duplicação de **conteúdo**: o
texto do bloco é "Farmácia Viva em Rede — materiais educativos de uso seguro.",
enquanto o `Rodape` global traz o slogan "Conectando comunidades a jardins
medicinais certificados." e a navegação (Início, Jardins, Fórum, Publicações,
Sobre, Assistente de IA). **Não há repetição de conteúdo nem de links** — apenas
a marca "Farmácia Viva em Rede" aparece nos dois, o que é esperado. Logo, **não
há extração pendente**; o bloco é conteúdo próprio da página, não um rodapé
duplicado.

### Hierarquia de títulos (outline) — `PaginaJardimDetalhes`

Contagem estática por página (h1/h2/h3), com o caso do jardim detalhado:

- **PaginaJardimDetalhes**
  - `h1` — nome do jardim (`JardimCabecalho`)
  - `h2` — "Informações do Jardim" (`Secao nivel={2}`)
  - `h2` — "Espécies Disponíveis" (`Secao nivel={2}`)
    - `h2` — nome popular da espécie (`NomenclaturaEspecie`) ← **anomalia**
    - `h3` — títulos de seção das abas (`InformacoesEspecie` → `SectionTitle`)

**Anomalia (siblings vs parent/child):** o `h2` de `NomenclaturaEspecie` fica
**dentro** do `h2` "Espécies Disponíveis". Pela intenção, é filho (parent/child),
mas está no mesmo nível (irmão). O correto seria `h3` quando aninhado sob a
seção `h2`. **Não corrigido aqui** (fora do escopo: sem mudança de código de
aplicação); fica registrado para o próximo passe de `polish`/`harden`.

Demais páginas (h1 + h2, sem anomalia conhecida): `PaginaInicio` (h2),
`PaginaJardins` (h1+h2), `PaginaPublicacoes` (h1+h2), `PaginaSobre` (h1 + vários
h2), `PaginaAgendarVisita` (h1+h2), `PaginaForum` (h1), `PaginaAssistenteIA`
(h1).

---

## LGPD

- **Tiles do OpenStreetMap ainda recebem IP + coordenadas do tile.** O Leaflet
  faz requisições a `tile.openstreetmap.org` (e a/b/c), o que expõe IP e a
  posição aproximada a terceiros. As fontes já foram auto-hospedadas (sem
  chamada a terceiros), mas o **provedor de tiles próprio** (ou uma base de
  consentimento) **segue em aberto** — documentado, não implementado.
  Referência: P2 "Dependências de terceiros expõem PII" na auditoria
  `2026-12-01T16-59-23Z__project.md`.