const C = require('./common'); const { wait } = C;
(async () => {
  const [base, out] = process.argv.slice(2);
  const { browser, page, shot, step, api, nav } = await C.open(base, out);
  const scrollTo = async sel => { await page.locator(sel).first().evaluate(e => e.scrollIntoView({ block: 'start' })); await wait(500); };
  await step('detail', async () => { await nav('Tạo ảnh'); await wait(2000); await page.fill('input[placeholder^="Tìm: số"]', 'CHAR-CLARA-2'); await wait(800);
    await page.locator('tbody button:has-text("Chi tiết")').first().click(); await wait(1500); await scrollTo('text=Danh sách ảnh'); await shot('18-image-detail'); });
  await step('sidebar-running', async () => { await nav('Phim'); await wait(1200); await shot('19-project-progress'); });
  await browser.close();
})();
