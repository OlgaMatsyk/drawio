Status: findings
Step: Analyze
Pass: 1
Findings in spec.md: 1
Findings in plan: 5

A1 (spec.md, FR-017 and AC-12, also EC-8): FR-017 limits the change to page, editing, file-format and strings code, and AC-12 requires that no "sync" file is among the changed files, but S7 changes src/main/webapp/js/diagramly/DiffSync.js to carry the lock in real time (EC-8, Q2 default). Fix: a person decides whether the collaboration sync file is allowed; FR-017 and the AC-12 wording are then amended to name it (default: allowed, as S7 plans), or Q2 is answered B and S7 is dropped.

A2 (quickstart.md T1, AC-1): T1 checks the icon and the absence of a prompt, but not the tooltip "Locked" or that the file is marked as changed (FR-011). Fix: add both to T1 as evidence (tooltip text read from the DOM, modified flag read from the app state).

A3 (quickstart.md T7, AC-7): T7 checks the XML of the saved file, but not that the page opens locked after reopen, which AC-7 requires. Fix: add to T7 a reopen of the saved file and a read of the page lock state of page 2 through ui.pages.

A4 (quickstart.md T10, AC-10): T10 covers the editable diagram only; the read-only case, where neither "Lock page" nor "Unlock page" is shown while locked tabs keep their icon, is not checked. Fix: add a read-only diagram step to T10 with screenshot evidence.

A5 (quickstart.md T11, AC-11): T11 covers a double-click only; AC-11 also names pressing Delete on a locked page, with the hint shown once. Fix: add a Delete key press to T11 and assert the model is unchanged.

A6 (quickstart.md T4, AC-4): T4 says the output works, but not that the exported and printed output contains the locked page's shapes, which AC-4 requires. Fix: add to T4 an assertion on the content of each export output (shape count or labels of page 2).

Notes
- speckit-analyze could not run: no .specify/ folder and no constitution in this checkout; the checks above were done by hand against spec.md, plan.md and quickstart.md, with the BA task as reference.
- T3 checks "model unchanged" while AC-3 says the XML is unchanged; the XML is the stronger check and should be named.
- T12 uses git diff --check, which does not find whitespace-only added lines; a check of added lines for blank-only content would prove AC-12.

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
