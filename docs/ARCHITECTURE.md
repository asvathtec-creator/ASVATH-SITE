# Arquitetura — fundação

Estado: fundação escrita, **não verificada por build** (ver PHASE1_REPORT).

## Aplicações

- `apps/web` — site público. Não executa operações administrativas.
- `apps/admin` — painel. Cabeçalhos `X-Robots-Tag: noindex, nofollow` e `Cache-Control: no-store`.
  Autenticação e autorização: **pendentes (P12)**; serão implementadas e testadas na Fase 3.
- `packages/design-tokens` — fonte única das paletas. Consumido como TypeScript (sem passo de build)
  via `transpilePackages`. Não contém segredos.

As duas aplicações não partilham segredos nem sessões. Ter interfaces separadas não substitui autenticação,
autorização e validação no servidor (Fase 3).

## Decisões técnicas da Fase 1

1. Monorepo pnpm com `apps/*` e `packages/*`. Sem microserviços.
2. Next.js 15 (App Router), React 19, TypeScript estrito. Versões em intervalos `^`; o `pnpm-lock.yaml`
   é gerado no primeiro `pnpm install` e deve ser versionado.
3. Motion e Lucide React (stack de referência) serão adicionados à `apps/web` na Fase 2, quando forem usados.
4. Cabeçalhos básicos de segurança em ambas as apps. CSP estrita fica para a Fase 3 (requer nonces e testes).
5. Variáveis de ambiente por aplicação (`apps/*/.env.example`), porque o Next.js lê `.env` dentro de cada app.
6. Escolha de ORM/driver e ferramenta de migrações **não decidida**; a decidir na Fase 3 com o modelo validado.
7. Ficheiros `public/` e imagens do cliente **não** foram copiados: dependem de P6 (direitos) e P9 (vetorial).

## Fluxo D15 (planeado para a Fase 3)

Formulário → validação no servidor → PostgreSQL/Neon (fonte de verdade) → confirmação ao cliente →
painel → notificação por email. Falha de email nunca elimina o registo. Transactional Outbox será
avaliado na Fase 3 conforme a complexidade real.

## Proposta (não aprovada)

Papéis de base de dados distintos: site público com permissão mínima de inserção; painel com leitura e
atualização. Reforça a fronteira de segurança entre as apps.
