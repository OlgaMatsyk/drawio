# Unit tests: Page Lock

Command: `node --test test/unit/` (Node v20.18.1), from the drawio clone root

Result: 20 passed, 0 failed

## Last 40 lines of output
```
  ...
# Subtest: setPageLock(page, false) asks first and unlocks only when confirmed
ok 15 - setPageLock(page, false) asks first and unlocks only when confirmed
  ---
  duration_ms: 1.475624
  ...
# Subtest: setPageLock(page, false) on decline leaves the page locked
ok 16 - setPageLock(page, false) on decline leaves the page locked
  ---
  duration_ms: 1.020738
  ...
# Subtest: a locked page that is not current shows a lock icon with the Locked name
ok 17 - a locked page that is not current shows a lock icon with the Locked name
  ---
  duration_ms: 1.654315
  ...
# Subtest: the current page shows no lock icon even when it is locked
ok 18 - the current page shows no lock icon even when it is locked
  ---
  duration_ms: 1.115899
  ...
# Subtest: an unlocked page shows no lock icon
ok 19 - an unlocked page shows no lock icon
  ---
  duration_ms: 2.493922
  ...
# Subtest: appendPageLockIcon adds the lock image to the given element
ok 20 - appendPageLockIcon adds the lock image to the given element
  ---
  duration_ms: 1.077622
  ...
1..20
# tests 20
# suites 0
# pass 20
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 358.070764
```
