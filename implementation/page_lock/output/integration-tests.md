# Integration tests

Command: `cd test && npx playwright test` (config starts static server on src/main/webapp, port 8123; Chromium)

Result: 16 passed, 0 failed

Last 40 lines of output:
```
  ✓  16 e2e/undo-locked-page.spec.js:6:1 › T6: undo on a locked page does nothing and undo on an unlocked page works (3.1s)

  16 passed (54.4s)
```
