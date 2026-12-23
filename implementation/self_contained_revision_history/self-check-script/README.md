# Self-check script: self_contained_revision_history

Takes the screenshots of the visible changes (S5, S6, S7, S8, S9) with the web app opened in headless Chromium.

## Install (once)
- In the drawio clone: `cd tests && npm install && npx playwright install --with-deps chromium` (uses tests/node_modules; no other tool).
- Node 20 is in the execution image.

## Start the application
The script starts it itself: `tests/integration/serve.js` serves `src/main/webapp` on port 8080, opened as `/index.html?dev=1`.

## Run
From the drawio clone, `tests` folder:

    ./node_modules/.bin/playwright test --config=<docs clone>/implementation/self_contained_revision_history/self-check-script/playwright.config.js <docs clone>/implementation/self_contained_revision_history/self-check-script/capture.spec.js

Use the `./node_modules/.bin/playwright` of tests/ (not `npx`, which fetches another version). Pictures are written to `../screenshots`.

## What it does
- S5/S6: saves a device file three times through LocalFile with a stub file handle, then opens the revision dialog and takes the list and the title.
- S7: saves a file three times, then runs the restore function of the revision dialog on the oldest snapshot; takes the picture before and after (no save follows).
- The file is opened in the editor (ui.fileLoaded) only after its saves: opening it before the saves shows a "Not a diagram file" error over the editor (seen in the S7 and S8 pictures of pass 1).
- S8: saves a device file twice, opens File and takes the menu with "Remove Revision History"; clicks it, takes the confirmation, saves and takes the status text ("Revision History (0)"). The popup check is written to output/S8-popup.txt.
- S9: an over-limit replaced version; takes the message.

The script holds no token, password or personal data.
