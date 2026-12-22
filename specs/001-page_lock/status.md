Status: clarified
Step: Clarify
Open questions: 0
Defaults taken: 4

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
