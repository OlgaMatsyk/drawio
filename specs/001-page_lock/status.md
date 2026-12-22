Status: findings
Step: Analyze
Pass: 3
Findings in spec.md: 0
Findings in plan: 1

A1 (plan.md, S4 and AC-3, FR-005): S4 refuses edits only through per-cell predicates (isCellEditable, isCellMovable, ...), which do not stop new cells from being inserted. The refusal of adding shapes from menus, library drag and drop, paste, templates and insert of a layer (FR-005, layer add) has no change in the plan, so T3 cannot pass as designed. Fix: add to S4 the refusal of insertions on the locked page (for example a guard in the add-cells and import paths of Graph.js, and the layer-add action in Actions.js), with paths.

Notes:
- Q1 to Q11 are defaults taken and stay as they are; they are not findings.
- The file-level checks (AC coverage by S and T ids, ## Tests, ## Changes paths, no NEEDS CLARIFICATION marker) pass by hand. speckit-analyze could not run: its check looked for tasks.md, which this flow does not write.

## Questions
Q1: The feature file names the code folder drawio-clean/src/main/webapp/js (also in AC-12), but the repository has src/main/webapp/js at its root and no drawio-clean folder. Which is meant?
- A) src/main/webapp/js (the repository's own folder)
- B) another folder, to be named
Default taken: A

Q2: The discovery's default for real-time collaboration (EC-8 of the feature file) is that the lock is checked on load only; the feature file expects another user to see the lock change in real time. Which is wanted?
- A) a lock made by one user reaches the other users of the file during the session
- B) the lock is checked only when the file is loaded
Default taken: A

Q3: Undo scope on a locked page (discovery Question 1): block undo for the whole file, or only for changes on the locked page?
- A) block only changes on the locked page
- B) block all undo while the current page is locked
Default taken: A

Q4: Test harness (discovery Question 2): add a Playwright check set under test/, or accept manual checks?
- A) add a Playwright harness under test/
- B) manual checks recorded as evidence
Default taken: A

Q5: Editing guard: block edits on a locked page through the per-cell editability predicates (isCellEditable, isCellMovable, isCellResizable, isCellDeletable), or by extending the graph.isEnabled wrapper as the discovery suggests?
- A) per-cell predicates for the current page; graph.isEnabled unchanged, so selection, copy and export keep working
- B) extend graph.isEnabled, which also disables selection, copy and export
Default taken: A

Q6: Unit test runner: the built-in node:test runner (no install) or mocha (a new dependency)?
- A) node:test under test/unit, run with `node --test`
- B) mocha under test/unit, installed with npm
Default taken: A

Q7: Browser test harness: Playwright under test/e2e with its own package.json, or under etc/?
- A) test/e2e with test/package.json, not part of the build
- B) etc/ next to the build scripts
Default taken: A

Q8: Real-time collaboration: send the lock as a page attribute update in DiffSync.js, like viewBox, or resend the whole page node on each lock change?
- A) page attribute update in DiffSync.js
- B) resend the whole page node
Default taken: A

Q9: Undo on a locked page: when an undo or redo step would change a locked page, refuse that step and show the hint, or remove the page's edits from the undo history when it is locked?
- A) refuse the undo or redo step and show the hint
- B) remove the page's edits from the undo history at lock time
Default taken: A

Q10: Analyze finding A1: AC-12 (from the BA task) allows no sync file, but the real-time lock propagation of EC-8 needs DiffSync.js. Is DiffSync.js allowed to change, only for the lock attribute?
- A) yes: DiffSync.js may change only to carry the page lock (FR-017 as amended)
- B) no: drop real-time propagation (Q2 becomes B) and keep AC-12 as written
Default taken: A

Q11: Analyze finding A1 (pass 2): FR-017 and AC-12 listed no test/ paths, but the plan adds a test harness (test/unit, test/e2e, test/fixtures, test/package.json). Is the test harness allowed under AC-12?
- A) yes: FR-017 allows exactly those test/ paths for the harness (Q4, Q6, Q7)
- B) no: the analyst amends AC-12; the harness is dropped and checks are manual
Default taken: A
