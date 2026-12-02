import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, existsSync, statSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
// @ts-expect-error modulo .mjs sem tipos
import { capture, assertSafeUrl, findPlaceholder, MAX_GIF_BYTES } from '../scripts/capture.mjs';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const fixture = (f: string) => pathToFileURL(resolve(__dirname, 'fixtures', f)).href;
const presets = JSON.parse(readFileSync(resolve(__dirname, '../fixtures/viewports.json'), 'utf8'));

function dims(file: string): [number, number] {
  const out = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file]).toString().trim();
  const [w, h] = out.split(',').map(Number);
  return [w, h];
}

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'desktop', 'teste de Node, roda uma vez');
});

test.describe('screenshots por preset', () => {
  const expected: Record<string, [number, number]> = {
    desktop: [1440, 900],
    mobile: [390, 844],
    phone: [1080, 2400],
    social: [1280, 640],
  };
  for (const [preset, size] of Object.entries(expected)) {
    test(`${preset} gera webp ${size.join('x')}`, async () => {
      const out = mkdtempSync(join(tmpdir(), 'kit-'));
      const r = await capture({ url: fixture('app.html'), preset, name: 'hero', out });
      expect(existsSync(r.files.webp)).toBe(true);
      expect(r.files.webp.endsWith(`hero-${preset}.webp`)).toBe(true);
      expect(dims(r.files.webp)).toEqual(size);
    });
  }
  test('presets do JSON batem com a especificacao', () => {
    for (const [p, size] of Object.entries(expected)) {
      expect(presets[p].width * presets[p].deviceScaleFactor).toBe(size[0]);
      expect(presets[p].height * presets[p].deviceScaleFactor).toBe(size[1]);
    }
  });
});

test('social em png (og.png do GitHub) tem 1280x640', async () => {
  const out = mkdtempSync(join(tmpdir(), 'kit-'));
  const r = await capture({ url: fixture('app.html'), preset: 'social', name: 'og', out, format: 'png' });
  expect(dims(r.files.png)).toEqual([1280, 640]);
});

test('video gera webm e gif < 8 MB com a largura esperada', async () => {
  const out = mkdtempSync(join(tmpdir(), 'kit-'));
  const r = await capture({ url: fixture('app.html'), preset: 'desktop', name: 'flow', out, video: true, duration: 3 });
  expect(statSync(r.files.webm).size).toBeGreaterThan(1000);
  const size = statSync(r.files.gif).size;
  expect(size).toBeGreaterThan(1000);
  expect(size).toBeLessThan(MAX_GIF_BYTES);
  const [w] = dims(r.files.gif);
  expect(w).toBeLessThanOrEqual(720);
  expect(readFileSync(r.files.gif).subarray(0, 6).toString()).toMatch(/^GIF8[79]a$/);
});

test('falha com placeholder obvio', async () => {
  const out = mkdtempSync(join(tmpdir(), 'kit-'));
  await expect(capture({ url: fixture('placeholder.html'), out })).rejects.toThrow(/placeholder/);
  expect(findPlaceholder('texto normal')).toBeNull();
  expect(findPlaceholder('valor undefined aqui')).not.toBeNull();
});

test('recusa URL com token ou credenciais', () => {
  expect(() => assertSafeUrl('https://x.test/?token=abc')).toThrow(/sensivel/);
  expect(() => assertSafeUrl('https://u:p@x.test/')).toThrow(/credenciais/);
  expect(() => assertSafeUrl('https://x.test/?page=2')).not.toThrow();
});
