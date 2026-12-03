# Padrão v3: visual do AestheticFlow e sistema de uso real

Decisão do Edson em 2026-12-03: **todo sistema e toda tela de apresentação** seguem o estilo de agendaf.com.br (landing e produto), com o mesmo nível de acabamento. E cada sistema precisa ser algo que uma pessoa de fato use no dia a dia, não um "preenche-buraco" de portfólio.

Este padrão **soma** ao `padrao-produto-real.md` (10 critérios + portões premium). Se houver conflito, vale o mais exigente.

Fontes: `DESIGN.md`, `design/tokens.json` e `AGENTS.md` do repositório `agendamento` (referência de sistema visual e de tom) e leitura de https://agendaf.com.br (estrutura da landing).

## Princípio permanente: acabamento e experiência de uso espetaculares
Decisão complementar do Edson (2026-12-03): o sistema tem que ser **usável e bonito, como o próprio AestheticFlow**, que parece um app premium mesmo quando a função é simples. Layout, acabamento e experiência de uso são levados em conta **em toda decisão, em todo projeto e em toda tela**, não só na landing. Função simples não é desculpa para tela crua: ritmo, hierarquia, espaçamento, microinterações, estados e copy recebem o mesmo cuidado. Na revisão, uma tela funcional mas sem acabamento conta como **defeito**, não como detalhe.

## Parte A. Sistema de uso real

Antes de escrever código, o README/`docs/produto.md` responde, em uma página:

1. **Pessoa-alvo concreta** (uma só, como a "profissional solo" do AestheticFlow): quem é, onde usa (celular? balcão? escritório?), o que faz hoje sem o sistema (planilha, caderno, WhatsApp) e o que perde com isso.
2. **Funil/jornada** em 4 a 6 verbos, na ordem em que a pessoa vive o problema (ex.: "Atrai, Agenda, Lembra, Recebe, Traz de volta"). Toda tela principal pertence a um passo; o que não está no fio não ocupa a primeira tela.
3. **Primeiro uso em menos de 2 minutos**: cadastro, onboarding guiado (3 a 5 passos), dados mínimos e a primeira ação útil feita. Sem tela vazia fria.
4. **Uso no dia 30**: o que faz a pessoa voltar (lembretes, resumo do dia, relatórios, histórico). Se não há motivo para voltar, a ideia está fraca.
5. **Modo "pessoa sozinha" primeiro**; recursos de equipe são refinamento ligado nas configurações.
6. **Dados reais do usuário**: importar (CSV/planilha), exportar (CSV/PDF), backup/restore, apagar a conta. O sistema não prende ninguém.
7. **Dinheiro e regras de verdade** quando o domínio tem (Pix, sinal, comissão, impostos, prazos). Regra nova nasce com teste.
8. **Cliente final do sistema** (quando existir) tem a própria página pública, clara, no mesmo padrão visual, que funciona sem instalar app.

**Teste de reprovação (qualquer "sim" reprova):** dá para esgotar o sistema em 3 telas? A demo só funciona com os dados do seed? Não há motivo para abrir o sistema amanhã? Falta login, persistência, estado vazio/erro ou fluxo de ponta a ponta? A tela principal é uma tabela CRUD sem decisão de produto?

## Parte B. Sistema visual (tokens e regras)

Cada projeto tem **cor de marca própria**, mas a mesma gramática do AestheticFlow. Não copiar código, logotipo nem dados privados do AestheticFlow; copiar a *estrutura* do sistema.

### B1. Tokens em um arquivo só
`design/tokens.json` na raiz de cada projeto, com script que gera CSS (`globals.css`/variáveis) e confere no CI. Conjunto mínimo (nomes semânticos, claro e escuro):

`background, foreground, card, card-foreground, popover, secondary, muted, muted-foreground, accent, border, input, ring, primary, primary-foreground, primary-text, success, warning, destructive, info`, mais 5 cores de gráfico.

