# Inventário dos projetos para o portfólio

Levantamento de 2026-12-05 para alimentar o README do perfil e o site `edsondev.com.br`.
Fora de escopo: `agendamento*`, AestheticFlow e tudo da Controllab.

**De onde vem cada dado:** README, `composer.json`, `package.json`, `Cargo.toml`, `build.gradle.kts`,
`Dockerfile`, `docker-compose.yml`, `deploy/`, `.env.example`, rotas e configuração do servidor, lidos nas
cópias locais de `~/Storage/Projetos/<repo>`; visibilidade e branch padrão pelo `gh`; links raw pelo `curl -sI`.
O que não aparece em nenhuma dessas fontes está marcado como **não informado**.

**Como ler a coluna de RAM**

- **medido**: número registrado em `docs/relatorio.md` do próprio projeto.
- **estimativa**: faixa deduzida da stack e do que os dois projetos medidos mostraram. Nenhum container foi
  construído ou subido neste levantamento; toda linha "estimativa" precisa de medição antes do deploy.
- Regra do padrão (`docs/padrao-deploy-edsondev.md`): `mem_limit` padrão 128m, máximo 192m, soma das demos
  novas ≤ 450m; Worker na Cloudflare não consome RAM da VPS; sem Postgres/MySQL/JVM no deploy da demo.

## 1. Resumo

| Projeto | Repo | O que é | Stack | Tipo | Branch com o código mais novo | Último commit | Visibilidade | RAM para demo | Cabe em 200 MB | Subdomínio | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Zelo | `zelo` | Controle de aluguéis para locador pessoa física, com recibos em PDF | PHP 8.3+ · Laravel 13 · Blade + Alpine.js + Tailwind 4 · SQLite | web | `main` local = `origin/work` | `4e795c3` · 2026-12-05 | pública | estimativa 60–100 MB | sim | `zelo.edsondev.com.br` | precisa de ajuste |
| Dia 20 | `dia20` | Calendário de prazos do MEI (DAS dia 20, DASN até 31/05) | PHP 8.3+ · Laravel 13 · Blade + Alpine.js + Tailwind 4 · SQLite | web | `main` local = `origin/work` | `2ff559d` · 2026-12-05 | pública | estimativa 80–140 MB | provavelmente (medir) | `dia20.edsondev.com.br` | precisa de ajuste |
| Quita | `cobranca-pix` | Cobrança Pix com QR e conferência para MEI e autônomo | PHP 8.3+ · Laravel 13 · Blade + Alpine.js + Tailwind 4 · SQLite | web | `quita-v1` = `origin/quita-v1` | `a915895` · 2026-12-05 | pública | estimativa 60–100 MB | sim | `quita.edsondev.com.br` | precisa de ajuste |
| Point Of Sale (P.O.S.) | `caixa-pdv` | Caixa, venda rápida, estoque e recibo interno para loja pequena | PHP 8.3+ · Laravel 13 · Blade + Alpine.js + Tailwind 4 · SQLite | web | `main` local = `origin/work` | `9abb595` · 2026-12-05 | pública | medido: pico 55,5 MiB | sim | `pos.edsondev.com.br` | pronto para subir |
| Brio | `proposta-pdf` | Propostas comerciais com link público, PDF A4, assinatura e cobrança | TypeScript · Next.js 16 · React 19 · SQLite (`node:sqlite`) | web | `main` = `work` = `origin/work` | `57b5a6c` · 2026-12-05 | pública | medido: 145,1 MiB (pico 151,6 MiB) | sim, com teto de 192m | `brio.edsondev.com.br` | pronto para subir |
| Comandê | `comande` | Cardápio digital por QR e pedidos ao vivo, com cozinha em tempo real | TypeScript · Node 22+ · Fastify 5 · WebSocket · SQLite · React 19 | web | `main` local = `origin/work` | `443df06` · 2026-12-05 | pública | estimativa 60–110 MB | provavelmente (medir) | `comande.edsondev.com.br` | precisa de ajuste |
| Bancada | `bancada` | Ordens de serviço para assistência técnica e oficinas | PHP 8.3+ · Laravel 13 · Blade + Alpine.js + Tailwind 4 · SQLite | web | `main` local = `origin/work` | `db18917` · 2026-12-05 | pública | estimativa 60–100 MB | sim | `bancada.edsondev.com.br` | precisa de ajuste |
| Hookline | `hookline` | Entrega de webhooks assinados, retries e conectores | TypeScript · Node 24 · Fastify 5 · SQLite · React 19 · SDK em TS e Python | web | `padrao-wip` = `origin/padrao-wip` = `origin/work` | `2ed7080` · 2026-12-05 | pública | estimativa 70–120 MB | provavelmente (medir) | `hookline.edsondev.com.br` | precisa de ajuste |
| Travessia | `travessia` | Migração de bancos Access para a web, com auditoria | TypeScript · Node 24 · NestJS 11 · Prisma 6 · SQLite | web (+ CLI) | `main` local = `origin/work` | `24eca13` · 2026-12-05 | pública | estimativa 110–170 MB | no limite (medir) | `travessia.edsondev.com.br` | precisa de ajuste |
| Ticktape | `ticktape` | Apontador de horas desktop, local-first | Rust · iced 0.14 · rusqlite · clap | desktop (+ CLI) | `main` local = `origin/work` | `144b471` · 2026-12-05 | pública | não se aplica | — | `ticktape.edsondev.com.br` (landing) | só vitrine |
| Fairshare | `fairshare` | Rateio de despesas de viagem, offline-first | TypeScript · Expo 58 / React Native · expo-sqlite · i18next | mobile (Android/iOS) + web | `main` local = `origin/work` | `4147132` · 2026-12-05 | pública | não se aplica | — | `fairshare.edsondev.com.br` (landing) | só vitrine |
| Portaria | `portaria` | Check-in com QR para eventos, offline-first | Kotlin 2.2 · Jetpack Compose · Room · CameraX | android | `main` local = `origin/work` | `b7cbf41` · 2026-12-05 | pública | não se aplica | — | `portaria.edsondev.com.br` (landing) | só vitrine |
| Probe | `probe` | Cliente HTTP nativo para desktop | Rust · iced 0.14 · ureq · keyring | desktop | `work` = `origin/work` | `062e378` · 2026-12-05 | pública | não se aplica | — | `probe.edsondev.com.br` (landing) | só vitrine |
| waitup | `waitup` | Espera uma porta TCP ou uma URL HTTP ficar pronta e sai | Rust · clap 4 · ureq 2 | CLI | `work` = `origin/work` | `2710415` · 2026-12-05 | **privada** | não se aplica | — | `waitup.edsondev.com.br` (landing) | só vitrine |
| Rola20 | `vtt-edson` | Mesa virtual de RPG para D&D 5e (2014) | TypeScript · Fastify 5 · WebSocket · PostgreSQL 16 · React 19 · PixiJS · Flutter | web + mobile | `main` local | `b72ea22` · 2026-12-03 | pública (GitHub 311 commits atrás) | estimativa 150–280 MB | **não** | `vtt-edson.edsondev.com.br` | só vitrine |
| edsondev.com.br | `edsondev-site` | Site e portfólio interativo | TypeScript · Cloudflare Workers + Static Assets · Wrangler 4 | web (Worker) | `main` = `origin/main` | `f2ebbe0` · 2026-12-02 | **privada** | 0 MB (Worker) | — | `edsondev.com.br` | já no ar |

