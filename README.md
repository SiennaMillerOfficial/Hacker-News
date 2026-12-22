# Hacker News: newest articles sort check

A Playwright script that opens [Hacker News "newest"](https://news.ycombinator.com/newest), collects the first 100 articles and checks that they are sorted from newest to oldest.

## How it works

1. Opens https://news.ycombinator.com/newest in Chromium.
2. Reads each article's timestamp from its age label and clicks **More** until it has 100 articles.
3. Prints the 100 timestamps with readable dates.
4. Compares each article with the one before it and prints **PASS**, or **FAIL** with the numbers of the articles that are out of order. A failure also sets the exit code to 1.

## Setup

Requires Node.js 18 or later.

```bash
git clone https://github.com/SiennaMillerOfficial/Hacker-News.git
cd Hacker-News
npm install
npx playwright install chromium
```

## Run

```bash
node index.js
```

The browser runs without a window by default. To watch it, set `HEADED=1`:

```bash
HEADED=1 node index.js          # macOS, Linux, Git Bash
```

```powershell
$env:HEADED = "1"; node index.js   # Windows PowerShell
```
