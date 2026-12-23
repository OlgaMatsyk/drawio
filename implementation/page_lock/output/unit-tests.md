# Unit tests: Page Lock (pass 5, code 22a4a93)

Command: `cd test && node --test unit/`

Result: 26 passed, 0 failed

Failing tests: none

## Last 40 lines of output
```
# Subtest: setPageLock(page, false) asks first and unlocks only when confirmed
ok 21 - setPageLock(page, false) asks first and unlocks only when confirmed
  ---
  duration_ms: 1.15459
  ...
# Subtest: setPageLock(page, false) on decline leaves the page locked
ok 22 - setPageLock(page, false) on decline leaves the page locked
  ---
  duration_ms: 1.322337
  ...
# Subtest: a locked page that is not current shows a lock icon with the Locked name
ok 23 - a locked page that is not current shows a lock icon with the Locked name
  ---
  duration_ms: 2.085902
  ...
# Subtest: the current page shows no lock icon even when it is locked
ok 24 - the current page shows no lock icon even when it is locked
  ---
  duration_ms: 1.384773
  ...
# Subtest: an unlocked page shows no lock icon
ok 25 - an unlocked page shows no lock icon
  ---
  duration_ms: 2.811829
  ...
# Subtest: appendPageLockIcon adds the lock image to the given element
ok 26 - appendPageLockIcon adds the lock image to the given element
  ---
  duration_ms: 1.545532
  ...
1..26
# tests 26
# suites 0
# pass 26
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 516.619856
exit 0
```