- **Claro:** fundo quase branco levemente tingido pela marca (no AestheticFlow, lavanda `#F7F5FF`), cartão branco, texto escuro tingido (ameixa `#532D40`), texto de apoio suave, borda `#EBE0E6`-like.
- **Escuro:** preto puro (AMOLED) `#000`, cartão `#0A0A0A`, borda `#1F1F1F`, cor de marca mais viva.
- **`primary-text`** separado de `primary`: a cor da marca como texto precisa de contraste 4,5:1 no claro.
- Regras do AestheticFlow que valem: **cor da marca só via `primary`** (nada de hex solto ou `pink-*`), **cinza só dos tokens** (nada de `slate/zinc/gray` soltos), **status só por `success/warning/destructive/info`**. O CI barra violação por lint.

### B2. Tipografia
- **Uma família só**, geométrica e amigável, em pesos altos (AestheticFlow: **Outfit**). Cada projeto pode escolher outra família, mas só uma, e variável.
- Títulos 700 a 900 com tracking negativo (`-0.025em`), corpo 14 px/400, legenda 12 px, rótulo 12 px/700 em escrita normal. **Nada de caixa alta com letra espaçada**; maiúsculas só em siglas.
- Números e KPIs grandes e firmes (tabular nums).

### B3. Forma, sombra e movimento
- Raio cresce com a peça: 6 (botão/campo), 12, 16 (cartão de lista), 24 (cartão de atalho), 32 (barra, vidro), 40 (bottom sheet). Pílula para selos e botão de ação principal da landing.
- Sombras largas e suaves (`0 10px 15px -3px rgb(0 0 0 / .05)`, barra flutuante `0 8px 40px rgb(0 0 0 / .3)`); vidro fosco (`card` a 80% + blur 24 px) só em barra e cartão de destaque. Sem sombra dura ou colorida fora da cor principal.
- Ícones **Lucide**, traço 2, dentro de caixa na cor a 10 a 15% ("ícone na cor, caixa na cor a 10%").
- Movimento curto e com função (entrada de seção, troca de capítulo, feedback de toque); `prefers-reduced-motion` respeitado.

### B4. App/painel
- Celular primeiro: uma coluna, recuo de 16 px, alvos de toque grandes, **barra inferior flutuante** (64 px, pílula) e, no computador, **barra lateral**.
- Agrupar o menu por intenção, não por nome técnico (no AestheticFlow: Meu Dia, Crescer, Negócio, Avançado).
- Um botão principal por tela. Selo de status em pílula. Janela grande = bottom sheet 85% com cantos 40 px e rodapé fixo com a ação. Aviso (toast) no topo, um por vez.
- **Estado vazio** com ícone, 1 a 3 passos curtos e uma ação; **skeleton** ao carregar; erro com recuperação.
- Rolagem com barra fina e discreta.

### B5. Copy
Segunda pessoa, curta, calorosa, verbo de ação ("Compartilhar link", não "Realizar compartilhamento"). **Sem jargão** (Dashboard, Webhook, Token, Tenant, Slug...). Sem emoji em botão ou instrução. Cada projeto cria seu glossário "não usar / usar" no README e roda uma checagem de copy no CI.

### B6. Logo (obrigatória em todo projeto)
Todo projeto tem uma **logo simples e marcante**, desenhada para o produto (não ícone de biblioteca com nome ao lado).
- **Conceito em uma frase** ligado à função do produto; forma geométrica simples, que se reconhece em 16 px (favicon) e em 512 px.
- **Entregáveis:** SVG vetorial limpo (símbolo e versão com nome), versão para fundo claro e escuro, monocromática, favicon e ícones PWA (192/512, maskable), imagem de compartilhamento (OG). Tudo em `design/logo/` e usado de verdade na landing, no app, no PDF/documentos e no README.
- **Regras:** no máximo 2 cores, sem gradiente obrigatório, sem sombra ou efeito, contraste AA sobre o fundo, tipografia da própria família do projeto, área de respiro definida. Sem logo de banco de imagens e sem imagem gerada por IA.
- **Processo:** 3 caminhos explorados em `docs/identidade.md` (rascunho rápido de cada), 1 escolhido com justificativa e teste em tamanho pequeno e em preto e branco.

