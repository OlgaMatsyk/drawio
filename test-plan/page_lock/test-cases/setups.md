# Shared setups

## SU-01: Open the three-page diagram

1. Open the application with the file test/fixtures/three-pages.drawio, served from src/main/webapp on port 8123 with ?dev=1.
2. Wait until the file shows three page tabs: Page-1, Page-2, Page-3.
3. Select Page-1.

Sources:
- "Page-1", "Page-2": test/fixtures/three-pages.drawio (page names)
- file opened and tabs awaited: test/e2e/support.js:29-34

## SU-02: Open the diagram with a locked page 2

1. Open the application with the file test/fixtures/page-locked.drawio, served from src/main/webapp on port 8123 with ?dev=1.
2. Wait until the file shows three page tabs.
3. Select Page-1.

Sources:
- page 2 carries locked="1": test/fixtures/page-locked.drawio (diagram element of Page-2)
- file opened and tabs awaited: test/e2e/support.js:29-34
