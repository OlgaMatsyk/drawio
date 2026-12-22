# Integration tests: Page Lock (pass 2)

Command: `cd test && npx playwright test`

Result: 15 passed, 0 failed

```

Running 15 tests using 1 worker

  ✓   1 e2e/lock-page-from-tab.spec.js:6:1 › T1: Lock page from the tab menu shows the lock icon and marks the file modified without a prompt (3.4s)
  ✓   2 e2e/lock-page-from-tab.spec.js:20:1 › T2: Unlock page asks first; Cancel keeps the lock, confirming removes the icon (3.2s)
  ✓   3 e2e/lock-persisted.spec.js:21:1 › T7: a lock is saved as locked="1" on its page and reopens locked (2.6s)
  ✓   4 e2e/lock-persisted.spec.js:38:1 › T8: a file with no locked attribute is saved without one (2.4s)
  ✓   5 e2e/lock-persisted.spec.js:53:1 › T9: unlocking a page keeps the cell-level lock of its shapes and the file lock (2.7s)
  ✓   6 e2e/lock-reaches-other-client.spec.js:4:1 › T13: a page lock change is sent as a locked attribute and applied by a second client (4.3s)
  ✓   7 e2e/locked-page-allowed.spec.js:4:1 › T4: on a locked page selection, zoom, copy and export still work and the locked rectangle is exported (2.5s)
  ✓   8 e2e/locked-page-delete-hint.spec.js:6:1 › T11: a refused double-click or Delete on a locked page shows the hint (2.6s)
  ✓   9 e2e/locked-page-tab-menu.spec.js:7:1 › T5: a locked page tab menu disables Rename and Remove, keeps Move; Duplicate gives an unlocked copy (2.9s)
  ✓  10 e2e/locked-tab-themes.spec.js:4:1 › T10 (default theme): a locked tab shows the icon and its menu offers Unlock page (2.5s)
  ✓  11 e2e/locked-tab-themes.spec.js:16:1 › T10 (simple theme): a locked tab shows the icon and its menu offers Unlock page (2.5s)
  ✓  12 e2e/locked-tab-themes.spec.js:28:1 › T10 (sketch theme): the footer page list shows the lock icon on the locked page (2.5s)
  ✓  13 e2e/locked-tab-themes.spec.js:37:1 › T10 (read-only): a locked tab shows the icon and its menu offers neither Lock nor Unlock page (3.0s)
  ✓  14 e2e/refused-edits-locked-page.spec.js:24:1 › T3: refused edits on a locked page; the same paths on the unlocked page 1 still work (2.9s)
  ✓  15 e2e/undo-locked-page.spec.js:6:1 › T6: undo on a locked page does nothing and undo on an unlocked page works (2.4s)

  15 passed (45.0s)
```