## 2. Achados que pedem ação

1. **`cobranca-pix` mostra a cara errada no GitHub.** A branch padrão é `main` (`b8cea42`, 2026-12-04), onde o
   README é uma versão antiga do Quita (81 linhas, só em português, sem GIF) e `docs/assets/preview.gif` não existe
   (raw devolve 404). O Quita de verdade, com README em inglês e português, GIF e capturas, está em `quita-v1`. O selo
   de CI do README aponta para `edsoncantuaria/quita/actions`, repositório que não existe (404). **Como o README do
   perfil trata isso:** o link da coluna "Código" aponta direto para
   https://github.com/edsoncantuaria/cobranca-pix/tree/quita-v1 (200), não para a raiz do repositório.
2. **`caixa-pdv` e `proposta-pdf` têm a branch padrão atrasada.** No GitHub a padrão é `main` (P.O.S. `ef600cc`,
   Brio `f68ce72`, ambos de 2026-12-04); o código mais novo, com o GIF, está em `work` (raw do GIF dá 404 em `main`).
   **Como o README do perfil trata isso:** os dois links da coluna "Código" apontam para `/tree/work` de cada
   repositório (ambos 200), não para a raiz.
3. **`vtt-edson` tem código novo fora do GitHub.** O `main` local (`b72ea22`) está 311 commits à frente de
   `origin/main` (`64c0c1c`, 2026-09-26) e ainda há 4 arquivos modificados sem commit. O que o GitHub mostra hoje
   é a versão de setembro. **Por isso o README do perfil não linka o `vtt-edson`:** o Rola20 aparece na seção "Em
   construção" com a descrição da versão local e a nota "código público em breve". O link só entra depois do push.
4. **`GET /health` só existe no P.O.S. e no Brio.** Comandê e Hookline respondem em `/api/health`; Zelo, Dia 20,
   Quita, Bancada, Travessia e Rola20 não têm rota de saúde. O padrão pede `/health` em todo serviço.
5. **`deploy/` pronto só no P.O.S. e no Brio** (compose com limites, exemplo de ingress e README de 5 linhas).
   Quita e Hookline têm Dockerfile multi-stage, mas sem compose nem `deploy/`.
6. **Nenhum subdomínio de projeto está no ar.** `zelo`, `dia20`, `quita`, `pos`, `brio`, `comande`, `bancada`,
   `hookline`, `travessia`, `ticktape`, `fairshare`, `portaria`, `probe`, `waitup` e `vtt-edson` em
   `*.edsondev.com.br` não resolvem em DNS neste levantamento; só o apex `edsondev.com.br` responde.
7. **Três Dockerfiles não produzem uma demo pronta.** Zelo, Dia 20 e Bancada não constroem os assets de front,
   não semeiam o banco e não têm `.dockerignore`. No Bancada, `docs/revisao.md` registra "O Dockerfile não foi
   construído/validado em container nesta rodada".
8. **Corte de nota do padrão (≥ 9,3).** Pela autoavaliação em `docs/revisao.md`, passam o corte Quita (9,5),
   Brio (9,4) e Zelo (9,3, com ressalva de inspeção visual humana pendente). Ficam abaixo Dia 20 (9,0), P.O.S.
   (9,0) e Comandê (9,2). O padrão só libera deploy depois da nota 9,3, então subir o P.O.S. hoje é decisão
   sua, não consequência do padrão.
9. **Assinatura divergente.** `dia20/README.pt-BR.md` termina com "Feito por Edson Cazarin".

## 3. Notas por projeto

### 3.1 Zelo (`zelo`)

- **Descrição (README):** controle de aluguéis para locadores pessoa física. Marque o recebido e emita recibos em PDF.
- **Stack:** PHP 8.3+ (testado com 8.4), Laravel 13 (`^13.17`), Blade + Alpine.js + Tailwind CSS 4 (Vite 8),
  SQLite, `barryvdh/laravel-dompdf`. Testes: PHPUnit, Pint, Larastan nível 5, Playwright + axe.
- **Tipo:** web.
- **Código mais novo:** `main` local = `origin/work` em `4e795c3` (2026-12-05). No GitHub a branch padrão é
  `work`, neste mesmo commit; não existe branch `main` no remoto.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/zelo
- **Para rodar a demo (só o que está nos arquivos):**
  - Banco: SQLite (`database/database.sqlite`).
  - Dockerfile: `php:8.3-cli`; roda `composer install` (com dependências de dev), `key:generate` e
    `migrate --force`; sobe com `php artisan serve --host=0.0.0.0 --port=8000`. Não constrói os assets de front
    (não há estágio Node), não roda o seed e não há `.dockerignore`.
  - Seed: `php artisan db:seed` (`DemoSeeder`, conta de demonstração); credencial no README.
  - Compose e `deploy/`: não existem.
  - Health: não há rota `/health`.
  - Workers: nenhum obrigatório; o README diz que o fluxo principal não depende de serviços externos. A consulta
    de CNPJ (BrasilAPI) é opcional.
  - Variáveis (`.env.example`): `APP_KEY`, `APP_URL`, `DB_CONNECTION`, `SESSION_DRIVER`, `CACHE_STORE`,
    `QUEUE_CONNECTION`, `MAIL_*`, `ZELO_RATE_LIMIT`.
  - Landing: rota `/` (view `welcome`), com planos em `site/config/plans.json` ("Sob consulta").
- **RAM:** estimativa 60–100 MB. Mesma stack do P.O.S., que mediu 55,5 MiB de pico. Cabe em 200 MB.
- **Subdomínio:** `zelo.edsondev.com.br`.
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200), `docs/screenshots/hero-wide.png` (200),
  `public/og.png` (200) e 34 capturas em `docs/screenshots/` e `public/screenshots/`, na branch `work`.
