#!/usr/bin/env node
// Captura print (webp/png) e GIF/WebM de uma URL com presets fixos.
// Uso: node scripts/capture.mjs <url> --preset desktop --name hero [--out out] [--theme light|dark] [--format webp|png]
//      [--wait-for "<seletor>"] [--video] [--duration 8] [--fps 12] [--allow-placeholder]
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync, renameSync, statSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const here = dirname(fileURLToPath(import.meta.url));
export const PRESETS = JSON.parse(readFileSync(join(here, '..', 'fixtures', 'viewports.json'), 'utf8'));
export const MAX_GIF_BYTES = 8 * 1024 * 1024;
const PLACEHOLDERS = [/lorem ipsum/i, /\bundefined\b/, /\[object Object\]/, /\bNaN\b/, /\bTODO\b/];
const SENSITIVE_PARAMS = /^(token|access_token|id_token|key|api_key|apikey|secret|password|pwd|auth|session|sig|signature)$/i;

/** Recusa URLs com segredo na query string (checklist de privacidade). */
export function assertSafeUrl(url) {
  const u = new URL(url);
  for (const k of u.searchParams.keys()) {
    if (SENSITIVE_PARAMS.test(k)) throw new Error(`URL com parametro sensivel "${k}": remova antes de capturar`);
  }
  if (u.username || u.password) throw new Error('URL com credenciais embutidas');
}

/** Falha se o texto visivel tiver placeholder obvio. */
export function findPlaceholder(text) {
  const hit = PLACEHOLDERS.find((re) => re.test(text));
  return hit ? hit.source : null;
}

function ffmpeg(args) {
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: ['ignore', 'inherit', 'inherit'] });
}

/** webm -> gif (paleta em 2 passos); reduz largura/fps ate ficar < 8 MB. */
export function webmToGif(webm, gif, { fps = 12, width = 720, trimStart = 0.4 } = {}) {
  let w = width;
  let f = fps;
  for (let i = 0; i < 5; i++) {
    const vf = `fps=${f},scale=${w}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5`;
    ffmpeg(['-ss', String(trimStart), '-i', webm, '-vf', vf, '-loop', '0', gif]);
    if (statSync(gif).size < MAX_GIF_BYTES) return { width: w, fps: f };
    w = Math.round((w * 0.8) / 2) * 2;
    f = Math.max(8, f - 2);
  }
  throw new Error(`GIF acima de 8 MB mesmo reduzido: encurte a duracao (${gif})`);
}

export async function capture({
  url, preset = 'desktop', name = 'hero', out = 'out', theme = 'light', waitFor,
  video = false, duration = 8, fps = 12, allowPlaceholder = false, format = 'webp',
}) {
  if (!['webp', 'png'].includes(format)) throw new Error(`formato invalido: ${format} (webp|png)`);
  assertSafeUrl(url);
  const vp = PRESETS[preset];
  if (!vp) throw new Error(`preset desconhecido: ${preset} (${Object.keys(PRESETS).join(', ')})`);
  mkdirSync(out, { recursive: true });
  const base = `${name}-${preset}`;
  const result = { files: {} };

  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.deviceScaleFactor,
      isMobile: vp.isMobile,
      hasTouch: vp.hasTouch,
      colorScheme: theme,
      reducedMotion: 'no-preference',
      ...(video ? { recordVideo: { dir: join(out, '.video'), size: { width: vp.width, height: vp.height } } } : {}),
    });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    if (waitFor) await page.waitForSelector(waitFor, { state: 'visible' });
    await page.evaluate(() => document.fonts.ready);

    const text = await page.evaluate(() => document.body.innerText);
    const bad = findPlaceholder(text);
    if (bad && !allowPlaceholder) throw new Error(`placeholder na pagina (${bad}); corrija ou use --allow-placeholder`);

    if (video) {
      // Rolagem suave ate o fim, uma vez, dentro da duracao pedida.
      const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      const steps = Math.max(1, Math.round(duration * 10));
      for (let i = 1; i <= steps; i++) {
        await page.evaluate((y) => window.scrollTo(0, y), Math.round((total * i) / steps));
        await page.waitForTimeout(100);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
    } else {
      const img = join(out, `${base}.${format}`);
      await page.screenshot({ path: img, type: format, animations: 'disabled', caret: 'hide', ...(format === 'webp' ? { quality: 90 } : {}) });
      result.files[format] = img;
    }

    const videoHandle = page.video();
    await context.close(); // finaliza o video
    if (video) {
      const tmp = await videoHandle.path();
      const webm = join(out, `${base}.webm`);
      renameSync(tmp, webm);
      rmSync(join(out, '.video'), { recursive: true, force: true });
      const gif = join(out, `${base}.gif`);
      result.gif = webmToGif(webm, gif, { fps, width: Math.min(720, vp.width) });
      result.files.webm = webm;
      result.files.gif = gif;
    }
  } finally {
    await browser.close();
  }
  return result;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      preset: { type: 'string', default: 'desktop' },
      name: { type: 'string', default: 'hero' },
      out: { type: 'string', default: 'out' },
      theme: { type: 'string', default: 'light' },
      format: { type: 'string', default: 'webp' },
      'wait-for': { type: 'string' },
      video: { type: 'boolean', default: false },
      duration: { type: 'string', default: '8' },
      fps: { type: 'string', default: '12' },
      'allow-placeholder': { type: 'boolean', default: false },
    },
  });
  if (!positionals[0]) {
    console.error('uso: node scripts/capture.mjs <url> [--preset desktop|mobile|phone|social] [--name hero] [--video]');
    process.exit(2);
  }
  capture({
    url: positionals[0], preset: values.preset, name: values.name, out: values.out, theme: values.theme,
    waitFor: values['wait-for'], video: values.video, duration: Number(values.duration), fps: Number(values.fps),
    allowPlaceholder: values['allow-placeholder'], format: values.format,
  }).then((r) => console.log(JSON.stringify(r, null, 2)), (e) => { console.error(`erro: ${e.message}`); process.exit(1); });
}
