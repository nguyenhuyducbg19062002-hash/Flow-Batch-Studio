const C = require('./common'); const { wait, MOVIE } = C;
(async () => {
  const [base, out] = process.argv.slice(2);
  const { browser, page, shot, step, api, nav } = await C.open(base, out);
  await step('accounts-empty', async () => { await nav('Tài khoản'); await shot('01-accounts-start'); });
  await step('add-account', async () => {
    await page.click('text=Thêm tài khoản'); await wait(400);
    await page.fill('input[name=afm-account-email]', 'studio01@gmail.com');
    await shot('02-account-dialog', 'form.card');
    await page.click('form.card button[type=submit]'); await wait(1200);
  });
  await step('add-seedance', async () => {
    await page.click('text=Thêm tài khoản'); await wait(400);
    await page.selectOption('form.card select', 'SEEDANCE_API'); await wait(300);
    await page.fill('input[name=afm-account-email]', 'seedance-1');
    await page.fill('input[name=afm-ark-key]', 'ark-xxxxxxxxxxxxxxxx');
    await shot('03-account-api-dialog', 'form.card');
    await page.click('form.card button:has-text("Hủy")'); await wait(400);
  });
  for (const e of ['may-chay-thu-1', 'may-chay-thu-2']) await api('post', '/accounts', { email: e, provider: 'FAKE', priority: 200, maxConcurrent: 3 });
  await step('projects-empty', async () => { await nav('Phim'); await shot('05-projects-empty'); });
  await step('accounts', async () => { await nav('Tài khoản'); await wait(800); await shot('04-accounts'); });
  await step('project-modal', async () => {
    await nav('Phim');
    await page.click('text=Thêm phim mới'); await wait(500);
    await page.fill('input[placeholder^="Chọn thư mục của tập"]', MOVIE); await wait(3000);
    await shot('06-project-modal', 'form.card');
    await page.$eval('form.card', f => f.scrollTop = f.scrollHeight); await wait(300);
    await shot('06b-project-modal-bottom', 'form.card');
    await page.selectOption('form.card select >> nth=0', 'FAKE');
    await page.click('form.card button[type=submit]'); await wait(5000);
  });
  const ps = await api('get', '/projects');
  console.log(JSON.stringify(ps.map ? ps.map(p => [p.project.id, p.project.name, p.total, p.imagesTotal, p.project.imageDir]) : ps));
  await browser.close();
})();