- **Status de demo: precisa de ajuste.** Dockerfile sem build de assets e sem seed, sem compose, sem `/health`.
- **Observações:** nota 9,3 na autoavaliação (`docs/revisao.md`), com penalidade possível de 0 a 0,5 pela
  inspeção visual humana das capturas ainda pendente.

### 3.2 Dia 20 (`dia20`)

- **Descrição (README):** calendário de prazos do MEI. O DAS vence todo dia 20. A DASN-SIMEI vai até 31 de maio.
- **Stack:** PHP 8.3+ (README: testado com 8.5), Laravel 13, Blade + Alpine.js + Tailwind CSS 4 (Vite 8),
  SQLite. Testes: PHPUnit, Pint, Larastan nível 5, Playwright + axe.
- **Tipo:** web.
- **Código mais novo:** `main` local = `origin/work` em `2ff559d` (2026-12-05). Branch padrão no GitHub: `work`.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/dia20
- **Para rodar a demo:**
  - Banco: SQLite.
  - Dockerfile: imagem `dunglas/frankenphp:1-php8.5-bookworm` (FrankenPHP + Caddy, porta 80). Cria o arquivo
    SQLite, copia o `.env.example` e gera a chave. Não roda migrate, não constrói os assets de front (sem estágio
    Node), não semeia e não há `.dockerignore`.
  - Seed: `composer setup` ou `php artisan db:seed` (`DemoSeeder`); credencial no README.
  - Compose e `deploy/`: não existem.
  - Health: não há rota `/health`.
  - Rotina: comando `dia20:lembretes` envia os lembretes por e-mail; depende de mailer no `.env` (em dev vai para
    o log). O README lista "envio real de e-mail não testado de ponta a ponta" como limitação.
  - Variáveis: as padrão do Laravel mais `DIA20_CNPJ_API_URL`.
- **RAM:** estimativa 80–140 MB. É o único Laravel servido por FrankenPHP (binário em Go com PHP embutido), que
  tende a pesar mais que o `php -S` dos outros. Provavelmente cabe em 200 MB; medir.
- **Subdomínio:** `dia20.edsondev.com.br`.
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200), `public/og.png` (200),
  `docs/screenshots/landing-light.png` (200) e 33 capturas em `docs/screenshots/`, na branch `work`.
- **Status de demo: precisa de ajuste.** O Dockerfile não migra, não constrói assets e não semeia; sem compose e
  sem `/health`.
- **Observações:** nota 9,0 na autoavaliação. O README em português assina "Edson Cazarin".

### 3.3 Quita (`cobranca-pix`)

- **Descrição (README):** cobrança Pix com QR e conferência para MEI e autônomo.
- **Stack:** PHP 8.3+ (testado com 8.5), Laravel 13, Blade + Alpine.js + Tailwind CSS 4 (Vite 8), SQLite,
  `barryvdh/laravel-dompdf`, `chillerlan/php-qrcode`. Testes: PHPUnit, Pint, Larastan nível 5, Playwright + axe.
- **Tipo:** web.
- **Código mais novo:** `quita-v1` = `origin/quita-v1` em `a915895` (2026-12-05). `origin/main` (`b8cea42`,
  2026-12-04) está contido em `quita-v1` e é a branch padrão no GitHub; o `main` local (`bf6cba7`) está atrás de
  `origin/main`.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/cobranca-pix (o README do perfil linka
  https://github.com/edsoncantuaria/cobranca-pix/tree/quita-v1)
- **Para rodar a demo:**
  - Banco: SQLite (`/data/database.sqlite` no container, volume `/data`).
  - Dockerfile: multi-stage (assets em `node:24-alpine`, vendor no `composer:2`, runtime `php:8.4-cli-alpine`);
    roda com `php -S 0.0.0.0:8000`. Há `.dockerignore`.
  - Entrypoint (`docker/entrypoint.sh`): roda `migrate --force` e, com `QUITA_SEED_DEMO=true`,
    `db:seed --class=DatabaseSeeder` (conta de demonstração, cobranças e eventos de conferência).
  - Compose e `deploy/`: não existem. O README diz "Sem deploy automático neste repositório".
  - Health: não há rota `/health`.
  - Workers: o entrypoint só sobe o servidor web; no local, `composer run dev` também sobe fila e Vite.
  - Variáveis (`.env.example`): as padrão do Laravel mais `QUITA_DEMO`, `QUITA_DEMO_TOKEN`,
    `QUITA_PUBLIC_NAME`; `TRUSTED_PROXIES` quando atrás de proxy.
  - CI: `.github/workflows/ci.yml` nas branches `main` e `quita-v1`.
- **RAM:** estimativa 60–100 MB. A receita da imagem é a mesma do P.O.S., que mediu 55,5 MiB de pico. Cabe em
  200 MB.
- **Subdomínio:** `quita.edsondev.com.br` (slug do produto; o repositório chama-se `cobranca-pix`).
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200 em `quita-v1`), `public/brand/og.png` (200),
  `docs/screenshots/landing.png` (200) e 20 capturas em `docs/screenshots/`. Na branch `main` do GitHub o GIF
  dá 404.
- **Status de demo: precisa de ajuste (pequeno).** Faltam o `deploy/` (compose com limites, ingress e README) e
  a rota `/health`.
- **Observações:** nota 9,5 na autoavaliação. README e selo de CI apontam para o nome "Quita", que não é o nome
  do repositório (ver achado 1).

### 3.4 Point Of Sale (P.O.S.) (`caixa-pdv`)

- **Descrição (README):** caixa, venda rápida, estoque simples e recibo interno — PDV self-hosted em Laravel para
  loja pequena.
- **Stack:** PHP 8.3+ (CI com 8.4), Laravel 13, Blade + Alpine.js + Tailwind CSS 4 (Vite 8), SQLite em WAL
  (compatível com MySQL/PostgreSQL pelo `.env`), `dompdf/dompdf`, `chillerlan/php-qrcode`. Testes: PHPUnit, Pint,
  Larastan nível 5, Vitest, Playwright + axe.
