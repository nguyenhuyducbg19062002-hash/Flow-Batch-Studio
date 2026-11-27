const path = require('path');
const BS = String.fromCharCode(92);
exports.MOVIE = ['D:', 'Phim', 'KB Hà. Tập 6'].join(BS);
exports.wait = ms => new Promise(r => setTimeout(r, ms));
exports.open = async (base, out) => {
  const { chromium } = require('D:/Dev/VidoraStudio/VidoraStudio/node_modules/playwright-core');
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
  page.on('pageerror', e => console.log('PAGEERR', e.message));
  page.on('dialog', d => d.accept());
  // Mask the temp data dir: show the real install paths
  await page.route('**/api/system/info', async route => {
    const r = await route.fetch(); const b = await r.json();
    Object.assign(b, { dataDir: 'C:' + BS + 'Users' + BS + 'ten-may' + BS + 'AppData' + BS + 'Local' + BS + 'FlowBatchStudio',
      logsDir: 'C:' + BS + 'Users' + BS + 'ten-may' + BS + 'AppData' + BS + 'Local' + BS + 'FlowBatchStudio' + BS + 'logs', homeDir: 'C:' + BS + 'FlowBatchStudio' });
    await route.fulfill({ response: r, json: b });
  });
  // One sample account added automatically by the Chrome extension (no real extension connected here)
  await page.route('**/api/accounts', async route => {
    if (route.request().method() !== 'GET') return route.continue();
    const r = await route.fetch(); const b = await r.json();
    if (Array.isArray(b) && !b.some(a => a.email === 'ten.ban@gmail.com')) {
      const i = b.findIndex(a => a.provider === 'FLOW_EXTENSION');
      const fake = { ...(b[i] || {}), id: 9999, email: 'ten.ban@gmail.com', provider: 'FLOW_EXTENSION', status: 'READY', priority: 100, maxConcurrent: 2,
        notes: 'Tự thêm: hồ sơ Chrome có extension Flow Bridge đăng nhập tài khoản này', lastErrorMessage: null, lastUsedAt: null, proxy: null };
      b.splice(i + 1, 0, fake);
    }
    await route.fulfill({ response: r, json: b });
  });
  await page.route(/\/api\/projects(\/\d+)?(\?.*)?$/, async route => {
    if (route.request().method() !== 'GET') return route.continue();
    const r = await route.fetch(); const t = (await r.text()).split('"provider":"FAKE"').join('"provider":"FLOW_EXTENSION"');
    await route.fulfill({ response: r, body: t, headers: { ...r.headers(), 'content-type': 'application/json' } });
  });
  const shot = async (name, el, opts = {}) => { const o = { path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 82, ...opts };
    if (el) await page.locator(el).first().screenshot(o); else await page.screenshot(o); console.log('shot', name); };
  const step = async (n, fn) => { try { await fn(); } catch (e) { console.log('FAIL', n, e.message.split('\n')[0]); } };
  const api = (m, u, body) => page.request[m](base + '/api' + u, body !== undefined ? { data: body } : undefined).then(async r => { const t = await r.text(); try { return JSON.parse(t); } catch { return t; } });
  const nav = async label => { await page.click(`nav button[title="${label}"]`); await exports.wait(1000); await page.evaluate(() => document.querySelector('main').scrollTo(0, 0)); await exports.wait(200); };
  await page.goto(base); await exports.wait(2000);
  return { browser, page, shot, step, api, nav };
};
