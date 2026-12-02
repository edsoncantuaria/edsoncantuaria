# Pesquisa de referência: como são os apps desses domínios (2026-12-02)

Fontes são em grande parte páginas de fornecedores e comparativos de terceiros: servem como lista de funcionalidades esperadas, não como verdade absoluta. Lacunas ficam marcadas.

## Agenda de salão (Fresha, Booksy, Square Appointments, Zenoti)
- Calendário por profissional, sem custo por assento em algumas ferramentas; lembretes automáticos; proteção contra no-show com sinal/cartão em arquivo (Booksy); vitrine/marketplace é diferencial dos grandes e não cabe numa demo.
- Lacuna: nenhuma fonte detalhou lista de espera; basear a funcionalidade no problema (encaixar horário liberado) e documentar como decisão própria.
- Fontes: https://www.fresha.com/for-business/salon/best-salon-software · https://squareup.com/gb/en/the-bottom-line/operating-your-business/best-booking-systems-for-hair-salons · https://biz.booksy.com/blog/best-software-for-hair-stylists-and-hairdressers · https://zenoti.com/thecheckin/best-salon-booking-software
- **Implica no Agenda Pro**: calendário por profissional, lembretes, sinal/no-show (simulado com driver de pagamento em teste), relatórios de ocupação e receita, reserva pública rápida em poucos toques.

## Helpdesk (Freshdesk, Zendesk, HappyFox, Kayako, Hiver)
- Núcleo: filas (padrão, personalizadas, por equipe, por prioridade), tags, macros e gatilhos, priorização e atribuição automáticas, várias políticas de SLA, notas internas com @menção, contagem regressiva de SLA colorida e escalonamento automático, visão do supervisor para tickets perto de estourar.
- Lacuna: nada específico sobre UX "estilo Linear" (lista rápida, teclado primeiro); tratar como decisão de design nossa.
- Fontes: https://www.freshworks.com/helpdesk/software/features/ · https://www.tidio.com/blog/ticketing-system · https://blog.happyfox.com/best-happyfox-help-desk-features · https://kayako.com/blog/what-is-a-helpdesk/ · https://hiverhq.com/ticketing-system
- **Implica no helpdesk**: macros e gatilhos, @menção em nota interna, SLA com cor e contagem, painel do supervisor, atalhos de teclado.

## Caixa/PDV (Bling, Conta Azul)
- Frente de caixa integrada a estoque, pagamentos (Pix), recibos e nota fiscal; sangria deve registrar horário, responsável e destino; devoluções e trocas aparecem como recurso de varejo; MEI precisa de rotina de faturamento (DASN).
- Lacuna: nenhuma fonte detalhou abertura/suprimento/recibo; seguir o fluxo operacional usual e documentar como decisão.
- Fontes: https://blog.bling.com.br/novo-frente-de-caixa-do-bling/ · https://blog.bling.com.br/?p=18364 · https://contaazul.com/varejo/
- **Implica no caixa**: sangria com responsável/destino/horário, devoluções e trocas, estoque ligado à venda, Pix, resumo de faturamento mensal; sem emissão fiscal real (fora de escopo e dito no README).

## Propostas (PandaDoc, Proposify)
- Proposta como página web com rastreio de visualização por seção e tempo por página, tabelas de preço dinâmicas com catálogo de produtos, assinatura eletrônica, templates, análises de conversão.
- Fontes: https://g2.com/compare/pandadoc-vs-proposify · https://pipeline.zoominfo.com/sales/proposify-vs-pandadoc · https://www.jotform.com/blog/proposify-vs-pandadoc
- **Implica no CRM de propostas**: link público com rastreio de abertura e tempo, catálogo de itens com tabela de preço, aceite com assinatura simples (não ICP-Brasil), funil e taxa de conversão.

## Backoffice de pagamentos (Stripe Dashboard)
- Home com 4-5 números e sparkline, empty states desenhados com o mesmo cuidado, erros que explicam causa e próximo passo, navegação por tarefa, componentes consistentes.
- Lacuna: nada específico sobre telas de reembolso/disputa/log de webhooks; seguir o desenho da API de cada provedor.
- Fontes: https://www.nngroup.com/videos/5-design-principles-in-context-stripe/ · https://www.925studios.co/blog/stripe-dashboard-design-breakdown · https://stripe.com/docs/stripe-apps/design
- **Implica no backoffice**: home de métricas com tendência, log de eventos legível, reprocessar webhook, reembolso com confirmação clara, mensagens de erro acionáveis.

## Checklist anti-slop usado (heurística de comunidade, não padrão)
https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list · https://uxdesign.cc/how-to-de-slopify-your-designs-4c40c57c1dc9 · https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns
