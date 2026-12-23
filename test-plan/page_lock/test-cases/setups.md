# Shared setups

## SU-01: Open the three-page diagram with no locked page
1. Open test/fixtures/three-pages.drawio in headless Chromium at /index.html?dev=1, window 1280x800.
2. Wait until three pages are shown: Page-1, Page-2, Page-3, none locked.
Sources:
- test/e2e/support.js:29-34 (openFile)
- test/e2e/locked-tab-themes.spec.js:6 (theme kennedy)

## SU-02: Open the three-page diagram with Page-2 locked
1. Open test/fixtures/page-locked.drawio in headless Chromium at /index.html?dev=1, window 1280x800.
2. Wait until three pages are shown; Page-2 is locked (diagram element locked="1"), Page-1 and Page-3 are not.
Sources:
- test/e2e/support.js:29-34 (openFile)
- test/fixtures/page-locked.drawio (diagram element of Page-2 has locked="1")