- **Tipo:** web (PWA com fila offline).
- **Código mais novo:** `main` local = `origin/work` em `9abb595` (2026-12-05). As outras branches
  (`origin/main` `ef600cc`, `origin/pos-landing-v2`, `origin/feat/nfe-cnpj`) estão contidas nela. A branch padrão
  no GitHub é `main`, uma versão atrás.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/caixa-pdv (o README do perfil linka
  https://github.com/edsoncantuaria/caixa-pdv/tree/work)
- **Para rodar a demo:**
  - Banco: SQLite (`/data/database.sqlite`, volume `pos_data`).
  - Dockerfile: multi-stage (assets, vendor, runtime `php:8.4-cli-alpine`); roda com `php -S 0.0.0.0:8000`.
  - Entrypoint: roda `migrate --force` e, com `POS_SEED_DEMO=true`, `db:seed --class=DemoStoreSeeder` (loja
    fictícia; credencial no README).
  - Compose e `deploy/`: existem e completos. `deploy/docker-compose.yml` com `mem_limit: 192m`,
    `memswap_limit: 192m`, `cpus: "0.25"`, `pids_limit: 100`, `read_only` + tmpfs, `cap_drop: [ALL]`,
    `no-new-privileges`, healthcheck, log rotacionado e rede externa `vitrines-edge` sem porta publicada.
    `deploy/cloudflared.ingress.example.yml` (`pos.edsondev.com.br` → `http://pos-app:8000`) e
    `deploy/README.md` com 5 passos.
  - Health: `GET /health` (`HealthController`), usado no healthcheck do compose.
  - Workers: o entrypoint só sobe o servidor; `QUEUE_CONNECTION=database` na imagem.
  - Variáveis: `deploy/.env` a partir de `.env.example`, com `APP_KEY`, `APP_URL` e `APP_ENV=production`.
  - Landing: rotas `/` (pt-BR) e `/en`; planos em `site/config.json` ("Sob consulta").
- **RAM:** medido. `docs/relatorio.md` registra pico de 55,5 MiB sob o teto de 192 MiB. Cabe em 200 MB.
- **Subdomínio:** `pos.edsondev.com.br` (já escrito em `deploy/`).
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200 em `work`; 404 em `main`),
  `public/brand/og.png` (200), `docs/screenshots/landing-desktop.png` (200) e 14 capturas em
  `docs/screenshots/`.
- **Status de demo: pronto para subir.** Só falta executar o roteiro de `deploy/README.md`.
- **Observações:** nota 9,0 na autoavaliação, abaixo do corte 9,3 do padrão.

### 3.5 Brio (`proposta-pdf`)

- **Descrição (README):** propostas comerciais: escreve, envia por link ou PDF A4, acompanha, fecha.
- **Stack:** TypeScript, Node 22.13 ou mais novo, Next.js 16 (App Router), React 19, SQLite via `node:sqlite`,
  `@react-pdf/renderer`, `pdfjs-dist`, `nodemailer`, `zod`, `qrcode`. Testes: Vitest, Playwright + axe, ESLint.
- **Tipo:** web.
- **Código mais novo:** `main` = `work` = `origin/work` em `57b5a6c` (2026-12-05). A branch padrão no GitHub é
  `main` (`f68ce72`, 2026-12-04), uma versão atrás. `origin/brio-landing-v2` (`1b6cf7a`) tem 1 commit fora de
  `work`.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/proposta-pdf (o README do perfil linka
  https://github.com/edsoncantuaria/proposta-pdf/tree/work)
- **Para rodar a demo:**
  - Banco: SQLite em `/data/brio.db` (volume `brio-data`).
  - Dockerfile: multi-stage com build standalone do Next; sobe com
    `node --max-old-space-size=128 server.js` e `HEALTHCHECK` em `/health`.
  - Seed: `npm run seed` (conta de demonstração; senha em `scripts/seed.mjs`). Não roda dentro do container.
  - Compose e `deploy/`: existem e completos. `deploy/docker-compose.yml` com `mem_limit: 192m`,
    `memswap_limit: 192m`, `cpus: "0.25"`, `pids_limit: 100`, `read_only` + tmpfs, `cap_drop: [ALL]`,
    `no-new-privileges`, healthcheck e rede externa `vitrines-edge`.
    `deploy/cloudflared.ingress.example.yml` (`brio.edsondev.com.br` → `http://brio:3000`) e `deploy/README.md`.
  - Health: `GET /health` e `/api/health`.
  - Workers: nenhum; o README diz que o job de vencimento fica em memória.
  - Variáveis: `BRIO_SECRET` (obrigatória em produção, mínimo 16 caracteres), `BRIO_BASE_URL`, `BRIO_DB`,
    `BRIO_OUTBOX`, `BRIO_SMTP_URL` ou `BRIO_MAIL_LOG=1` (demo sem SMTP). Opcionais: `BRIO_AI_KEY` (rascunho
    por IA, desligado por padrão) e `BRIO_ASAAS_*` (boleto automático).
- **RAM:** medido. `docs/relatorio.md` registra 145,1 MiB e pico de 151,6 MiB sob o teto de 192 MiB. Cabe em
  200 MB, mas só com o teto de 192m: passa do limite padrão de 128m.
- **Subdomínio:** `brio.edsondev.com.br` (já escrito em `deploy/`).
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200 em `work`; 404 em `main`),
  `docs/screenshots/hero.jpg` (200), `public/og.png` (200) e 16 capturas em `docs/screenshots/`.
- **Status de demo: pronto para subir.** Falta só preencher `deploy/.env` e semear a conta de demonstração.
- **Observações:** nota 9,4 na autoavaliação. O driver do Asaas foi testado com provedor falso;
  `docs/relatorio.md` registra que não foi chamado contra o sandbox real.

### 3.6 Comandê (`comande`)

- **Descrição (README):** cardápio digital por QR e pedidos ao vivo para lanchonete, padaria, food truck e
  restaurante pequeno.
- **Stack:** TypeScript, Node 22+ (testado com Node 24), Fastify 5 + WebSocket, SQLite via `node:sqlite`,
  React 19, Vite 6, Tailwind CSS 4, React Router 7, `zod`, `sharp`, `nodemailer`, `qrcode`. Testes: Vitest,
  Playwright + axe.
- **Tipo:** web.
- **Código mais novo:** `main` local = `origin/work` em `443df06` (2026-12-05). Branch padrão no GitHub: `work`.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/comande
- **Para rodar a demo:**
  - Banco: SQLite (`data/comande.sqlite` por padrão).
  - Dockerfile: simples, `node:22-slim`; copia `dist/` e `migrations/` prontos, então exige `npm run build` antes
    de construir a imagem. Sem `.dockerignore`.
  - Seed: `COMANDE_SEED=1` carrega a casa de demonstração no boot (conta em `src/server/db/seed.ts`; credencial
    no README).
  - Compose e `deploy/`: não existem.
  - Health: `GET /api/health` (`{"ok":true}`), não em `/health`.
  - Workers: um único processo (API, WebSocket e front no mesmo Node).
  - Variáveis (`src/server/config.ts`): `PORT` (3000), `HOST` (padrão `127.0.0.1`), `COMANDE_DB_PATH`,
    `COMANDE_BASE_URL`, `COMANDE_SESSION_SECRET` (obrigatória em produção), `COMANDE_MAIL_MODE=log`,
    `COMANDE_UPLOAD_DIR` (fotos; precisa de pasta gravável).
  - Landing: dentro do app.
