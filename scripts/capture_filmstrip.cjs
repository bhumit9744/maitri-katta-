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

  console.log('Navigating to http://localhost:5175/ ...');
  await page.goto('http://localhost:5175/', { waitUntil: 'networkidle0' });

  // Scroll down to the brand film strip banner
  const banner = await page.$('.brand-film-strip-banner');
  if (banner) {
    await banner.scrollIntoView();
    await new Promise(r => setTimeout(r, 1200));

    console.log('Capturing pure photo filmstrip desktop screenshot...');
    await banner.screenshot({
      path: path.join(ARTIFACTS_DIR, 'photo_slideshow_desktop.png')
    });

    console.log('Capturing context screenshot...');
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, 'photo_slideshow_context.png')
    });
  } else {
    console.error('Banner element not found!');
  }

  // Mobile viewport
  await page.setViewport({ width: 390, height: 844, isMobile: true });
  await page.goto('http://localhost:5175/', { waitUntil: 'networkidle0' });
  const mobileBanner = await page.$('.brand-film-strip-banner');
  if (mobileBanner) {
    await mobileBanner.scrollIntoView();
    await new Promise(r => setTimeout(r, 1200));
    await mobileBanner.screenshot({
      path: path.join(ARTIFACTS_DIR, 'photo_slideshow_mobile.png')
    });
  }

  await browser.close();
  console.log('Capture complete!');
})();
