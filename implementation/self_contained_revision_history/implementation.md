# Implementation: self_contained_revision_history (pass 1)

## Changes
- S11 English strings (dia.txt): done, commit c01adbc.
- S1-S10, S12: not built in pass 1. Remaining work is listed under "Next pass".

## Tests
- Test set-up: tests/ package (node:test unit runner with a vm sandbox loader, Playwright for integration). Commit 6757789.
- Unit smoke test (DrawioFile.js loads in the sandbox): `cd tests && npm run test:unit` passes (1 test).
- Integration tests: none yet (S12 not built).

## Defaults taken from Q1-Q11
- Q1 code in src/main/webapp; Q2 every save writes a snapshot (first save of a new diagram excepted); Q3 label "Revision History"; Q4 opened flag set at open paths only; Q5 desktop isolated via web-only paths; Q6 node:test; Q7 Playwright; Q8 bundles not rebuilt; Q9 helpers on DrawioFile.prototype; Q10 exports strip revision children; Q11 tests/ folder.

## Differences from the spec
- Unit tests need an XML DOM: `@xmldom/xmldom` is a devDependency of tests/ (the plan said no install for unit tests). The run command is `node --test unit/*.test.js` from tests/ (a directory argument is not accepted by Node 20).
- S10 is a no-op: getXmlFileData shallow-clones the file node, so revision children are never written out. No code added.

## Investigation
- Leftover edits from an earlier attempt are in stash@{0} (not applied; do not build on them).

## Next pass
- Start at S1 (DrawioFile constants and snapshot helpers in DrawioFile.js, with unit tests), then S2-S9, S12 and quickstart checks T1-T18 under implementation/self_contained_revision_history/output/.