- **RAM:** estimativa 60–110 MB (Node + Fastify + `sharp`, sem medição). Provavelmente cabe em 200 MB; medir.
- **Subdomínio:** `comande.edsondev.com.br`.
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200), `src/web/public/og.png` (200),
  `docs/screenshots/landing-1440.png` (200) e 19 capturas em `docs/screenshots/`, na branch `work`.
- **Status de demo: precisa de ajuste.** Faltam compose com limites, pasta de upload persistente, rota em
  `/health` e `HOST=0.0.0.0` para o container ser alcançado na rede `vitrines-edge`.
- **Observações:** nota 9,2 na autoavaliação, com revisão visual humana pendente.

### 3.7 Bancada (`bancada`)

- **Descrição (README):** ordens de serviço para assistência técnica: da entrada do aparelho à entrega com termo
  e garantia.
- **Stack:** PHP 8.3+ (o README informa "PHP 8.5 e Laravel 13"), Laravel 13, SQLite, Blade + Alpine.js +
  Tailwind CSS 4 (Vite), DomPDF, QR em SVG (`bacon/bacon-qr-code`). Testes: PHPUnit, Larastan nível 5, Pint,
  Playwright + axe.
- **Tipo:** web (PWA).
- **Código mais novo:** `main` local = `origin/work` em `db18917` (2026-12-05). Branch padrão no GitHub: `work`.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/bancada
- **Para rodar a demo:**
  - Banco: SQLite.
  - Dockerfile: `php:8.3-cli`; roda `composer install`, `key:generate` e `migrate --force`; sobe com
    `php artisan serve --host=0.0.0.0 --port=8000`. Não constrói os assets de front, não semeia e não há
    `.dockerignore`.
  - Seed: `php artisan db:seed --class=DemoSeeder` (loja e três usuários: dono, atendente e técnico; credenciais
    no README).
  - Compose e `deploy/`: não existem.
  - Health: não há rota `/health`.
  - Workers: nenhum citado.
  - Variáveis: só as padrão do Laravel no `.env.example`.
  - Landing: rota `/` (view `welcome`).
- **RAM:** estimativa 60–100 MB, mesma stack do Zelo. Cabe em 200 MB.
- **Subdomínio:** `bancada.edsondev.com.br`.
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200), `docs/screenshots/hero.png` (200),
  `public/og.png` (200) e 9 capturas em `docs/screenshots/`, na branch `work`.
- **Status de demo: precisa de ajuste.** Dockerfile sem build de assets e sem seed, sem compose, sem `/health`.
- **Observações:** `docs/revisao.md` não traz nota numérica (não informado).

### 3.8 Hookline (`hookline`)

- **Descrição (README):** entrega de webhooks e conectores para desenvolvedores e agências.
- **Stack:** TypeScript (strict), Node 24, Fastify 5, SQLite via `node:sqlite` (WAL), Zod, OpenAPI 3.1,
  React 19 + Vite + Tailwind CSS 4; SDKs em TypeScript e Python (`packages/sdk-ts`, `packages/sdk-py`).
  Testes: Vitest, pytest, Playwright + axe.
- **Tipo:** web (painel + API + SDKs).
- **Código mais novo:** `padrao-wip` local = `origin/padrao-wip` = `origin/work` em `2ed7080` (2026-12-05).
  O `main` local (`a1e5f7b`) está contido em `origin/work` e não existe `main` no GitHub. Branch padrão: `work`.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/hookline
- **Para rodar a demo:**
  - Banco: SQLite (`data/hookline.sqlite` por padrão).
  - Dockerfile: multi-stage `node:24-slim`. Sem `.dockerignore`.
  - Seed: `HOOKLINE_SEED=1` cria a organização de demonstração no boot (conta em `src/server/db/seed.ts`).
  - Compose e `deploy/`: não existem. Não há `.env.example`.
  - Health: `GET /api/health`, não em `/health`.
  - Workers: os workers de entrega rodam no mesmo processo.
  - Variáveis (`src/server/config.ts`): `PORT`, `HOST` (padrão `127.0.0.1`), `HOOKLINE_DB_PATH`,
    `HOOKLINE_BASE_URL`, `HOOKLINE_SESSION_SECRET`, `HOOKLINE_MAIL_MODE=log`, `HOOKLINE_SEED`,
    `HOOKLINE_ALLOW_PRIVATE_NETWORKS`, `HOOKLINE_WORKER_POLL_MS`, `HOOKLINE_WORKER_BATCH`.
  - Landing: dentro do app (página de oferta).
- **RAM:** estimativa 70–120 MB (Node + Fastify + workers de entrega, sem medição). Provavelmente cabe em
  200 MB; medir.
- **Subdomínio:** `hookline.edsondev.com.br`.
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200), `docs/screenshots/hero.png` (200),
  `src/web/public/og.png` (200) e 72 capturas em `docs/screenshots/`, na branch `work`.
- **Status de demo: precisa de ajuste.** Faltam compose com limites, rota em `/health` e `HOST=0.0.0.0`.
- **Observações:** o README se declara "demo-grade": os conectores rodam contra fixtures e servidores locais de
  teste. Nota 8,6 na autoavaliação.

### 3.9 Travessia (`travessia`)

- **Descrição (README):** migração de bancos Access (.accdb/.mdb) para um sistema web, com carga validada,
  rejeições explicadas e trilha de auditoria.
- **Stack:** TypeScript, Node 24, NestJS 11, Express 5, Prisma 6 com SQLite, Handlebars, `mdb-reader`,
  `commander` (CLI), YAML. Testes: Vitest, Playwright + axe. Há uma ferramenta auxiliar em Java com a biblioteca
  Jackcess (`tools/GerarFixture.java`) que gera o Access de exemplo.
- **Tipo:** web (painel e landing) + CLI.
- **Código mais novo:** `main` local = `origin/work` em `24eca13` (2026-12-05). Branch padrão no GitHub: `work`.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/travessia
- **Para rodar a demo:**
  - Banco: SQLite (`data/travessia.sqlite`).
  - Dockerfile: não existe. O `docker-compose.yml` só tem Postgres 16 e está marcado "Roteiro de infraestrutura
    (NÃO EXECUTADO neste repositório)".
  - Carga de dados: por CLI — `npx prisma generate`, `npx prisma db push`, `src/cli.ts extract` do
    `fixtures/mercearia-horizonte.accdb`, `load` e `verify`.
  - Seed: não há seeder; a demonstração é a carga do Access de exemplo (1.291 linhas lidas, 1.290 gravadas,
    1 rejeitada, segundo o README).
  - Health: não há rota `/health`.
  - Login: usuários fixos de demonstração em `src/auth/auth.service.ts` (dois perfis: admin e leitura).
  - Variáveis (`.env.example`): `DATABASE_URL`, `SESSION_SECRET`.
  - Porta: 3070.
