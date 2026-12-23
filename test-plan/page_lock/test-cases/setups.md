## SU-01: Open the three-page file
1. Open the application at index.html?dev=1 (served from src/main/webapp) with test/fixtures/three-pages.drawio loaded through the file hash.
2. Wait until three page tabs are shown and select the first page.
Window: 1280 x 720 CSS pixels, English (the Playwright default viewport; test/playwright.config.js sets none).
Sources:
- test/e2e/support.js:29 (openFile: the app is opened at index.html?dev=1 with the fixture in the hash)
- test/fixtures/three-pages.drawio: three diagram elements, none with a locked attribute

## SU-02: Open the file with page 2 locked
1. Open the application at index.html?dev=1 with test/fixtures/page-locked.drawio loaded through the file hash.
2. Wait until three page tabs are shown; page 2 carries locked="1" and its tab shows the lock icon.
3. Select the first page.
Window: 1280 x 720 CSS pixels, English (the Playwright default viewport; test/playwright.config.js sets none).
Sources:
- test/e2e/support.js:29 (openFile)
- test/fixtures/page-locked.drawio: locked="1" on the second diagram element
- src/main/webapp/js/diagramly/Pages.js:117-119 (isPageLocked reads the attribute locked "1")
