# Padrão: todo projeto roda em `<slug>.edsondev.com.br` e linka o portfólio

Reaproveita o desenho que já existe em `~/Projetos/EXPOR-APP-VIA-TUNNEL.md` e `IAM-EDSONDEV.md` (Cloudflare Worker + Tunnel). Não inventar outro.

## Regra
1. **Endpoint**: `https://<slug>.edsondev.com.br` (um subdomínio por projeto; path-prefix `/demo/x` quebra assets e rotas de quase todo framework). O site `edsondev.com.br` lista o projeto em um card (`projects.yml` da #26) com link para a demo, o repo e o print.
2. **Link de volta**: o app tem rodapé "feito por edsondev.com.br" (link) e o README tem o link no topo.
3. **Demo pública, sem login** por padrão (são vitrines). Se o app precisar de proteção, usar o gate com IAM do EXPOR-APP-VIA-TUNNEL.
4. `GET /health` em todo serviço (200 + versão) para o card do site e para monitorar.

## Duas rotas de hospedagem (escolher pela stack)
| Stack | Como roda | Domínio |
|---|---|---|
| Cloudflare Worker (+D1/KV) — #2, #11, #20, #34 etc. | `wrangler deploy` com `[[routes]] pattern="<slug>.edsondev.com.br" custom_domain=true` (mesmo padrão do `auth-edsondev`) | automático pela Cloudflare |
| Node/Nest/Laravel/Java/Python/Rust etc. | `deploy/docker-compose.yml` no projeto (app escuta só em `127.0.0.1:<porta>`) + hostname no **Cloudflare Tunnel** (`ingress: hostname: <slug>.edsondev.com.br → http://127.0.0.1:<porta>`; `cloudflared tunnel route dns`) | tunnel |

Nginx não é necessário: o ingress do tunnel já roteia por hostname. Só entra nginx se um mesmo host precisar servir vários containers; aí um `nginx` único com `server_name` por slug, em um compose compartilhado, nunca um por projeto.

## Onde rodam os serviços não-Worker: VPS `edsondev` (InterServer)
Host de demos já existente (acessos em `~/Downloads/vps/`, **não copiar para repos**): `edson@69.164.253.10`, chave `~/.ssh/id_ed25519_edsondev`, Ubuntu, Docker + Compose, ufw só com SSH, nada publicado: o acesso externo é só pelo tunnel remoto `edsondev`. Não é a VPS do AestheticFlow.

**Capacidade medida em 2026-12-02: 1 vCPU, 1,6 GB RAM, ~600 MB disponíveis, swap já em uso (~880 MB), 24 GB de disco livre.** Já rodam n8n, waha, n3on-tunnel e `sbw` (nota, arquivo, cloudflared). Logo:
- Preferir **Worker** (custo zero na VPS). Na VPS só o que for leve: Node/Go/Rust/Python/PHP enxuto com **SQLite**; sem Postgres/MySQL/JVM no deploy da demo (o `docker-compose` de dev pode ter Postgres, o de `deploy/` não).
- Limites obrigatórios em todo container da VPS: `mem_limit` (padrão 128m, máx. 192m, soma de todas as demos novas ≤ 450m), `memswap_limit` igual ao `mem_limit`, `cpus: "0.25"`, `pids_limit: 100`, `read_only: true` + `tmpfs`, `cap_drop: [ALL]`, `security_opt: [no-new-privileges:true]`, `restart: unless-stopped`, logging json-file 10m x3, `healthcheck` em `/health`, nenhuma porta publicada.
- Rede: cada demo entra na rede externa `vitrines-edge` (sem publicar porta); o `cloudflared` existente é conectado a ela. Ingress: `<slug>.edsondev.com.br → http://<container>:<porta>`.
- Layout no host: `/opt/vitrines/<slug>/` (compose + `.env` chmod 600). Nunca mexer em `/opt/sbw`, `/opt/n8n`, `/opt/n3on-quant` além do que o deploy exigir, e sempre com backup do arquivo antes.
- Se a soma não couber, a demo fica só com prints/GIF + instruções (no card do site) em vez de derrubar o que já roda.

## O que cada projeto entrega (sem executar deploy)
`deploy/` com `docker-compose.yml` (ou `wrangler.jsonc` com a rota), `cloudflared.ingress.example.yml`, `README` de 5 linhas e `/health`. O deploy em si é feito pelo orquestrador (autorizado pelo Edson para a VPS `edsondev`), projeto a projeto, depois que o projeto passou nota >= 9,3.

## Integração com a #26
Cada projeto adiciona uma entrada em `projects.yml` (slug, título, descrição, stack, demo, repo, print, status). O site gera os cards a partir desse arquivo, nunca à mão.