- **RAM:** estimativa 110–170 MB (NestJS + Prisma, o Node mais pesado do grupo; sem medição). Fica no limite dos
  200 MB; medir antes de decidir.
- **Subdomínio:** `travessia.edsondev.com.br`.
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200), `docs/screenshots/hero.png` (200),
  `public/img/og.png` (200) e 19 capturas em `docs/screenshots/`, na branch `work`.
- **Status de demo: precisa de ajuste.** Sem Dockerfile, sem `/health`, sem compose.
- **Observações:** PostgreSQL aparece só como roteiro; o destino testado é SQLite. Nota 8,9 na autoavaliação.

### 3.10 Ticktape (`ticktape`)

- **Descrição (README):** apontador de horas desktop, local-first, para freelancers e equipes pequenas.
- **Stack:** Rust (edition 2024, Rust 1.88+), iced 0.14 (tiny-skia), `rusqlite` (SQLite), `clap`, `chrono`.
  Workspace com três crates: `ticktape-core`, `ticktape` (GUI) e `ticktape-cli` (`ttape`).
- **Tipo:** desktop (+ CLI). Não tem demo web.
- **Código mais novo:** `main` local = `origin/work` em `144b471` (2026-12-05). Branch padrão no GitHub: `work`.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/ticktape
- **Para rodar a demo:** não se aplica. Existe landing estática em `site/` (`index.html`, `site.css`, `site.js`,
  `hero.png`, `og.png` e duas capturas), que pode ir para a Cloudflare sem consumir RAM da VPS.
- **RAM:** não se aplica.
- **Subdomínio:** `ticktape.edsondev.com.br` (só para a landing).
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200), `site/hero.png` (200), `site/og.png` (200) e
  68 capturas em `docs/screenshots/`, na branch `work`.
- **Status de demo: só vitrine.** Produto de desktop.
- **Observações:** nota 8,4 na autoavaliação; o bloco final de `docs/revisao.md` lista o que segue sem teste
  (desktop real/HiDPI, ociosidade no Windows, integração X11/GNOME e empacotamento).

### 3.11 Fairshare (`fairshare`)

- **Descrição (README):** divida a viagem. Acerte com o mínimo de transferências.
- **Stack:** TypeScript, Expo 58 / React Native 0.88 / React 19 (Expo Router), `expo-sqlite`, `i18next`, `zod`.
  Testes: Jest, Playwright (smoke tests na web).
- **Tipo:** app mobile (Android e iOS via Expo/React Native) com build web estático.
- **Código mais novo:** `main` local = `origin/work` em `4147132` (2026-12-05). Branch padrão no GitHub: `work`.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/fairshare
- **Para rodar a demo:** não há Dockerfile. Na web o app roda como estático (`web.output: single` no
  `app.json`, `npm run build:web`), mas guarda os dados só em memória (`src/storage/index.web.ts` usa
  `MemoryRepository`): recarregar a página perde o que foi lançado. Há landing estática em `site/`.
  `eas.json` tem perfis `preview` e `production`; nenhum APK versionado.
- **RAM:** não se aplica (build web estático = 0 MB na VPS se for para hospedagem estática).
- **Subdomínio:** `fairshare.edsondev.com.br` (landing; um web demo estático é possível, sem persistência).
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200), `site/hero.png` (200), `site/og.png` (200) e
  38 capturas em `docs/screenshots/`, na branch `work`.
- **Status de demo: só vitrine.** Produto de celular.
- **Observações:** nota 8,4 na autoavaliação.

### 3.12 Portaria (`portaria`)

- **Descrição (README):** aplicativo Android nativo (Kotlin + Jetpack Compose) para controle de entrada em
  eventos; lê o QR do ingresso e decide na hora, mesmo sem internet.
- **Stack:** Kotlin 2.2.21, Jetpack Compose, Android Gradle Plugin 8.13.2, compileSdk 36, minSdk 26, Java 17;
  módulos `:domain` e `:app`; Room, DataStore, CameraX e ML Kit (conforme o README); capturas com Paparazzi
  (`ScreenshotTest`). Ferramentas de demonstração em Node (`tools/`).
- **Tipo:** android. Não tem demo web.
- **Código mais novo:** `main` local = `origin/work` em `b7cbf41` (2026-12-05). Branch padrão no GitHub: `work`.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/portaria
- **Para rodar a demo:** não se aplica. O `tools/` tem gerador de ingressos e um servidor de sincronização de
  demonstração em memória (`npm run serve`, porta 8787, com `/health`), que não é o produto. Landing estática em
  `site/` com as três telas de resultado.
- **RAM:** não se aplica.
- **Subdomínio:** `portaria.edsondev.com.br` (só para a landing).
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200), `site/og.png` (200), `site/result_valid.png`
  (200) e 74 capturas em `docs/screenshots/`, na branch `work`.
- **Status de demo: só vitrine.** Produto de celular.
- **Observações:** o README declara não ter sido testado em câmera real, aparelho físico ou emulador. Nota 8,3 na
  autoavaliação. Há uma contradição interna: o README diz que as capturas com Paparazzi não foram geradas, mas
  `docs/revisao.md` registra 72 PNGs gerados por `ScreenshotTest` com Paparazzi 2.0.0-alpha02.

### 3.13 Probe (`probe`)

- **Descrição (README):** cliente HTTP nativo para quem envia um pedido por vez e quer deixá-lo certo.
- **Stack:** Rust (edition 2024), iced 0.14, `ureq` 3 (rustls), `keyring` (cofre do sistema), `serde`,
  `serde_yaml_ng`, `hmac`/`sha2`/`base64`. Workspace `probe-core` + `probe`.
- **Tipo:** desktop. Não tem demo web.
- **Código mais novo:** `work` = `origin/work` em `062e378` (2026-12-05). O `main` local (`0cfff10`) está contido
  em `work`. Branch padrão no GitHub: `work`.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/probe
- **Para rodar a demo:** não se aplica. Landing estática em `site/`.
- **RAM:** não se aplica.
- **Subdomínio:** `probe.edsondev.com.br` (só para a landing).
- **Landing, GIF e prints:** `docs/assets/preview.gif` (raw 200), `site/og.png` (200), `site/blueprint.png` (200)
  e 7 capturas em `docs/screenshots/`, na branch `work`.
