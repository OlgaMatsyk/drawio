# Self-check: Page Lock

Status: complete
Pass: 3
Task: ea61d938-b8b9-455d-af8b-3922189bebd5
Code: drawio 1ab877f

Unit tests: 20 passed, 0 failed
Integration tests: 16 passed, 0 failed
Screenshots: 9
Not shown: 0

| Change | Covers | Shows | Screenshots |
|---|---|---|---|
| S1 | AC-7, AC-8, AC-9 | no visible change: reopen keeps the lock (T7), other values read as unlocked (T8), cell lock independent (T9) | - |
| S2 | AC-1, AC-2, AC-10 | tab menu of an unlocked page with Lock page; the Unlock this page? prompt with Cancel and OK | screenshots/S2-01-tab-menu-lock.png, screenshots/S2-02-unlock-prompt.png |
| S3 | AC-1, AC-2, AC-10 | lock icon on the locked non-current tab (default theme); in the simple footer page list (Page-2 with lock); in the sketch footer page list (Page-2 with lock) | screenshots/S3-01-locked-tab-icon.png, screenshots/S3-02-locked-page-footer-simple.png, screenshots/S3-03-locked-page-footer-sketch.png |
| S4 | AC-3, AC-4 | Arrange menu on a locked page: To Front, To Back, Align, Distribute, Group, Ungroup, Layout, Insert, Clear Waypoints and Autosize disabled. Rotate Shape Only by 90 Reverse is shown enabled in this picture; T3 covers rotate and autosize. Copy and export still work (T4, no picture) | screenshots/S4-01-locked-page-arrange-menu.png |
| S5 | AC-5 | tab menu of a locked page: Rename Page and Remove Page disabled, Move enabled, Unlock page offered | screenshots/S5-01-locked-tab-menu.png |
| S6 | AC-6 | hint in the status bar after a refused undo on the locked page | screenshots/S6-01-undo-refused-hint.png |
| S7 | AC-1, AC-7 | no visible change in this client: T13 checks the lock attribute in the sync output and that a second client shows the locked tab icon | - |
| S8 | AC-11 | hint in the status bar after a refused double-click on the locked page | screenshots/S8-01-locked-page-hint.png |
| S9 | AC-1, AC-2, AC-11, AC-12 | the strings Lock page, Unlock page, Unlock this page? and the hint, as they appear in S2-01, S2-02, S8-01 | (shown in the screenshots of S2 and S8) |
| S10 | AC-12 | no visible change: test harness only | - |

## Environment
- Unit tests: `node --test test/unit/` on Node 20.18.1 (output/unit-tests.md).
- Integration tests: `cd test && npx playwright test`; the config starts a static server on src/main/webapp (port 8123), with Chromium (output/integration-tests.md).
- Screenshots: `NODE_PATH=test/node_modules node implementation/page_lock/self-check-script/shots.js` (README.md next to it); the script starts its own static server on src/main/webapp (port 8124), with fixtures test/fixtures/three-pages.drawio and page-locked.drawio.
- Pass 3 re-ran everything on code 1ab877f. Screenshots were taken from scratch in this pass; the S4 picture shows Rotate enabled, which the self-review must judge.
