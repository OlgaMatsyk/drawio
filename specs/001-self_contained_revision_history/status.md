Status: clarified
Step: Clarify
Pass: 1
Open questions: 0
Defaults taken: 2

## Questions

Q1: The BA task names the web app as `drawio-clean/src/main/webapp`, but this repository keeps it at `src/main/webapp` (discovery Gap-1). The spec names no path; the change follows the repository's layout. Options: A) follow the repository layout, `src/main/webapp` (default); B) wait until the BA task's path is confirmed. Default taken: A

Q2: Should autosave writes create snapshots? (BA open question 1.) Options: A) every write creates a snapshot (default); B) only an explicit Save creates a snapshot; C) a minimum time between snapshots. Default taken: A

Q3: Is the casing "Revision History (N)" final? (BA open question 2.) Options: A) keep "Revision History" with the casing of the existing menu item (default); B) "Revision history (N)" in the new strings only. Default taken: A

Q4: How does the app know a diagram was opened from the device or from browser storage, for the first-save rule (FR-008)? (Discovery open question 3.) Options: A) each open path records that the diagram was opened (default); B) infer it from the file having stored content when it is constructed; C) treat every first save as a snapshot. Default taken: A

Q5: How is the desktop app kept out of the new behaviour? (Discovery open question 4.) Options: A) gate the shared update code with the desktop flag; B) keep all new behaviour in the web-only device-file and browser-storage handling and leave the shared update path untouched (default). Default taken: B
