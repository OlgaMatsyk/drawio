# Unit tests: Page Lock (pass 2)

Command: `node --test test/unit/`

Result: 20 passed, 0 failed

```
  ...
# Subtest: setPageLock(page, false) asks first and unlocks only when confirmed
ok 15 - setPageLock(page, false) asks first and unlocks only when confirmed
  ---
  duration_ms: 1.344473
  ...
# Subtest: setPageLock(page, false) on decline leaves the page locked
ok 16 - setPageLock(page, false) on decline leaves the page locked
  ---
  duration_ms: 0.904291
  ...
# Subtest: a locked page that is not current shows a lock icon with the Locked name
ok 17 - a locked page that is not current shows a lock icon with the Locked name
  ---
  duration_ms: 1.43392
  ...
# Subtest: the current page shows no lock icon even when it is locked
ok 18 - the current page shows no lock icon even when it is locked
  ---
  duration_ms: 0.984254
  ...
# Subtest: an unlocked page shows no lock icon
ok 19 - an unlocked page shows no lock icon
  ---
  duration_ms: 2.100329
  ...
# Subtest: appendPageLockIcon adds the lock image to the given element
ok 20 - appendPageLockIcon adds the lock image to the given element
  ---
  duration_ms: 1.341747
  ...
1..20
# tests 20
# suites 0
# pass 20
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 294.241721
```
