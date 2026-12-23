# Data Model: Page Lock

## Page (diagram element)
- Attribute `locked`: "1" means the page is locked; absent means unlocked. Any other value is read as unlocked and kept unchanged on save (AC-8 edge case).
- Read and written only through DiagramPage (Pages.js). Independent of `<mxfile locked>` and of the cell `locked` style (AC-9).
- Validation: none beyond the value check above.
- State: unlocked <-> locked, changed by Lock page and Unlock page (confirmed). Each change marks the file modified (FR-011).
