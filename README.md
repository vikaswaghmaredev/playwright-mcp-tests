# Playwright UI Automation Tests

This repository contains TypeScript Playwright browser tests for practice and
demo sites. It contains test automation, not the source code for those sites.

## Setup and run

Requires Node.js 22 or newer.

```powershell
npm ci
npx playwright install chromium
npm test
```

List the discovered tests without running them:

```powershell
npm run test:list
```

The tests are configured in `playwright.config.ts` and run in Chromium. They
visit external demo sites, so a test can fail if a site is unavailable or its
content changes.

## Test areas

- Playwright locator strategies and accessible roles.
- Locator filtering and `data-testid` selectors.
- CSS and XPath selector exercises.
- Form validation on the AutoPlay demo page.
- Basic navigation and page-title checks.
