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

  console.log('Navigating to http://localhost:5174/ ...');
  await page.goto('http://localhost:5174/', { waitUntil: 'networkidle0' });

  // Scroll down to the brand story section
  const banner = await page.$('.brand-film-strip-banner');
  if (banner) {
    await banner.scrollIntoView();
    // Wait a brief moment for layout/animations
    await new Promise(r => setTimeout(r, 1200));

    console.log('Capturing banner element screenshot...');
    await banner.screenshot({
      path: path.join(ARTIFACTS_DIR, 'dynamic_filmstrip_desktop.png')
    });

    console.log('Capturing full context screenshot...');
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, 'dynamic_filmstrip_context.png')
    });
  } else {
    console.error('Banner element not found!');
  }

  // Mobile viewport
  await page.setViewport({ width: 390, height: 844, isMobile: true });
  await page.goto('http://localhost:5174/', { waitUntil: 'networkidle0' });
  const mobileBanner = await page.$('.brand-film-strip-banner');
  if (mobileBanner) {
    await mobileBanner.scrollIntoView();
    await new Promise(r => setTimeout(r, 1200));
    await mobileBanner.screenshot({
      path: path.join(ARTIFACTS_DIR, 'dynamic_filmstrip_mobile.png')
    });
  }

  await browser.close();
  console.log('Capture complete!');
})();
