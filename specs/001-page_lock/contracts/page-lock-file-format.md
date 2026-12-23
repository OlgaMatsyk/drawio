# Contract: page lock in the .drawio file

Owner: drawio web app (front), src/main/webapp/js/diagramly/Pages.js and DiffSync.js.
Readers: any application that opens a .drawio file; they keep the attribute unchanged when they save it.

- A page is locked when its `diagram` element has `locked="1"`. No attribute means unlocked.
- Other values are unlocked and kept as they are.
- The attribute is independent of `<mxfile locked>` and of cell `locked` styles.
- Collaboration sends the lock as a page attribute update (S7); the value is the same string.
