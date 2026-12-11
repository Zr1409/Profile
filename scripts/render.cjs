// Renders the CV (PDF) and the Open Graph image (PNG) from the HTML sources in this folder.
// Usage: node scripts/render.cjs   (needs playwright-core and an installed Edge or Chrome)
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const root = path.resolve(__dirname, '..');
const url = f => 'file:///' + path.join(__dirname, f).replace(/\\/g, '/');
(async () => {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(url('og-image.html'), { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(root, 'public/images/og-image.png') });
  const cv = await browser.newPage();
  await cv.goto(url('cv.html'), { waitUntil: 'networkidle' });
  await cv.emulateMedia({ media: 'print' });
  await cv.pdf({ path: path.join(root, 'public/files/CV_TRAN_VAN_DU.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
  await browser.close();
  console.log('Rendered og-image.png and CV_TRAN_VAN_DU.pdf');
})().catch(e => { console.error(e); process.exit(1); });
