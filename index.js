// EDIT THIS FILE TO COMPLETE ASSIGNMENT QUESTION 1
const { chromium } = require("playwright");

async function sortHackerNewsArticles() {
  // launch browser
  const browser = await chromium.launch({ headless: false});
  const context = await browser.newContext();
  const page = await context.newPage();

  // go to Hacker News
  await page.goto("https://news.ycombinator.com/newest");
  const timestamps = [];

  // Collect articles until we have 100
  while (timestamps.length < 100) {

    const age = page.locator('.age');
    const count = await age.count();

    for (let i = 0; i < count; i++) {
      const title = await age.nth(i).getAttribute('title');

      if (title) {
        const unixTime = Number(title.split(' ')[1]);
        timestamps.push(unixTime);
      }
    }

    // Click "More" if we still need more articles
    if (timestamps.length < 100) {
      await Promise.all([
        page.waitForLoadState('load'),
        page.locator('a.morelink').click()
      ]);
    }
  }
  const first100 = timestamps.slice(0, 100);


   // PRINT THE ARTICLES
    console.log("\n========== First 100 Articles ==========\n");

    first100.forEach((time, index) => {
      const readableDate = new Date(time * 1000);
      console.log(
        `${index + 1}. Unix: ${time} | Date: ${readableDate}`
      );
    });
  await browser.close();
}

(async () => {
  await sortHackerNewsArticles();
})();
