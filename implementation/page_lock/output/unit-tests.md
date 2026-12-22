# Unit tests

Command: `node --test test/unit/` (Node 20.18.1)

Result: 20 passed, 0 failed

Last 40 lines of output:
```
  ...
# Subtest: setPageLock(page, false) asks first and unlocks only when confirmed
ok 15 - setPageLock(page, false) asks first and unlocks only when confirmed
  ---
  duration_ms: 1.622438
  ...
# Subtest: setPageLock(page, false) on decline leaves the page locked
ok 16 - setPageLock(page, false) on decline leaves the page locked
  ---
  duration_ms: 1.491522
  ...
# Subtest: a locked page that is not current shows a lock icon with the Locked name
ok 17 - a locked page that is not current shows a lock icon with the Locked name
  ---
  duration_ms: 2.648648
  ...
# Subtest: the current page shows no lock icon even when it is locked
ok 18 - the current page shows no lock icon even when it is locked
  ---
  duration_ms: 1.022425
  ...
# Subtest: an unlocked page shows no lock icon
ok 19 - an unlocked page shows no lock icon
  ---
  duration_ms: 2.659251
  ...
# Subtest: appendPageLockIcon adds the lock image to the given element
ok 20 - appendPageLockIcon adds the lock image to the given element
  ---
  duration_ms: 1.040266
  ...
1..20
# tests 20
# suites 0
# pass 20
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 430.237642
```
