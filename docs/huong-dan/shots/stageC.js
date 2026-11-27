const C = require('./common'); const { wait } = C;
(async () => {
  const [base, out] = process.argv.slice(2);
  const { browser, page, shot, step, api, nav } = await C.open(base, out);
  const scrollTo = async sel => { await page.locator(sel).first().evaluate(e => e.scrollIntoView({ block: 'start' })); await wait(500); };
  await step('images-top', async () => { await nav('Tạo ảnh'); await wait(2500); await shot('13-images-top'); });
  await step('review-grid', async () => { await scrollTo('text=/Duyệt nhanh ·/'); await page.evaluate(() => document.querySelector('main').scrollBy(0, -20)); await wait(300); await shot('14-review-grid');
    const tiles = page.locator('.grid > div.group'); await tiles.nth(2).click(); await tiles.nth(5).click(); await wait(400);
    await page.fill('input[placeholder="Ghi chú cần sửa (không bắt buộc)"]', 'mặt giống ảnh gốc hơn, nền xám trơn');
    await scrollTo('text=/Duyệt nhanh ·/'); await page.evaluate(() => document.querySelector('main').scrollBy(0, -20)); await wait(300);
    await shot('15-review-marked');
    await page.click('button:has-text("Bỏ chọn")'); await wait(300); });
  await step('zoom', async () => { const t = page.locator('.grid > div.group').nth(0); await t.hover(); await t.locator('button[title="Xem to"]').click(); await wait(1200); await shot('16-preview'); await page.mouse.click(10, 10); await wait(400); });
  await step('list', async () => { await scrollTo('text=Danh sách ảnh'); await shot('17-image-list'); });
  await step('detail', async () => { await page.fill('input[placeholder^="Tìm: số"]', 'CHAR-CLARA-2'); await wait(800);
    await page.click('button:has-text("Chi tiết")'); await wait(1500); await scrollTo('text=Danh sách ảnh'); await shot('18-image-detail'); });
  await step('sidebar-running', async () => { await nav('Phim'); await wait(1200); await shot('19-project-progress'); });
  await browser.close();
})();
