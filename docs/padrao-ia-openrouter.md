# Padrão de IA nos projetos (OpenRouter)

Todo projeto que precisa de LLM usa **OpenRouter** (API compatível com OpenAI, `https://openrouter.ai/api/v1`) com modelo flash barato.

| Uso | Modelo padrão (ids conferidos em /api/v1/models em 2026-12-02) | Preço aprox. (entrada/saída por 1M tokens) |
|---|---|---|
| Padrão | `inclusionai/ling-3.0-flash` | US$ 0,021 / 0,063 |
| Alternativa | `deepseek/deepseek-v4.1-flash-1017` | US$ 0,02 / 0,20 |

Os ids mudam: o código lê `OPENROUTER_MODEL` do ambiente e o README cita o valor padrão; conferir o id antes de cada release.

## Chave
- Variável `OPENROUTER_API_KEY`. Fica fora de qualquer repo, em `~/.config/vitrines/openrouter.env` (modo 600). Para rodar local: `set -a; . ~/.config/vitrines/openrouter.env; set +a`.
- Workers: `wrangler secret put OPENROUTER_API_KEY`. Servidor Node/PHP/Java: variável de ambiente do container. Nunca no browser, nunca em log, nunca em `.env.example` (só o nome da variável, sem valor).
- Saldo total é pequeno (~US$ 1,22). Regras: `max_tokens` baixo em toda chamada, cache de resposta quando der, **rate limit por IP + teto diário** em qualquer endpoint público que chame o LLM, e degradar com mensagem clara ao estourar o teto.

## Testes
- CI e testes unitários **nunca** chamam a rede: o provider fica atrás de uma interface pequena (`complete(messages) -> text`) com um fake de fixtures.
- Um teste "live" opcional (`npm run test:live` ou equivalente), manual, 1 chamada curta, só quando `OPENROUTER_API_KEY` existir.
- Evals (#47–#51): rodar na fixture; rodada real só sob comando explícito, registrando o custo no `docs/relatorio.md`.

## Reuso
Um único cliente fino por linguagem (fetch para `/chat/completions`, sem SDK extra). Se mais de um projeto na mesma linguagem precisar, extrair para o primeiro projeto que o criou e copiar o arquivo documentando a origem, não reescrever.