### B7. Nome do produto em projetos com mais de um idioma
Quando o projeto tem i18n (PT e EN, ou mais), **o nome do app tem que funcionar nos dois idiomas**, não só em um.
- **Teste obrigatório:** pronúncia natural para quem fala PT e para quem fala EN; sem significado ruim, vulgar ou engraçado sem querer em nenhum dos idiomas (conferir em dicionário e busca); ortografia sem acento nem cedilha; curto (até 8 letras ideal), fácil de digitar e de lembrar.
- **Neutro de idioma:** nome inventado ou palavra que existe igual nos dois idiomas é melhor que gíria ou expressão de um só (ex.: expressão coloquial em português perde sentido para quem lê em inglês). A tagline e a descrição é que se traduzem.
- **Disponibilidade:** checar nome livre para repositório, domínio/subdomínio em edsondev.com.br, handle e busca na loja (se houver app). Registrar em `docs/identidade.md`: 3 candidatos, como cada um soa/significa em PT e EN, e o escolhido com justificativa.
- Projetos 100% pt-BR (grupo B) podem ter nome em português, mas evitar nome que seja ruim se o produto virar internacional.
- A logo (B6) e o domínio seguem o nome escolhido.

## Parte C. Tela de apresentação (landing) no estilo agendaf.com.br

Cada projeto tem uma landing própria (`/`) com a mesma direção do AestheticFlow: página de produto, grande, com **prints reais** do próprio sistema.

**As seções abaixo são um repertório, não uma lista obrigatória.** Cada projeto escolhe as que servem ao seu produto, na ordem que conta melhor a história, e registra em `docs/decisoes.md` o que omitiu e por quê. O que não é negociável: hero com promessa concreta, prints reais do sistema, CTA claro, o mesmo sistema visual do produto e acabamento no nível do agendaf.com.br.

Repertório de seções (adaptar o conteúdo, manter a gramática):

1. **Cabeçalho** enxuto: logo, âncoras (Como funciona, Para quem, Testar), Entrar e botão principal em pílula.
2. **Hero**: H1 que diz *para quem* e *o quê* ("A agenda estética online de quem atende sozinha"), uma frase de apoio ("Você atende. O app cuida do resto."), botão principal com benefício concreto, botão secundário "Veja como funciona", linha de confiança ("sem cartão", "sem cadastro para testar").
3. **Capítulos da jornada** (carrossel ou rolagem com troca de seção, cada um numa cor/fundo da marca): título = **um verbo com ponto** ("Atrai. Agenda. Lembra. Recebe. Traz de volta.") + print real em moldura de celular ou notebook. Transição suave, sem corte seco; contador "1 de 5" e dica "Deslize para ver".
4. **Faixa de funcionalidades** em movimento contínuo (marquee), pausável.
5. **Para a cliente / para quem recebe**: o outro lado do sistema em 3 passos com 3 capturas.
6. **Por dentro**: galeria de 6 telas reais.
7. **Em qualquer tela**: computador, tablet e celular.
8. **Para a sua área**: cards por perfil de uso (nicho), cada um com imagem e "Ver como fica".
9. **Experimente**: demonstração interativa com dados fictícios e aviso claro ("nada é enviado de verdade"), dois lados da mesma história quando fizer sentido.
10. **Prova**: depoimentos só se forem **reais e autorizados**. Sem depoimento real, usar "casos de uso" descritos como cenário (rotulados como tal) e números verificáveis. **Proibido inventar depoimento, avaliação ou métrica.**
11. **FAQ** em acordeão que responde objeções reais (preço, cartão, cancelamento, dados, LGPD, "preciso baixar app?").
12. **CTA final**: promessa em uma frase + botões.
13. **Rodapé**: colunas, selos reais (HTTPS, headers, LGPD **somente se de fato atendidos e verificados**), link para https://edsondev.com.br e nota: "As telas desta página são do próprio sistema, com dados de uma conta de exemplo."

