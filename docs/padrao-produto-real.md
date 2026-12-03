# Padrão "aplicação real" (substitui o nível MVP-vitrine)

Feedback do Edson em 2026-12-02: os apps não podem ser simples. Cada projeto precisa ser uma aplicação funcional que faça sentido para quem pensa em contratá-lo, não um CRUD de uma tela.

## Critérios mínimos (todos, adaptados ao domínio)
1. **Problema de negócio claro**: README abre com quem usa, qual dor resolve e a jornada de ponta a ponta. Dados de seed realistas do domínio (não "Lorem", "Teste 1").
2. **Fluxos completos**, não telas soltas: ao menos 3 jornadas reais de usuário funcionando do início ao fim, com estados vazio, carregando, erro e sucesso.
3. **Contas e permissões reais**: cadastro/login/sessão/logout, recuperação de acesso (driver de e-mail com log em dev), papéis (ex.: dono, operador, cliente) aplicados no backend, não só escondidos na UI.
4. **Persistência de verdade**: migrações versionadas, constraints, índices, transações onde houver concorrência, seed e backup/restore documentados.
5. **Regras de negócio não triviais** com testes: conflitos, estados e transições, cálculos, prazos/SLA, idempotência.
6. **Operação**: busca, filtros, paginação, ordenação, exportação (CSV/PDF), histórico/auditoria de alterações, notificações (driver real em modo teste ou fake documentado), jobs/cron quando fizer sentido.
7. **Segurança**: validação na borda, rate limit, CSRF/headers, hash de senha, segredos só do ambiente, sem enumeração de usuários, autorização por recurso.
8. **Qualidade**: unit + integração + e2e (Playwright) cobrindo as jornadas, CI verde, lint/typecheck, `/health`, logs estruturados, acessibilidade (teclado, contraste), responsivo.
9. **Documentação de engenharia**: `docs/arquitetura.md` (diagrama, módulos, fluxo de dados), ADRs (`docs/decisoes.md`), modelo de dados, runbook de deploy e de falhas, roadmap honesto do que falta.
10. **Visual no padrão AestheticFlow** (ver `padrao-visual-e-uso-real.md`): tokens, tipografia, landing de apresentação e prints/GIF reais das jornadas. Sistema de **uso real**: pessoa-alvo concreta, jornada em verbos, motivo para voltar.

## Nota
**Padrão v3 (2026-12-03):** vale também `padrao-visual-e-uso-real.md`; aprovação exige ainda acabamento visual >= 9,0.

O relatório ganha o critério **Profundidade de produto** (jornadas, regras, permissões, operação). Aprovado só com nota final >= 9,3 **e** profundidade >= 9,0.

## Limites do host de demo
VPS pequena: SQLite, <= 192 MB por container. A profundidade vem de domínio e fluxos, não de infraestrutura pesada. Se precisar de fila/cron, usar o scheduler do próprio app ou Cron Triggers do Worker.

## Evolução dos 5 entregues (v0.1.0 -> v0.2.0)
| Projeto | Produto real alvo |
|---|---|
| salao-agenda-worker | Agenda Pro: painel do salão (dono/profissional), profissionais com escala e folgas, serviços com duração e preço, agenda por profissional (dia/semana), reserva pública com confirmação e link mágico de remarcar/cancelar, bloqueios, lista de espera, no-show, relatórios de receita e ocupação, lembretes por Cron Trigger |
| nest-showcase | Helpdesk de provedor: filas, SLA com prazos e escalonamento, atribuição, comentários internos e públicos, anexos, e-mail inbound simulado, RBAC (admin/técnico/atendente), tempo real, métricas, auditoria |
| laravel-showcase | Caixa e recibos multiusuário: abertura e fechamento de caixa com sangria e suprimento, formas de pagamento, estoque simples, recibos em PDF, relatórios por período, CSV, auditoria, perfis dono/caixa |
| proposta-pdf | CRM leve de propostas: login, clientes, catálogo de itens, versões, status (enviada, vista, aceita, recusada), link público de aceite, histórico, templates, métricas de conversão, persistência SQLite |
| pay-starter | Backoffice de cobrança: persistência, admin com login, produtos e planos, reembolso, reprocessar webhook, log de eventos, e-mails de recibo, relatórios |

## Camada premium (pedido do Edson: "apps premium perfeitos")
"Perfeito" não é medível; estes portões são. O projeto só é aprovado se passar todos, com a evidência no `docs/relatorio.md`.

| Portão | Meta medida |
|---|---|
| Desempenho | Lighthouse (mobile, build de produção) >= 95 em Performance, 100 em Boas práticas; LCP < 2,0 s, CLS < 0,05, INP < 200 ms; orçamento de JS por rota declarado no README |
| Acessibilidade | axe sem violações sérias/críticas em todas as telas das jornadas; navegação 100% por teclado; foco visível; contraste AA; `prefers-reduced-motion` respeitado |
| Visual | Design tokens (cor, tipo, espaço, raio, sombra, movimento) em um único arquivo; tema claro e escuro; densidade e ritmo consistentes; regressão visual por screenshot (Playwright) nas telas-chave em 1440 e 390 |
| Interação | Estados vazio, carregando (skeleton), erro com recuperação e sucesso em toda tela; feedback otimista onde seguro; atalhos de teclado nas ações frequentes; desfazer em ações destrutivas |
| Microcopy | Texto específico do domínio, sem frases genéricas; mensagens de erro dizem o que fazer |
| Movimento | Só com função (transição de estado, continuidade); duração 120-240 ms, easing sem bounce; nada decorativo em loop |
| Confiabilidade | Sem erro no console nas jornadas; erros 4xx/5xx tratados na UI; idempotência e concorrência testadas; backup/restore testado |
| Instalável | Manifest + ícones; PWA onde fizer sentido (agenda, caixa, helpdesk) |
| Onboarding | Primeiro uso guiado com dados de demo e botão de restaurar demo |
| Prova | GIF/vídeo curto de cada jornada, prints em tema claro e escuro, `docs/arquitetura.md` e roadmap honesto |

Revisão de design obrigatória antes de fechar: percorrer o checklist anti-slop com os prints reais (não com o código) e registrar em `docs/revisao.md` o que foi trocado.
