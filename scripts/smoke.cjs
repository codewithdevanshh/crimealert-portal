// For a disposable local CI database only. Never target deployed services.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');

async function check() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const baseURL = 'http://localhost:4173';
  const errors = [];
  try {
    async function signIn(role, details) {
      const context = await browser.newContext({ baseURL });
      // Keep test coordinates local. The map can accept a pin without external tiles.
      await context.route('**/*', route => {
        const url = new URL(route.request().url());
        return url.origin === baseURL ? route.continue() : route.abort();
      });
      const page = await context.newPage();
      page.setDefaultTimeout(12000);
      page.on('pageerror', err => errors.push(err.message));
      page.on('dialog', dialog => dialog.accept());
      const password = randomUUID();
      const result = await context.request.post('/api/' + role + '/register', { data: { ...details, password } });
      assert.ok(result.ok(), role + ' registration failed: ' + result.status());
      await page.goto('/' + role + 'Login');
      await page.locator('[name=email]').fill(details.email || details.policeStationEmail);
      await page.locator('[name=password]').fill(password);
      await page.locator('[type=submit]').click();
      await page.waitForURL('**/' + role + 'Dashboard');
      return page;
    }
    const citizen = await signIn('citizen', { name: 'Demo', email: 'citizen@example.test', phoneNumber: 5550100 });
    await citizen.getByRole('button', { name: 'Register Complaint', exact: true }).click();
    await citizen.locator('form [name=title]').fill('Lost backpack');
    await citizen.locator('form [name=description]').fill('Fictional report for a test run');
    await citizen.getByText('Pick on Map', { exact: true }).click();
    await citizen.locator('.leaflet-container').click({ position: { x: 120, y: 130 } });
    await citizen.getByRole('button', { name: 'Save', exact: true }).click();
    await citizen.locator('[type=submit]').click();
    await citizen.waitForURL('**/citizenDashboard');
    console.log('Citizen submitted a case');
    const officer = await signIn('lawEnforcement', {
      policeStationName: 'Demo station', policeStationEmail: 'officer@example.test',
      policeStationContactNo: 5550101, sho: 'Demo', address: 'Test street'
    });
    await officer.getByText('Review complaints', { exact: true }).click();
    await officer.getByText('Lost backpack', { exact: true }).click();
    await officer.locator('select').selectOption('Solved');
    await officer.getByText('Save Status', { exact: true }).click();
    await officer.getByText('Status updated successfully.').waitFor();
    await citizen.goto('/citizen/complaints');
    await citizen.getByText('Resolved', {exact:true}).first().click();
    await citizen.getByText('Lost backpack', {exact:true}).waitFor();
    assert.deepEqual(errors, []);
    console.log('Officer resolved the case and the citizen saw the update');
  } finally {
    await browser.close();
  }
}
check().catch(error => { console.error(error); process.exitCode = 1; });
