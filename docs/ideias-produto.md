# Ideias de produto: o que separa um app contratável de um CRUD

Princípio: cada app tem **um problema caro de verdade**, **uma peça tecnicamente difícil** e **um diferencial que o cliente vê**. Funcionalidade de comodity (login, CRUD) é só o piso.

## Os 5 entregues, reimaginados
| App | Problema caro | Peça técnica difícil | Diferencial visível |
|---|---|---|---|
| Agenda Pro (salão) | No-show e horário vago = dinheiro perdido | Reserva sem dupla marcação sob concorrência (D1 transação ou Durable Object por profissional) | Sinal via Pix (BR Code gerado de verdade), encaixe automático: horário que vagou é oferecido à lista de espera por link com prazo; score de risco de no-show por histórico |
| Central do provedor (helpdesk) | Queda geral vira 200 tickets iguais | Agrupar tickets por bairro/região e abrir incidente automático (regra + janela deslizante) | Página pública de status do incidente, mapa de técnicos em campo, SLA com contagem e escalonamento, triagem e rascunho de resposta com IA citando a base de conhecimento |
| Caixa MEI | Fechar o dia errado e estourar o limite de faturamento sem ver | PDV offline-first: vende sem internet e sincroniza com resolução de conflito | Alerta do limite anual do MEI e relatório mensal de receitas brutas, Pix dinâmico, sangria com trilha, devoluções e trocas |
| Proposta que fecha (CRM leve) | Proposta enviada e ignorada | Link rastreado com tempo por seção e versionamento com diff entre versões | Cliente escolhe opcionais e o total recalcula, aceite com trilha auditável (hash do documento, data, IP), follow-up automático, funil e taxa de conversão |
| Cobrança inteligente (pagamentos) | Inadimplência e conciliação manual | **Ledger de dupla entrada** com eventos imutáveis e idempotência | Régua de cobrança com reenvio, painel de receita recorrente e churn, reprocessar webhook, reembolso com saldo coerente |

## Ligação entre eles (reaproveitamento real)
- **Um login só**: todos entram pelo IAM que já existe (`auth.edsondev.com.br`, OIDC) com "Entrar com edsondev"; demonstra integração real e elimina reimplementar autenticação em cada app. Contas de demo por papel.
- **Painel de status do portfólio**: página no `edsondev.com.br` que lê o `/health` de cada demo (latência, versão, último deploy) a partir do `projects.yml`.
- **Biblioteca de UI e tokens compartilhada** entre os apps, para identidade coerente.
- **Camada de IA única** (OpenRouter flash) com cache e teto de gasto, usada só onde agrega: triagem do helpdesk, rascunho de proposta, score no-show.

## Apps novos de alto sinal (já têm issue no plano)
- **#40 Conciliação bancária** (OFX/CNAB x vendas) com casamento aproximado: prova de algoritmo e dado sujo.
- **#36 Visualizador de NF-e** com XML real e validações.
- **#52 Cobrança Pix** com BR Code e conferência.
- **#39 Check-in de eventos** Android com QR e modo offline.
- **#47-#51 IA com avaliações**: agente com ferramentas, RAG com citação, extração de documentos com evals, servidor MCP: mostram engenharia de IA mensurável, não demo de chat.

## Critério de escolha
Priorizar o que combina: dor brasileira real (Pix, MEI, NF-e, provedor de internet), dificuldade técnica demonstrável (concorrência, offline, ledger, matching) e prova visual.

## A confirmar antes de afirmar em público
Limite e regras atuais do MEI e do relatório mensal de receitas brutas (conferir fonte oficial do governo antes de citar valores no app); BR Code/Pix conforme especificação do Banco Central.
