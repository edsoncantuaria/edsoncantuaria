# Guia de capturas (prints e GIFs)

Padrão único para portfólio, GitHub e propostas. Kit em [`docs/kit-capturas/`](kit-capturas/).
Fonte das opções: tipos instalados do Playwright 1.65 (`page.screenshot`, `recordVideo`,
`deviceScaleFactor`) e <https://playwright.dev/docs/videos>.

## Presets

| Preset    | Viewport (CSS px) | Escala | Saída (px) | Uso                          |
|-----------|-------------------|--------|------------|------------------------------|
| `desktop` | 1440×900          | 1×     | 1440×900   | hero do README e do site     |
| `mobile`  | 390×844           | 1×     | 390×844    | versão responsiva            |
| `phone`   | 360×800           | 3×     | 1080×2400  | app/PWA em tela de telefone  |
| `social`  | 1280×640          | 1×     | 1280×640   | social preview do GitHub     |

Definidos em `kit-capturas/fixtures/viewports.json`. O `phone` usa `deviceScaleFactor: 3`
para chegar em 1080×2400 sem inventar layout.

## Nomes estáveis (para o `projects.yml` do site)

Em cada projeto, pasta `docs/screenshots/`:

| Arquivo        | Preset   | Como                                         |
|----------------|----------|----------------------------------------------|
| `hero.webp`    | desktop  | `--name hero --preset desktop`               |
| `mobile.webp`  | mobile   | `--name mobile --preset mobile`              |
| `flow.gif`     | desktop  | `--video --name flow` (gera também `.webm`)  |
| `og.png`       | social   | `--preset social --format png --name og`     |

O script grava `<name>-<preset>.<ext>`; renomeie ao copiar para o projeto
(ex.: `hero-desktop.webp` → `hero.webp`). GitHub exige PNG/JPG no social preview, por isso `og.png`.

## Regras visuais

- Fundo sólido `#f7f6f2` (claro) ou `#0d0e0d` (escuro). Um tema por projeto, igual ao da UI real.
- Margem de 24px ao redor quando o print for enquadrado em moldura; sem moldura, a página inteira.
- Sem texto adicionado na imagem. Se precisar, Instrument Sans.
- Sem sombra irreal, sem mockup 3D de notebook, sem UI gerada por IA.
- Claro vs escuro: use o tema padrão do produto; não alterne entre cards do mesmo portfólio
  (`--theme light|dark` aplica `colorScheme` do Playwright).
- GIF: 5–15s, loop, sem áudio, um fluxo só, corta antes de repetir.

## Rodar

```bash
cd docs/kit-capturas
npm install
npx playwright install chromium   # uma vez
# print
node scripts/capture.mjs https://exemplo.test --preset desktop --name hero --out ../screenshots
# GIF + WebM (rolagem suave da página, 8s)
node scripts/capture.mjs https://exemplo.test --video --duration 8 --name flow --out ../screenshots
# og.png
node scripts/capture.mjs https://exemplo.test --preset social --format png --name og
```

Opções: `--wait-for "<seletor>"` (espera seletor visível além de rede quieta),
`--theme`, `--fps` (padrão 12), `--allow-placeholder`. O script:

1. recusa URL com `token`, `key`, `password`, `secret`, `session`, `sig`… na query e credenciais embutidas;
2. espera `networkidle`, seletor opcional e `document.fonts.ready`;
3. falha se o texto visível contiver `lorem ipsum`, `undefined`, `[object Object]`, `NaN` ou `TODO`;
4. usa `animations: 'disabled'` e `caret: 'hide'` nos prints.

Fluxos com cliques/login: escreva um roteiro com `playwright codegen <url>` e rode com o
mesmo contexto (`recordVideo: { dir, size }` com `size` igual ao viewport; o vídeo só fica
disponível depois de `context.close()`).

## Receita de GIF abaixo de 8 MB

O Playwright grava WebM (`recordVideo`, 25 fps padrão); o kit converte com ffmpeg, paleta em dois passos:

```bash
ffmpeg -ss 0.4 -i flow.webm \
  -vf "fps=12,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5" \
  -loop 0 flow.gif
```

- `-ss 0.4` corta os frames em branco do começo.
- Se passar de 8 MB, o script refaz com largura −20% e fps −2 (mín. 8), até 5 tentativas; depois falha.
  Manualmente: encurte o fluxo, reduza `scale` (ex. 560), `max_colors` (96) ou `fps` (10).
- Mostrar o `.webm` no site (`<video muted loop autoplay playsinline>`) pesa bem menos que o GIF.
- Conferência no CI: `find docs -name '*.gif' -size +8M | grep . && exit 1 || true`.
- Limite: o vídeo do Playwright não desenha o cursor. Para mostrar clique, injete um elemento que siga `mousemove` no roteiro.

## Android / Flutter

Playwright não se aplica. `adb exec-out screencap -p > hero.png`, depois recorte/escale para 1080×2400
(ou o tamanho do aparelho) e converta: `ffmpeg -i hero.png -c:v libwebp -quality 90 hero.webp`.
Vídeo: `adb shell screenrecord /sdcard/f.mp4` + `adb pull`, e a receita de GIF acima. Mesmos fundos e recorte.

## Checklist de privacidade (antes de commitar qualquer imagem)

- [ ] Dados fictícios ou conta demo. Nunca produção do AestheticFlow (clientes, CPF, conversas).
- [ ] Sem nome de cliente, e-mail, telefone, endereço, placa, documento.
- [ ] Sem token, chave ou sessão na URL, na barra de endereço ou em requisições visíveis.
- [ ] Sem barra de favoritos, extensões, notificações, abas pessoais (captura headless evita; em captura manual, perfil limpo).
- [ ] Sem dados de dev tools, console ou `.env` em vista.
- [ ] Metadados: `exiftool -all= arquivo` em capturas manuais (screencap de aparelho).
- [ ] GIF < 8 MB, sem áudio.
- [ ] Revisão visual do arquivo final, quadro a quadro no GIF.

## Testes do kit

```bash
cd docs/kit-capturas && npm test
```

Sobe fixtures HTML locais (`tests/fixtures/`), roda o script de captura e afirma dimensões
(1440×900, 390×844, 1080×2400, 1280×640), arquivos gerados, GIF < 8 MB, falha com placeholder e recusa de URL com token.
Requer `ffmpeg` e `ffprobe` no PATH.
