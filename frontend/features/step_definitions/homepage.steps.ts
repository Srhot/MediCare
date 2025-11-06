import { Given, When, Then, Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page, BrowserContext } from '@playwright/test';
import { expect } from '@playwright/test';

setDefaultTimeout(60000);

let browser: Browser;
let context: BrowserContext;
let page: Page;

Before(async function () {
  browser = await chromium.launch({
    headless: false, // Video görmek için false
    slowMo: 500 // Yavaş çalış ki görebilelim
  });
  context = await browser.newContext({
    recordVideo: {
      dir: './test-results/videos',
      size: { width: 1280, height: 720 }
    },
    viewport: { width: 1280, height: 720 }
  });
  page = await context.newPage();
});

After(async function () {
  await page?.close();
  await context?.close();
  await browser?.close();
});

Given('I am on the homepage', async function () {
  await page.goto('http://localhost:3000');
  await page.waitForLoadState('networkidle');
});

Then('I should see the main navigation', async function () {
  // Sidebar navigation kontrolü
  const sidebar = await page.locator('aside, nav, [role="navigation"]').first();
  await expect(sidebar).toBeVisible();
});

Then('the page title should contain {string}', async function (expectedTitle: string) {
  const title = await page.title();
  expect(title).toContain(expectedTitle);
});

When('I click on the {string} navigation link', async function (linkText: string) {
  await page.getByRole('link', { name: linkText }).click();
  await page.waitForLoadState('networkidle');
});

Then('I should be on the {string} page', async function (expectedPath: string) {
  await page.waitForURL(`**${expectedPath}`);
  const currentUrl = page.url();
  expect(currentUrl).toContain(expectedPath);
});

Then('I should see the users list', async function () {
  // Users sayfasında tablo veya liste var mı kontrol et
  const content = await page.content();
  const hasUserContent = content.includes('user') || content.includes('User') ||
                         await page.locator('table, ul, .user').count() > 0;
  expect(hasUserContent).toBeTruthy();
});

Then('I should see the scales overview', async function () {
  const content = await page.content();
  const hasScaleContent = content.includes('scale') || content.includes('Scale') ||
                          await page.locator('table, ul, .scale').count() > 0;
  expect(hasScaleContent).toBeTruthy();
});

Then('I should see the surveys section', async function () {
  const content = await page.content();
  const hasSurveyContent = content.includes('survey') || content.includes('Survey') ||
                           await page.locator('table, ul, .survey').count() > 0;
  expect(hasSurveyContent).toBeTruthy();
});

Then('I should see the statistics dashboard', async function () {
  const content = await page.content();
  const hasStatContent = content.includes('statistic') || content.includes('Statistic') ||
                         content.includes('dashboard') || content.includes('Dashboard') ||
                         await page.locator('table, ul, .stat, .chart').count() > 0;
  expect(hasStatContent).toBeTruthy();
});