Regras de imagem: **prints reais** do sistema rodando (kit `capturas.md`, Playwright, WebP otimizado), mesmas molduras de dispositivo em todo o projeto, claro e escuro quando fizer diferença. Nunca imagem gerada por IA fingindo ser captura.

## Parte D. Portões (somam aos do `padrao-produto-real.md`)

| Portão | Evidência obrigatória |
|---|---|
| Uso real | `docs/produto.md` com pessoa-alvo, jornada em verbos, primeiro uso e retorno no dia 30; teste de reprovação da Parte A respondido |
| Sistema visual | `design/tokens.json` + gerador + checagem no CI; lint barra cor/cinza/raio soltos; claro/escuro testados; uma família tipográfica |
| Landing | Seções escolhidas do repertório (mínimo: hero, prints reais, CTA; omissões justificadas); Lighthouse mobile >= 95 também na landing |
| Experiência | Revisão de UX por jornada (primeiro uso, tarefa frequente, erro, vazio) com nota; nenhuma tela "crua"; comparação com o AestheticFlow em acabamento |
| Comparação | `docs/relatorio.md` traz lado a lado a landing e 3 telas do projeto vs. agendaf.com.br, com nota honesta de 0 a 10 em "acabamento visual" (meta >= 9,0) |
| Nome | Em projeto com i18n: nome testado em PT e EN (significado, pronúncia, disponibilidade), 3 candidatos e justificativa em `docs/identidade.md` |
| Logo | `design/logo/` com SVG (símbolo e nome, claro/escuro, monocromática), favicon, ícones PWA e OG; conceito e 3 caminhos explorados em `docs/identidade.md`; legível em 16 px |
| Copy | Glossário do projeto e checagem de copy sem ocorrências |

Aprovação: nota final >= 9,3, profundidade de produto >= 9,0 **e** acabamento visual >= 9,0.

## Parte E. Processo de design: pesquisa, referência e prototipagem

Design bonito e fácil de usar vem de processo, não de sorte. Todo projeto faz isto **antes** de implementar tela e registra em `docs/referencias.md`.

