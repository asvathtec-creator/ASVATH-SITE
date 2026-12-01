# ASVATH — Website e ecossistema digital

Monorepo pnpm do portal corporativo ASVATH (Namibe, Angola) e da aplicação administrativa.
Identidade: **Architecture of Possibilities**.

## Estrutura

| Caminho | Função |
|---|---|
| `apps/web` | Website público (Next.js, porta 3000) |
| `apps/admin` | Painel administrativo (Next.js, porta 3001), fronteira de segurança própria |
| `packages/design-tokens` | Paletas oficiais, tokens CSS e utilitário de contraste |
| `docs/` | Arquitetura, modelo de dados conceptual, estado e relatório da fase |
| `scripts/` | Verificação offline da fundação |

## Requisitos

- Node.js ≥ 20.11 (ver `.nvmrc`)
- pnpm 9.15 (`corepack enable` ou `npm i -g pnpm@9.15.0`)
- Docker (opcional, só para PostgreSQL local)

## Instalação e desenvolvimento

```powershell
pnpm install
copy apps\web\.env.example apps\web\.env.local
copy apps\admin\.env.example apps\admin\.env.local
pnpm dev            # web em :3000 e admin em :3001
```

Base de dados local (opcional, só a partir da Fase 3): `copy .env.example .env` e `pnpm db:up`.

## Verificações

```powershell
pnpm verify      # verificação offline (estrutura, HEX oficiais, contraste, segredos)
pnpm lint
pnpm typecheck
pnpm build
pnpm check       # todas as anteriores
```

## Regras que não podem ser quebradas

- Nunca versionar `.env*` reais nem `catalogo.pdf` (contém coordenadas bancárias, P8).
- Não alterar os HEX das paletas oficiais sem autorização.
- Farmácia, Serralharia e Rolote não são unidades comerciais na v1 (D3).
- Sem deploy em produção sem autorização explícita.

Estado do projeto: `docs/PROJECT_STATUS.md`. Relatório da Fase 1: `docs/PHASE1_REPORT.md`.
