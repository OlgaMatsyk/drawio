## SU-01: open a device file with one diagram page
1. Open the editor at http://localhost:8080/index.html?dev=1 (served from src/main/webapp by tests/integration/serve.js, no build).
2. Load a device .drawio file whose only page holds one rectangle labelled "first" and no revision element.
3. Wait until the status bar shows "All changes saved".
Sources: "All changes saved": src/main/webapp/resources/dia.txt:99

## SU-02: open a browser-storage file with one diagram page
1. Open the editor at http://localhost:8080/index.html?dev=1 (served from src/main/webapp by tests/integration/serve.js, no build).
2. Open a diagram kept in browser storage whose only page holds one rectangle labelled "first" and no revision element.
3. Wait until the status bar shows "All changes saved".
Sources: "All changes saved": src/main/webapp/resources/dia.txt:99

## SU-03: device file saved twice
1. Run SU-01.
2. Change the label of the rectangle to "second".
3. Choose File > Save.
4. Change the label of the rectangle to "third".
5. Choose File > Save.
Sources: "Save": src/main/webapp/resources/dia.txt:944

## SU-04: device file near the history size limit
1. Run SU-01.
2. Replace the content of the page with a diagram of about 2,000,000 characters of compressed-free XML (one large label), so that the replaced version alone is about 2,000,000 characters.
3. Save the file twice with a small change each time so that the history holds snapshots of the large version.
Sources: 2,097,152 characters: src/main/webapp/js/diagramly/DrawioFile.js (limit constant, E-001)

## SU-05: device file with three snapshots, one unreadable
1. Run SU-03 after saving a third time, so that the stored content holds three revision elements.
2. Replace the text of the second revision element in the stored file with text that is not a compressed XML string (the test changes only the stored bytes).
Sources: unreadable snapshot: FR-011 (spec.md)
