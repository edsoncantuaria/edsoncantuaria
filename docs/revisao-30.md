# Revisão do diff da issue #30

Escopo: `docs/repo-template.md` e `docs/repo-template/`.

## Verificado

- `sh docs/repo-template/test/check-readme.test.sh`: 18 casos, todos passam (2 READMEs bons, 11 falhas isoladas derivadas do bom, 3 asserções no fixture ruim estático, o próprio template reprovado, arquivo inexistente).
- `check-readme.sh` rodado contra o README real do thor: reprova por seções ausentes e imagens com caminho relativo fora do clone, como esperado (o thor não segue o modelo).
- Sem menção a ferramenta de IA nos arquivos novos (grep).
- O esqueleto existe em um único lugar (`README.template.md`); `repo-template.md` só aponta para ele. Variantes ficam em `README.variants.md`, sem repetir o esqueleto.

## Achados e correções

- O `ci.template.yml` chamava um caminho diferente do que o guia mandava copiar; unificado em `scripts/check-readme.sh`.
- A primeira versão do parser de seções quebrava com alternativas (`Install|Run from source`); trocado o separador e coberto pelo teste do README bom.

## Limites conhecidos (não corrigidos de propósito)

- Âncoras (`#quickstart`) e URLs externas não são validadas.
- `alt` contendo `]` em imagem markdown pode ser lido errado; o formato HTML `<img>` não tem o problema.
- Só `en` e `pt-BR`; `README.es.md` é revisão manual.
- `shellcheck` não está instalado na máquina; validado com `sh -n` e execução em `sh` (dash).
- Badges verdadeiros, ausência de slop e segredos em prints continuam revisão humana.
