# Unit tests

Command: `cd tests && node --test unit/*.test.js` (drawio clone, branch self_contained_revision_history, code e1b4b6e)

Result: 15 passed, 0 failed

Failing tests: none

Last 40 lines of output:

```
  ...
# Subtest: a save adds the replaced version as the newest snapshot and counts it
ok 10 - a save adds the replaced version as the newest snapshot and counts it
  ---
  duration_ms: 2.332909
  ...
# Subtest: the snapshot count is the number of readable snapshots of the stored data
ok 11 - the snapshot count is the number of readable snapshots of the stored data
  ---
  duration_ms: 1.074903
  ...
# Subtest: a file without revision history shows no count
ok 12 - a file without revision history shows no count
  ---
  duration_ms: 0.17706
  ...
# Subtest: a restore keeps the stored bytes as the base of the next snapshot and cancels the autosave
ok 13 - a restore keeps the stored bytes as the base of the next snapshot and cancels the autosave
  ---
  duration_ms: 0.313203
  ...
# Subtest: a save after a removal writes the file without snapshots and no snapshot is added
ok 14 - a save after a removal writes the file without snapshots and no snapshot is added
  ---
  duration_ms: 0.45973
  ...
# Subtest: DrawioFile loads in the sandbox
ok 15 - DrawioFile loads in the sandbox
  ---
  duration_ms: 5.340274
  ...
1..15
# tests 15
# suites 0
# pass 15
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 143.150735
```