- **Status de demo: só vitrine.** Produto de desktop.
- **Observações:** o README registra que foi testado só no Linux e que ainda não há binários empacotados. Não
  existe `docs/revisao.md` (nota: não informado).

### 3.14 waitup (`waitup`) — privado

- **Descrição (README):** espera uma porta TCP ou uma URL HTTP ficar pronta e sai. Um binário pequeno para Docker
  Compose, CI e scripts de deploy.
- **Stack:** Rust (edition 2024), `clap` 4, `ureq` 2.
- **Tipo:** CLI.
- **Código mais novo:** `work` = `origin/work` em `2710415` (2026-12-05). Branch padrão no GitHub: `work`.
- **Visibilidade:** privada. https://github.com/edsoncantuaria/waitup devolve 404 sem login.
- **Para rodar a demo:** não se aplica. Instalação por `cargo install --path .`; o workflow de release gera
  binários para Linux, macOS e Windows quando uma tag `v*` é enviada.
- **RAM:** não se aplica.
- **Subdomínio:** `waitup.edsondev.com.br` (só se quiser landing).
- **Landing, GIF e prints:** página mínima em `docs/site/` (`index.html` + `site.js`), sem imagens, GIF ou
  capturas. Link raw não verificável publicamente (repositório privado).
- **Status de demo: só vitrine.** Ferramenta de linha de comando, sem material visual.
- **Observações:** `gh repo view` não retorna descrição para este repositório (não informado).

### 3.15 Rola20 (`vtt-edson`)

- **Descrição (README):** mesa virtual para RPG (D&D 5e 2014 primeiro, sistemas modulares): mapa com visão
  dinâmica, fichas vivas ligadas ao token, dados autoritativos, combate, compêndio nativo e preparação de
  campanha.
- **Stack:** TypeScript em monorepo pnpm. `apps/server`: Fastify 5 + WebSocket + PostgreSQL (autoritativo).
  `apps/web`: React + Vite + PixiJS. `apps/mobile`: app em Flutter (Dart `^3.13.4`). Postgres 16 pelo
  `docker-compose.yml`. Testes: `pnpm test` e `pnpm typecheck`.
- **Tipo:** web + mobile.
- **Código mais novo:** `main` local em `b72ea22` (2026-12-03), 311 commits à frente de `origin/main`
  (`64c0c1c`, 2026-09-26), sem push; 4 arquivos modificados esperando commit. A branch `wt/races` (`f49367b`,
  2026-12-04) tem 1 commit de teste fora do `main`. No GitHub a branch padrão é `main`, na versão de setembro.
- **Visibilidade:** pública — https://github.com/edsoncantuaria/vtt-edson (não linkado no README do perfil
  enquanto o código novo não subir)
- **Para rodar a demo:**
  - Banco: PostgreSQL 16 (`pnpm db:up`, porta 5435, com serviço de backup `pg_dump` a cada 6 h).
  - Conteúdo: `pnpm content:fetch` clona o 5etools uma vez e `pnpm content:build` gera o compêndio.
  - Seed: `pnpm seed` (contas e campanha de exemplo).
  - Serviços: `pnpm dev:server` (porta 3001) e `pnpm dev:web` (porta 5173).
  - Dockerfile do app e `deploy/`: não existem.
  - Health: não há rota de saúde no servidor.
  - Variáveis usadas pelo servidor: `DATABASE_URL`, `PORT`, `ALLOWED_ORIGINS`, `LOG_LEVEL`, `VTT_CONTENT_DIR`,
    `VTT_CONTENT_LOCALES`.
  - CI: nenhum workflow em `.github/`.
- **RAM:** estimativa 150–280 MB (servidor Node com o compêndio carregado mais o Postgres). Não cabe em 200 MB, e
  Postgres está fora do deploy de demo do padrão.
- **Subdomínio:** `vtt-edson.edsondev.com.br` (ou `rola20.edsondev.com.br` pelo nome do produto).
- **Landing, GIF e prints:** sem landing e sem GIF. Há capturas versionadas em `docs/playtest/ui/`, mas só no
  `main` local (raw dá 404 no GitHub).
- **Status de demo: só vitrine.** Precisa de Postgres, de conteúdo baixado e de mais RAM do que o padrão permite.
- **Observações:** o README anterior do perfil descrevia este projeto como Laravel/PHP + React/PixiJS; o README
  atual do repositório registra que a versão anterior está em `legacy/`, somente como referência.

### 3.16 edsondev.com.br (`edsondev-site`) — privado

- **Descrição (README):** site oficial e portfólio interativo, hospedado na borda via Cloudflare Workers +
  Static Assets, em `edsondev.com.br` e `www.edsondev.com.br`.
- **Stack:** TypeScript, Cloudflare Workers + Static Assets (Wrangler 4), HTML, CSS e JS em `public/`; o Worker
  expõe `/api/github`.
- **Tipo:** web (Worker).
- **Código mais novo:** `main` = `origin/main` em `f2ebbe0` (2026-12-02). As outras branches remotas
  (`cv-generalista`, `site-generalista`, `melhorias-freela`) estão contidas em `main`.
- **Visibilidade:** privada. https://github.com/edsoncantuaria/edsondev-site devolve 404 sem login.
- **Para rodar:** `npm run dev` (porta 8787) e `npm run deploy`. O `wrangler.jsonc` já tem as rotas
  `edsondev.com.br` e `www.edsondev.com.br` como domínio customizado.
- **RAM:** 0 MB na VPS (Worker).
- **Subdomínio:** é o próprio apex `edsondev.com.br`.
- **No ar:** `https://edsondev.com.br`, `https://www.edsondev.com.br`, `/pt`, `/en` e `/cv.pdf` respondem 200.
- **Status:** já no ar. É a vitrine que vai listar os projetos; não é uma demo.
- **Observações:** o README do site menciona um bloco de depoimentos oculto, ainda com texto de exemplo, por
  publicar.

## 4. Quadro final: cabe em 200 MB × só vitrine

### Cabe em 200 MB (nove sistemas web)

