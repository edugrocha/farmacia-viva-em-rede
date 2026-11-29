# Farmácia Viva em Rede

Plataforma comunitária para mapear hortos medicinais urbanos, agendar visitas técnicas e trocar saberes sobre plantas medicinais — com informações validadas por fontes oficiais de saúde (ANVISA, SUS, Farmacopeia Brasileira).

## Sobre o projeto

A **Farmácia Viva em Rede** conecta moradores a jardins medicinais próximos, reunindo mapeamento geoespacial, catálogo de plantas e orientação de saúde em um só lugar. O objetivo é facilitar o acesso a plantas medicinais confiáveis e valorizar o conhecimento tradicional das comunidades, com foco em acessibilidade, simplicidade e uso em dispositivos móveis.

Foi desenvolvido como projeto de extensão do IFPE — Campus Jaboatão dos Guararapes (PE), voltado principalmente a:

- **Moradores e comunidades**, que buscam plantas medicinais próximas de casa;
- **Agentes comunitários de saúde**, que orientam o uso seguro de plantas medicinais;
- **Extensionistas agrícolas**, que cadastram e gerenciam jardins medicinais;
- **Responsáveis por jardins**, que mantêm informações atualizadas sobre seus hortos.

### Principais funcionalidades

- **Mapa interativo de jardins** — visualização geográfica dos hortos cadastrados com filtros de busca;
- **Catálogo de espécies** — fichas botânicas com morfologia, indicações, contraindicações e validação regulatória (ANVISA/SUS);
- **Agendamento de visitas** — solicitação de visita técnica ou retirada de mudas diretamente pelo jardim desejado;
- **Fórum comunitário** — espaço para troca de saberes entre agentes de saúde, extensionistas e moradores;
- **Modo claro e escuro** — temas adaptáveis com contraste verificado para WCAG AA/AAA;
- **Design mobile-first** — interface pensada para uso em celulares, com toque acessível e leitura confortável em telas pequenas.

## Tecnologias

| Categoria | Tecnologias |
|-----------|-------------|
| Framework | React 18, TypeScript |
| Build / Dev | Vite |
| Roteamento | React Router DOM |
| Mapas | Leaflet + React-Leaflet |
| Estilização | Tailwind CSS, design system próprio (tokens centralizados) |
| Acessibilidade | WCAG AA/AAA, foco visível, navegação por teclado, ARIA |

O código é escrito estritamente em português (nomes de componentes, variáveis e comentários).

## Como executar localmente

### Pré-requisitos

- Node.js 18 ou superior
- npm ou yarn

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/edugrocha/farmacia-viva-em-rede.git
cd farmacia-viva-em-rede

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

O projeto estará disponível em `http://localhost:5173` (ou a porta indicada no terminal).

Para build de produção:

```bash
npm run build
```

## Contribuindo

Este é um projeto de código aberto voltado à comunidade. Contribuições são bem-vindas — seja corrigindo um typo, adicionando uma espécie ao catálogo ou melhorando a acessibilidade.

Veja o guia completo em [CONTRIBUTING.md](CONTRIBUTING.md).

Antes de enviar, verifique se o build passa:

```bash
npm run build
```

## Reportar bugs ou sugerir melhorias

Se não quiser enviar código, abra uma issue no GitHub para:

- Reportar um erro ou comportamento estranho;
- Sugerir uma nova funcionalidade;
- Falar sobre acessibilidade ou usabilidade.

## Etiquetas (labels)

Usamos estas etiquetas nas issues e pull requests:

- `bug` — algo está quebrado ou comporta-se errado;
- `feature` — nova funcionalidade;
- `documentation` — melhoria na documentação;
- `good first issue` — boa para quem quer contribuir pela primeira vez.

## Contato

legr@discente.ifpe.edu.br


**IFPE — Campus Jaboatão dos Guararapes** · Projeto de extensão Farmácia Viva em Rede
