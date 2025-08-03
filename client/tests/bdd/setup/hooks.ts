import { After, AfterAll, Before, BeforeAll, setDefaultTimeout } from '@cucumber/cucumber';
import { config } from 'dotenv';
import { type Browser, type BrowserContext, type Page, chromium } from 'playwright';

config();

let browser: Browser;
let context: BrowserContext;
export let page: Page;

// Set timeout for steps
setDefaultTimeout(100 * 1000);

const APP_URL = process.env.APP_URL || 'http://localhost:5173';

BeforeAll(async () => {
  browser = await chromium.launch({
    headless: false,
    slowMo: 100
  });
});

Before(async () => {
  context = await browser.newContext();
  page = await context.newPage();

  await page.goto(APP_URL);
});

After(async () => {
  await page.close();
  await context.close();
});

AfterAll(async () => {
  await browser.close();
});