1. **Pesquisa de referência (mínimo 5 produtos reais do mesmo domínio ou de fluxo parecido).** Fontes: [Mobbin](https://mobbin.com) e [Refero](https://refero.design) (telas e fluxos de apps reais), [Page Flows](https://pageflows.com) (jornadas completas: onboarding, checkout), [Land-book](https://land-book.com), [Godly](https://godly.website) e [Awwwards](https://www.awwwards.com) (landings), [Collect UI](https://collectui.com) (componentes). Planos pagos e limites mudam; conferir antes de assinar. Para cada referência anotar **o padrão aproveitado** (estrutura, ordem, hierarquia, microinteração) e **o que NÃO copiar**. Inspiração é estrutura e princípio; cópia de layout, texto ou identidade é proibida.
2. **Heurísticas de usabilidade (checklist na revisão de UX):** as 10 heurísticas de Nielsen (visibilidade do estado, linguagem do usuário, controle e liberdade/desfazer, consistência, prevenção de erro, reconhecer em vez de lembrar, atalhos, minimalismo, mensagens de erro úteis, ajuda); [Laws of UX](https://lawsofux.com) (Fitts, Hick, Jakob, carga cognitiva); divulgação progressiva (mostrar o essencial e esconder o avançado); formulários curtos, com rótulo visível, validação em linha e teclado/máscara certos no celular; alvo de toque >= 44 px; uma ação principal por tela; WCAG 2.2 AA (contraste, foco visível, navegação por teclado).
3. **Hierarquia e acabamento** (princípios de [Refactoring UI](https://www.refactoringui.com)): hierarquia por tamanho, peso e cor antes de bordas; escala de espaçamento fixa e espaço generoso; poucas cores com função; sombras em camadas; alinhar a uma grade; tipografia com no máximo 2 a 3 tamanhos por bloco.
4. **Prototipar a tela antes do código.** Pode ser o **Google Stitch** (gera telas a partir de texto ou imagem e exporta HTML/imagem), Figma ou rascunho à mão. Regras para usar gerador: (a) o resultado é **rascunho**, nunca o produto final; (b) refazer com os tokens do projeto (Parte B), a copy do projeto (B5) e os estados vazio/erro/carregando; (c) conferir contra a lista de anti-slop (gradiente roxo genérico, cartões idênticos em grade, ícone em cima de todo título, texto de enchimento, emoji decorativo, depoimento inventado); (d) anexar o rascunho e o que mudou em `docs/referencias.md`.
5. **Teste com gente de verdade antes de aprovar:** 3 pessoas fazendo a tarefa principal sem ajuda; anotar onde travaram e o que mudou. Se não houver pessoas, simular com o roteiro "primeiro uso em menos de 2 minutos" e registrar o resultado.

### Stitch via MCP (opcional; instalado na máquina do Edson em 2026-12-03)
O Stitch tem MCP remoto hospedado pelo Google (documentação oficial em `stitch.google.com/docs/mcp/setup`). **Não verifiquei a documentação oficial** (a página é renderizada por JavaScript); a forma descrita em guias de terceiros é: criar uma API key nas configurações do Stitch e adicionar o servidor HTTP `https://stitch.googleapis.com/mcp` ao cliente MCP do editor/terminal com a chave no cabeçalho `X-Goog-Api-Key`, escopo de usuário. Na máquina do Edson o servidor já está configurado e conecta (`/mcp` mostra `stitch`); as ferramentas aparecem em sessões novas. A chave é do Edson e **nunca** entra em repositório, issue ou chat.

### Design system e cores gerados pelo Stitch (a partir do 3º projeto)
Decisão do Edson (2026-12-03): nos próximos projetos, **o Stitch gera o design system e a paleta** e o orquestrador escolhe a melhor opção. Fluxo:
1. Escrever um briefing curto de identidade (pessoa-alvo, tom, 3 adjetivos, o que evitar, referências da pesquisa) e gerar **3 propostas** de design system/paleta no Stitch (`create_design_system`, `generate_variants` ou projetos paralelos), uma por direção (ex.: sóbria, calorosa, editorial).
2. Aplicar as 3 à mesma tela-chave e comparar lado a lado (contraste AA, hierarquia, legibilidade de números, personalidade, distância do visual genérico).
3. O **orquestrador escolhe a melhor** e registra em `docs/identidade.md` a escolhida, as descartadas e o porquê.
4. Converter o design system escolhido para `design/tokens.json` (Parte B) e checar contraste com ferramenta; ajustar o que o gerador errou (ex.: `primary-text` separado de `primary`). O Stitch define a direção; o repositório mantém a fonte da verdade.
5. A logo (B6) segue o design system escolhido.

### Portão
`docs/referencias.md` com >= 5 referências e o que foi aproveitado, checklist de heurísticas respondido por jornada, rascunho de tela (se houver) e resultado do teste de uso. Falta de pesquisa ou de teste reprova "Experiência".

## Limites declarados desta pesquisa
A leitura automática de agendaf.com.br devolveu o texto da página, não o CSS. Hex, fontes e escala vêm do `DESIGN.md` do repositório `agendamento`. Animações e espaçamentos da landing devem ser conferidos nas DevTools (aba Computed) na primeira implementação e anotados em `docs/decisoes.md`.
