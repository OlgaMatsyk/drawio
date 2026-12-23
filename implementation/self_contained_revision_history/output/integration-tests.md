# Integration tests

Command: `cd tests && npx playwright test --reporter=line` (drawio clone, code e1b4b6e; serves src/main/webapp on port 8080 via tests/integration/serve.js)

Result: 15 passed, 0 failed

Failing tests: none

Last 40 lines of output:

```

Running 15 tests using 2 workers

[1/15] integration/export-no-history.spec.js:14:1 › an export of a file with history carries no revision and the stored file keeps it
[2/15] integration/device-save.spec.js:14:1 › saving a device file keeps the replaced version as a snapshot
[3/15] integration/load-stored.spec.js:14:1 › a device file opened in the editor keeps its replaced version on the first save
[4/15] integration/remove-history.spec.js:14:1 › removing the revision history of a device file takes effect on the next save
[5/15] integration/load-stored.spec.js:48:1 › a new file that was never loaded keeps no snapshot on its first save
[6/15] integration/restore-dialog.spec.js:14:1 › the Restore button of the revision dialog loads the revision without an error
[7/15] integration/restore.spec.js:14:1 › a restore of a device file loads the snapshot without writing the file
[8/15] integration/revision-count.spec.js:14:1 › a device file shows its snapshot count in the status bar and the dialog title
[9/15] integration/restore.spec.js:71:1 › a restore of a browser-storage file loads the snapshot without saving it
[10/15] integration/revision-count.spec.js:50:1 › a device file loaded with snapshots shows their count after load
[11/15] integration/revision-list.spec.js:14:1 › a device file lists its snapshot and then the current content
[12/15] integration/save-failures.spec.js:14:1 › a replaced version over the size limit is not kept and the save still succeeds
[13/15] integration/revision-list.spec.js:60:1 › a browser-storage file lists its snapshot and then the current content
[14/15] integration/save-failures.spec.js:57:1 › a browser-storage file that refuses the history is stored again without it
[15/15] integration/storage-save.spec.js:14:1 › saving a browser-storage file keeps the replaced version in the stored entry
  15 passed (38.4s)
```
