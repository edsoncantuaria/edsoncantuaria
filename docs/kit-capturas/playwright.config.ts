import { defineConfig } from '@playwright/test';

// Config do kit: os testes do proprio kit e, para uso em projetos, as mesmas
// dimensoes dos presets (fixtures/viewports.json) como projects "desktop" e "mobile".
export default defineConfig({
  testDir: './tests',
  timeout: 120_000,
  workers: 1,
  reporter: [['list']],
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true } },
  ],
});
