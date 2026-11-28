const puppeteer = require('puppeteer-core');
const path = require('path');

const ARTIFACTS_DIR = 'C:\\Users\\gupta\\.gemini\\antigravity\\brain\\f1a3423e-d24f-4c45-9a97-2854e9596c40';

(async () => {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Navigating to http://localhost:5175/gallery ...');
  await page.goto('http://localhost:5175/gallery', { waitUntil: 'networkidle0' });

  await new Promise(r => setTimeout(r, 1000));

  console.log('Capturing gallery grid without scene tags...');
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, 'gallery_no_scene_tags.png'),
    clip: { x: 0, y: 350, width: 1440, height: 550 }
  });

  await browser.close();
  console.log('Done!');
})();
