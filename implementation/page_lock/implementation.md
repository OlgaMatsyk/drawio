## Blocked

Pass 1 built nothing. The specification is not ready: specs/001-page_lock/status.md says "Status: findings" (Analyze pass 4) with one open finding, A1 in plan.md. FR-004 requires the lock icon on every theme that shows page tabs, but T10 checks only the simple and sketch themes and S3 names only the Simple theme file (diagramly/Pages.js is the shared tab code for all themes).

Question for the spec owner: which fix for A1?
- A) S3 names createTabForPage in diagramly/Pages.js as the place that draws the icon, and T10 checks the icon and the tab menu in the default, simple and sketch themes (the analyze fix; default taken if the spec is re-run)
- B) keep S3 as written and narrow FR-004 to the simple and sketch themes (an analyst amendment of AC-10)
