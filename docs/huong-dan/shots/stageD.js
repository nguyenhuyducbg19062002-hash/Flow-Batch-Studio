const C = require('./common'); const { wait } = C;
(async () => {
  const [base, out, phase] = process.argv.slice(2);
  const { browser, page, shot, step, api, nav } = await C.open(base, out);
  const scrollTo = async sel => { await page.locator(sel).first().evaluate(e => e.scrollIntoView({ block: 'start' })); await wait(500); };
  if (phase === '1') {
    await step('videos-review', async () => { await nav('Tạo video'); await wait(4000); await shot('20-videos-top');
      await scrollTo('text=/Duyệt nhanh ·/'); await wait(3000); await shot('21-videos-review'); });
    await step('video-detail', async () => { await page.locator('tbody button:has-text("Chi tiết")').first().click(); await wait(2000); await scrollTo('text=Danh sách video'); await shot('22-video-detail'); });
  } else {
    await step('videos-done', async () => { await nav('Tạo video'); await wait(2500); await scrollTo('text=Danh sách video'); await shot('23-videos-done'); });
    await step('project-done', async () => { await nav('Phim'); await wait(1500); await shot('24-project-done'); });
    await step('settings', async () => { await nav('Cài đặt'); await wait(1200); await shot('12-settings'); });
  }
  await browser.close();
})();
