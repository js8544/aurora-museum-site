import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });
await page.goto('http://127.0.0.1:8000', { waitUntil: 'networkidle' });

const title = await page.title();
const h1 = await page.locator('h1').textContent();
const sections = await page.locator('section').count();
await page.click('#memberBtn');
const toastText = await page.locator('#toast').textContent();

await page.setViewportSize({ width: 390, height: 844 });
await page.reload({ waitUntil: 'networkidle' });
const mobileNavCount = await page.locator('nav a').count();
const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
const viewportWidth = await page.evaluate(() => window.innerWidth);

console.log(JSON.stringify({ title, h1, sections, toastText, mobileNavCount, bodyWidth, viewportWidth }, null, 2));
await browser.close();
