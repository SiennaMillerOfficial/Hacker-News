// EDIT THIS FILE TO COMPLETE ASSIGNMENT QUESTION 1
const { chromium } = require("playwright");

async function sortHackerNewsArticles() {
  // launch browser (no window by default; run with HEADED=1 to watch it)
  const browser = await chromium.launch({ headless: process.env.HEADED !== "1" });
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
        // title is the post time in UTC, e.g. "2026-12-15T10:01:00".
        // It used to be followed by the Unix time ("<date> <unix time>").
        const [isoTime, unixPart] = title.split(' ');
        const unixTime = unixPart
          ? Number(unixPart)
          : Math.floor(Date.parse(isoTime + 'Z') / 1000);
        timestamps.push(unixTime);
      }
    }

    // Click "More" if we still need more articles, and wait until the next
    // page has really loaded so the same articles are not read twice
    if (timestamps.length < 100) {
      const currentUrl = page.url();
      await Promise.all([
        page.waitForURL((url) => url.href !== currentUrl),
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

  // CHECK THE ORDER: every article must be the same age or older than the one before it
  const unreadable = first100.filter((time) => !Number.isFinite(time)).length;
  const outOfOrder = [];
  for (let i = 1; i < first100.length; i++) {
    if (first100[i] > first100[i - 1]) {
      outOfOrder.push(i + 1);
    }
  }

  if (unreadable > 0) {
    console.log(`\nFAIL: could not read the time of ${unreadable} article(s).`);
    process.exitCode = 1;
  } else if (outOfOrder.length === 0) {
    console.log("\nPASS: the first 100 articles are sorted from newest to oldest.");
  } else {
    console.log(
      `\nFAIL: ${outOfOrder.length} article(s) are newer than the one before them: #${outOfOrder.join(", #")}`
    );
    process.exitCode = 1;
  }
}

(async () => {
  await sortHackerNewsArticles();
})();
