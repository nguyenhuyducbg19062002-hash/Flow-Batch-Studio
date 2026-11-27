// Render the extension side panel with a stubbed chrome.* API (sample state, no real extension)
const path = require('path'); const url = require('url');
const [ext, out] = process.argv.slice(2);
(async () => {
  const { chromium } = require('D:/Dev/VidoraStudio/VidoraStudio/node_modules/playwright-core');
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 380, height: 760 }, deviceScaleFactor: 2, colorScheme: 'light' });
  await page.addInitScript(() => {
    const now = Date.now(), m = s => now - s * 1000;
    const state = { connected: true, email: 'ten.ban@gmail.com', attached: true,
      job: { jobId: 7, label: 'Video EP06-S1-03', kind: 'VIDEO', mode: 'BACKGROUND', step: 'Gắn ảnh @CHAR-BRAD-1 (3/4)', startedAt: m(48) },
      stats: { done: 2, failed: 0 },
      log: [
        { t: m(40), level: 'info', text: 'Video EP06-S1-03: tải lên PANEL-3, CHAR-CLARA-1' },
        { t: m(48), level: 'info', text: '▶ Video EP06-S1-03: bắt đầu' },
        { t: m(60), level: 'info', text: 'Chrome tải xong EP06-S1-02.mp4' },
        { t: m(62), level: 'ok', text: '✓ Video EP06-S1-02: xong.' },
        { t: m(250), level: 'ok', text: '✓ Video EP06-S1-01: xong.' },
        { t: m(400), level: 'info', text: 'App bắt đầu điều khiển tab Flow' },
        { t: m(405), level: 'info', text: 'Tài khoản Google trên Flow: ten.ban@gmail.com' },
        { t: m(410), level: 'ok', text: 'Đã kết nối app Flow Batch Studio' } ] };
    const ev = { addListener() {} };
    window.chrome = { runtime: { getManifest: () => ({ version: '0.4.0' }), sendMessage() {} },
      storage: { local: { get: async () => ({ bridgeState: state }) }, onChanged: ev },
      tabs: { query: async () => [{ url: 'https://labs.google/fx/vi/tools/flow/project/abc' }], onUpdated: ev, onRemoved: ev } };
  });
  await page.goto(url.pathToFileURL(path.join(ext, 'panel.html')).href); await new Promise(r => setTimeout(r, 800));
  const h = await page.evaluate(() => document.body.scrollHeight); await page.setViewportSize({ width: 380, height: h });
  await page.screenshot({ path: path.join(out, '25-extension-panel.jpg'), type: 'jpeg', quality: 85 });
  await browser.close(); console.log('ok');
})();