| Demo | RAM | O que já tem | O que falta para subir | Teto sugerido |
|---|---|---|---|---|
| P.O.S. (`pos`) | medido: pico 55,5 MiB | Dockerfile multi-stage, entrypoint com migrate e seed, `deploy/` completo, `/health` | Só executar `deploy/README.md` | 192m (atual); cabe em 128m |
| Brio (`brio`) | medido: 145,1 MiB (pico 151,6 MiB) | Dockerfile standalone, `deploy/` completo, `/health` | Preencher `deploy/.env` (`BRIO_SECRET`, `BRIO_BASE_URL`, `BRIO_MAIL_LOG=1`) e rodar o seed na conta de demonstração | 192m (obrigatório) |
| Quita (`quita`) | estimativa 60–100 MB | Dockerfile multi-stage, entrypoint com migrate e seed por variável | Criar `deploy/` no molde do P.O.S., rota `/health`, decidir a branch padrão no GitHub | 128m |
| Zelo (`zelo`) | estimativa 60–100 MB | Dockerfile que migra | Estágio de assets, `composer install --no-dev`, seed, `.dockerignore`, compose com limites, `/health` | 128m |
| Dia 20 (`dia20`) | estimativa 80–140 MB | Dockerfile com FrankenPHP | Migrate, build de assets, seed, `.dockerignore`, compose com limites, `/health`; medir a RAM | 128m ou 192m, após medir |
| Comandê (`comande`) | estimativa 60–110 MB | Dockerfile, seed por variável, `/api/health` | Estágio de build na imagem, `HOST=0.0.0.0`, `COMANDE_SESSION_SECRET`, volume para uploads, compose com limites, `/health` | 128m |
| Bancada (`bancada`) | estimativa 60–100 MB | Dockerfile que migra | Estágio de assets, `--no-dev`, seed, `.dockerignore`, compose com limites, `/health` | 128m |
| Hookline (`hookline`) | estimativa 70–120 MB | Dockerfile multi-stage, seed por variável, `/api/health` | `HOOKLINE_SESSION_SECRET`, `HOST=0.0.0.0`, compose com limites, `/health` | 128m |
| Travessia (`travessia`) | estimativa 110–170 MB | Compose só com Postgres (não executado) | Dockerfile, rota `/health`, carga da fixture no boot, compose com limites; medir antes | 192m, se couber |

### Só vitrine

| Projeto | Motivo | O que usar no card do site |
|---|---|---|
| Ticktape | Produto de desktop (Rust + iced) | `docs/assets/preview.gif`, 68 capturas, landing `site/` |
| Fairshare | Produto de celular (Expo); a web é estática e sem persistência | `docs/assets/preview.gif`, 38 capturas, landing `site/` |
| Portaria | Produto Android nativo | `docs/assets/preview.gif`, 74 capturas, landing `site/` com as telas de resultado |
| Probe | Produto de desktop (Rust + iced) | `docs/assets/preview.gif`, 7 capturas, landing `site/` |
| waitup | CLI, repositório privado, sem imagens | Instruções de uso do README (em breve) |
| Rola20 (`vtt-edson`) | Precisa de Postgres e de mais de 200 MB; código novo ainda fora do GitHub | Capturas de `docs/playtest/ui/` depois do push (em construção) |

### Orçamento de memória da VPS

- Pelo padrão, a VPS `edsondev` tinha cerca de 600 MB disponíveis em 2026-12-02 e a soma das demos novas não pode
  passar de 450m.
- Somando os tetos sugeridos, as nove demos dão 1.344 MB (ou 1.408 MB se o Dia 20 precisar de 192m). Não cabem
  todas ao mesmo tempo.
- Usando só o que está pronto hoje: P.O.S. (192m) + Brio (192m) = 384m, dentro dos 450m. Não sobra teto para um
  terceiro a 128m.
- Alternativa, se quiser três demos na primeira leva: baixar o P.O.S. para 128m (o pico medido é 55,5 MiB) e subir
  o Quita em 128m — 448m no total. É sugestão; a mudança de teto é decisão sua.
- As landings estáticas de Ticktape, Fairshare, Portaria e Probe podem ir para a Cloudflare e não entram nessa
  conta.

## 5. Links conferidos em 2026-12-05

Todos responderam 200 ao `curl -sI`, exceto onde indicado.

A última coluna diz se o `README.md` da branch exibe o GIF (conferido com `git show origin/<branch>:README.md`):
o arquivo existir no repositório não quer dizer que o README o mostre. Só ela autoriza prometer GIF ou captura no
README do perfil.

| Projeto | Branch no GitHub | GIF `docs/assets/preview.gif` | Hero ou captura | OG | GIF no `README.md` |
|---|---|---|---|---|---|
| Zelo | `work` | 200 | `docs/screenshots/hero-wide.png` 200 | `public/og.png` 200 | sim |
| Dia 20 | `work` | 200 | `docs/screenshots/landing-light.png` 200 | `public/og.png` 200 | sim |
| Quita | `quita-v1` | 200 (404 em `main`) | `docs/screenshots/landing.png` 200 | `public/brand/og.png` 200 | não; só no `README.pt-BR.md` |
| P.O.S. | `work` | 200 (404 em `main`) | `docs/screenshots/landing-desktop.png` 200 | `public/brand/og.png` 200 | sim |
| Brio | `work` | 200 (404 em `main`) | `docs/screenshots/hero.jpg` 200 | `public/og.png` 200 | sim |
| Comandê | `work` | 200 | `docs/screenshots/landing-1440.png` 200 | `src/web/public/og.png` 200 | sim |
| Bancada | `work` | 200 | `docs/screenshots/hero.png` 200 | `public/og.png` 200 | não; só no `README.pt-BR.md` (o `README.md` mostra `hero.png`) |
| Hookline | `work` | 200 | `docs/screenshots/hero.png` 200 | `src/web/public/og.png` 200 | sim |
| Travessia | `work` | 200 | `docs/screenshots/hero.png` 200 | `public/img/og.png` 200 | não; só no `README.pt-BR.md` (o `README.md` mostra `hero.png`) |
| Ticktape | `work` | 200 | `site/hero.png` 200 | `site/og.png` 200 | não (nenhum README exibe imagem) |
| Fairshare | `work` | 200 | `site/hero.png` 200 | `site/og.png` 200 | sim |
| Portaria | `work` | 200 | `site/result_valid.png` 200 | `site/og.png` 200 | sim |
| Probe | `work` | 200 | `site/blueprint.png` 200 | `site/og.png` 200 | sim |
| waitup | `work` | não existe | não existe | não existe | não se aplica |
| Rola20 | `main` | não existe | `docs/playtest/ui/…` 404 (só no `main` local) | não existe | não se aplica |

Página de cada repositório público (`https://github.com/edsoncantuaria/<repo>`): 200 nos 14 públicos; `waitup` e
`edsondev-site` devolvem 404 sem login por serem privados.

No README do perfil, a coluna "Código" aponta para `/tree/<branch>` em Quita, P.O.S. e Brio (200 nos três); nos
outros projetos da vitrine aponta para a raiz, que já abre na branch padrão `work`.
