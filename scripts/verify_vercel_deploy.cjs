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

  const errors = [];
  page.on('pageerror', err => errors.push(`[PAGE ERROR] ${err.message}`));
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(`[CONSOLE ERROR] ${msg.text()}`);
  });

  const routes = [
    { name: 'Home', url: 'https://maitri-nu.vercel.app/' },
    { name: 'Menu', url: 'https://maitri-nu.vercel.app/menu' },
    { name: 'About', url: 'https://maitri-nu.vercel.app/about' },
    { name: 'Gallery', url: 'https://maitri-nu.vercel.app/gallery' },
    { name: 'Contact', url: 'https://maitri-nu.vercel.app/contact' },
  ];

  for (const r of routes) {
    console.log(`Checking Vercel live route: ${r.name} (${r.url})...`);
    const res = await page.goto(r.url, { waitUntil: 'networkidle2' });
    const status = res ? res.status() : 0;
    console.log(`Route ${r.name} -> HTTP ${status}`);
  }

  // Capture Home screenshot for artifact verification
  await page.goto('https://maitri-nu.vercel.app/', { waitUntil: 'networkidle2' });
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, 'live_vercel_home.png'),
    fullPage: false
  });

  console.log(`Total Errors Logged: ${errors.length}`);
  if (errors.length > 0) {
    console.log('Errors:', errors);
  }

  await browser.close();
  console.log('Live Vercel verification complete!');
})();
