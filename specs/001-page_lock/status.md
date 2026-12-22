Status: findings
Step: Analyze
Pass: 2
Findings in spec.md: 1
Findings in plan: 1

- A1 (spec.md, FR-017 and AC-12): FR-017 and the BA task's AC-12 allow changes only under src/main/webapp/js and the strings resource, but Assumptions and plan.md add a test harness under test/ (test/unit, test/e2e, test/fixtures, package.json). Fix: FR-017 and the Scope section must allow test/ paths for the test harness, or the person decides to amend AC-12 with the analyst.
- A2 (plan.md, Changes and quickstart T12): the test/ paths added by "## Tests" belong to no S id, and T12 requires the diff to list only the paths of S1 to S9, so T12 fails as written. Fix: add S10 "test harness" with paths test/unit/, test/e2e/, test/fixtures/ and covers: AC-3, AC-4, AC-6, AC-7, AC-8, AC-9, AC-11, and change T12 to allow exactly those paths.

## Notes
- Q10 (DiffSync.js) is a default and is not a finding; it conflicts with AC-12's wording, so a person should look at it on PR #5.
- S7 (real-time lock sync) has no check in quickstart.md; add a T check for two-user propagation if Q2 stays A.
- speckit-analyze could not run (no .specify/ and no tasks.md); the checks were done by hand against the rules.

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

Plan pass 2 lists no new decision: Q5 to Q9 stand as plan pass 1 listed them, and Q10 is the spec default the plan follows (S7, FR-017).
