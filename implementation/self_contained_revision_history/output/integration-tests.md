# Integration tests: self_contained_revision_history

Command: `cd tests && npx playwright test --reporter=line` (run once, drawio clone at af68eda; Playwright from tests/node_modules, headless Chromium, web server tests/integration/serve.js)

Result: 14 passed, 0 failed

```

Running 14 tests using 2 workers

[1/14] integration/device-save.spec.js:14:1 › saving a device file keeps the replaced version as a snapshot
[2/14] integration/export-no-history.spec.js:14:1 › an export of a file with history carries no revision and the stored file keeps it
[3/14] integration/load-stored.spec.js:14:1 › a device file opened in the editor keeps its replaced version on the first save
[4/14] integration/remove-history.spec.js:14:1 › removing the revision history of a device file takes effect on the next save
[5/14] integration/restore.spec.js:14:1 › a restore of a device file loads the snapshot without writing the file
[6/14] integration/load-stored.spec.js:48:1 › a new file that was never loaded keeps no snapshot on its first save
[7/14] integration/restore.spec.js:71:1 › a restore of a browser-storage file loads the snapshot without saving it
[8/14] integration/revision-count.spec.js:14:1 › a device file shows its snapshot count in the status bar and the dialog title
[9/14] integration/revision-list.spec.js:14:1 › a device file lists its snapshot and then the current content
[10/14] integration/revision-count.spec.js:50:1 › a device file loaded with snapshots shows their count after load
[11/14] integration/revision-list.spec.js:60:1 › a browser-storage file lists its snapshot and then the current content
[12/14] integration/save-failures.spec.js:14:1 › a replaced version over the size limit is not kept and the save still succeeds
[13/14] integration/storage-save.spec.js:14:1 › saving a browser-storage file keeps the replaced version in the stored entry
[14/14] integration/save-failures.spec.js:57:1 › a browser-storage file that refuses the history is stored again without it
  14 passed (48.2s)
```
