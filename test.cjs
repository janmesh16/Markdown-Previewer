const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('dialog', async dialog => {
    console.log('Dialog appeared:', dialog.message());
    await dialog.accept();
  });
  await page.goto('http://localhost:5175');
  
  // Test clear
  await page.click('button[title="Clear Editor"]');
  const text = await page.$eval('.editor-textarea', el => el.value);
  console.log('Text after clear:', text === '' ? 'EMPTY' : 'NOT EMPTY');
  
  // Test download
  await page._client().send('Page.setDownloadBehavior', {
    behavior: 'allow',
    downloadPath: './'
  });
  await page.click('button[title="Download .md"]');
  console.log('Download clicked');
  
  setTimeout(async () => {
    await browser.close();
  }, 2000);
})();
