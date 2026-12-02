# Modelo de README e apresentação de repositório

Padrão da issue #30. Vale para todo repo público que fique visível (pins e vitrines novas). Os arquivos copiáveis ficam em [`repo-template/`](repo-template/); este documento só diz **como usar**, o **checklist** e a **metadata do repo**. O esqueleto não é repetido aqui.

## Como aplicar em um repo

```sh
T=docs/repo-template            # a partir da raiz deste repositório
cp $T/README.template.md        ../PROJETO/README.md
cp $T/README.pt-BR.template.md  ../PROJETO/README.pt-BR.md   # obrigatório
cp $T/CHANGELOG.template.md     ../PROJETO/CHANGELOG.md
cp $T/ci.template.yml           ../PROJETO/.github/workflows/ci.yml
cp -r $T/.github/ISSUE_TEMPLATE ../PROJETO/.github/
mkdir -p ../PROJETO/scripts && cp $T/check-readme.sh ../PROJETO/scripts/   # o ci.template.yml chama este caminho
```

Depois: trocar `PROJECT`, apagar seções que não se aplicam (nada de "TBD"), acrescentar a variante certa de [`README.variants.md`](repo-template/README.variants.md) (CLI, app mobile, API, biblioteca) e rodar:

```sh
sh scripts/check-readme.sh README.md                    # inglês
sh scripts/check-readme.sh --lang pt-BR README.pt-BR.md
```

## Arquivos do modelo

| Arquivo | Função |
| --- | --- |
| `repo-template/README.template.md` | Esqueleto do `README.md` (inglês, porta de entrada) |
| `repo-template/README.pt-BR.template.md` | Hero e lista de títulos em português; mesmas seções do inglês |
| `repo-template/README.variants.md` | Blocos extras por tipo de projeto |
| `repo-template/CHANGELOG.template.md` | Keep a Changelog 1.1.0 + SemVer, começando em 0.1.0 |
| `repo-template/ci.template.yml` | Workflow mínimo; sem `continue-on-error`; roda o `check-readme.sh` |
| `repo-template/.github/ISSUE_TEMPLATE/` | `bug_report.md` e `feature_request.md` mínimos |
| `repo-template/check-readme.sh` | Valida o README contra o checklist (parte automatizável) |
| `repo-template/test/` | Testes do validador e fixtures boa / ruim |

Mídia: `docs/assets/preview.gif` (hero) e `docs/screenshots/` (uma captura por capacidade ou tela, nomes descritivos como `cli-search.png`). Nunca reutilizar prefixo de outro projeto (o thor ainda carrega `alethe-*`). As capturas vêm do kit da issue #31.

## Checklist de qualidade

Coluna "Auto" = verificado por `check-readme.sh`. O resto é revisão humana no PR.

| Item | Auto |
| --- | --- |
| Hero: nome, tagline honesta e print/GIF real com `alt` descritivo | imagem local existe e tem `alt` |
| Quickstart perto do topo, 3 a 8 comandos que funcionam em máquina limpa, com saída esperada | seção existe e tem bloco de código |
| "What it is" e "What it is not" | seções existem |
| Requisitos, como rodar e **como testar** (o mesmo comando do CI) | "Install" ou "Run from source" e "How to test" existem |
| Decisões curtas ou tabela de pastas | seção existe |
| i18n: switcher no hero; EN + pt-BR; es no grupo A | não (só existência de links locais) |
| Badges só factuais; sem badge de CI com job quebrado ou `continue-on-error` | não |
| Links funcionando | links e imagens locais existem; âncoras e URLs não são checadas |
| Sem `TODO`, `TBD`, `FIXME`, `PROJECT`, comentário do template | sim |
| Zero segredo, token, PII ou dado de cliente no texto e nos prints | padrões óbvios de token no texto; prints não |
| Sem slop visual ou textual | não |
| `LICENSE` na raiz; crédito de upstream se aplicável | não |
| Descrição do repo e topics alinhados ao README | não (ver abaixo) |

Grupo A (internacional): EN, pt-BR e es. Grupo B (100% pt-BR): `README.md` em inglês curto (o que é, como rodar, licença) e `README.pt-BR.md` com o detalhe. O `check-readme.sh` só conhece `en` e `pt-BR`; o `README.es.md` é revisado à mão.

## Descrição, topics e social preview

- **Descrição**: até 350 caracteres, uma frase sobre o que faz e para quem, sem slogan. Idioma consistente entre os repos.
- **Topics**: 5 a 8, minúsculos, com hífen (`cloudflare-workers`, `laravel`, `typescript`); linguagem, plataforma e domínio. Proibido `awesome`, `hacktoberfest` e qualquer topic que o README não sustente.
- **Homepage**: demo real ou `https://edsondev.com.br`. Vazio é melhor que link morto.
- **Social preview**: 1280x640 px, PNG ou JPG com menos de 1 MB, um recorte nítido, nome do repo legível no mobile, sem texto miúdo. Upload só pela UI (Settings, Social preview); não conheço endpoint da API do GitHub para isso.

Aplicar descrição, topics e homepage pela CLI (exige autorização de quem opera; não rode em lote sem revisar):

```sh
gh repo edit edsoncantuaria/PROJETO \
  --description "Counts words in a text file." \
  --homepage "https://edsondev.com.br" \
  --add-topic cli --add-topic shell
```

## Referências lidas (só anatomia)

Lidos em 2026-12-02 pela API do GitHub; nada de prosa, tagline, tabela ou print foi copiado.

- **thor** (`edsoncantuaria/thor`): hero centrado com logo, `<h1>`, tagline em negrito e links de texto; callout `[!IMPORTANT]` honesto; GIF de 760 px com `alt`; prints por plataforma; seções What It Does, Core Concepts, Install, Run From Source, Roadmap com `[x]`/`[ ]`, Contributing, License. Lacunas que o modelo cobre: sem badges, sem seletor de idioma, sem quickstart perto do hero, sem "o que não é", sem "como testar", sem FAQ e prefixo de arquivo antigo (`alethe-*`).
- **cc-cost** (`edsoncantuaria/cc-cost`): hero centrado, badges factuais, seletor `English · Português · Español` com `README.pt-BR.md` e `README.es.md` na raiz, imagem única em `docs/band.png`, Install no topo, seções Why not, Requirements, Development com "Code layout" e Privacy. Lacuna: uma imagem só e emojis em todos os títulos (o modelo não usa emoji).

O modelo é a união: GIF e prints do thor, i18n e badges do cc-cost, mais quickstart com saída esperada, limites, testes e decisões.

## Validar este modelo

```sh
sh docs/repo-template/test/check-readme.test.sh
```
