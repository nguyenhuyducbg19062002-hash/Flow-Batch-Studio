const C = require('./common'); const { wait } = C;
(async () => {
  const [base, out] = process.argv.slice(2);
  const { browser, page, shot, step, api, nav } = await C.open(base, out);
  await step('project', async () => { await nav('Phim'); await wait(1000); await shot('07-project');
    await page.evaluate(() => document.querySelector('main').scrollTo(0, 99999)); await wait(400); await shot('07b-project-bottom'); });
  await step('images-before', async () => { await nav('Tạo ảnh'); await wait(1500); await shot('08-images-start'); });
  await step('paste', async () => { await page.click('text=Dán prompt'); await wait(500);
    await page.fill('.card textarea', 'CHAR-CLARA-3: Professional photorealistic character reference of Clara in a winter coat...\nLOC-9 | Wide establishing shot of a small-town diner at night, neon sign...');
    await shot('09-paste-dialog', '.fixed .card'); await page.click('.fixed .card button:has-text("Hủy")'); await wait(300); });
  await step('videos-before', async () => { await nav('Tạo video'); await wait(1500); await shot('10-videos-start'); });
  await step('manual', async () => { await nav('Tự làm trên Flow'); await wait(2500); await shot('11-manual'); });
  await step('settings', async () => { await nav('Cài đặt'); await wait(1200); await shot('12-settings'); });
  await browser.close();
})();
