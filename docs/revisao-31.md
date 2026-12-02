# Revisão do diff (issue #31)

Escopo: `docs/capturas.md`, `docs/kit-capturas/`.

Achados corrigidos
- `og.png`: o script só gerava webp, mas o social preview do GitHub exige PNG. Adicionado `--format webp|png` + teste 1280×640 em PNG.
- `__dirname` indisponível no spec ESM: trocado por `fileURLToPath(import.meta.url)`.

Pontos aceitos
- Os projects `desktop`/`mobile` do config fazem o teste Node pular 9 casos no `mobile` (`test.skip`); ruído aceito para manter os dois projects pedidos na issue.
- `\bTODO\b` e `\bNaN\b` na checagem de placeholder podem dar falso positivo; contorno documentado: `--allow-placeholder`.
- O vídeo do Playwright não desenha cursor; documentado como limitação, sem código extra.
- Fase 3 (aplicar no site, pins, 6 heros + 3 GIFs) e exemplos `examples/*.webp|gif` fora desta entrega (dependem de projetos reais).
- Dependência única: `@playwright/test`; conversão via ffmpeg do sistema.
