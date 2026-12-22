# Data Model: Self-Contained Revision History

## Diagram file (device `.drawio` file or browser-storage entry)
- `mxfile` root element; `diagram` children are the pages, unchanged by this feature.
- `revision` children of `mxfile`, placed after the `diagram` children, oldest first. Zero or more; at most 10 readable ones (FR-002).
- Other attributes and children are unchanged.

## Snapshot (`revision` element)
- `modified`: ISO-8601 date and time at which the version was replaced (FR-003).
- Text: the whole previous file compressed with the editor's XML compression, with its own `revision` children removed (FR-004). Always compressed.
- Validation on read: a snapshot that cannot be decompressed or parsed is skipped, not listed, not counted (FR-011).
- Limits: at most 10 snapshots; the compressed text of all snapshots at most 2,097,152 characters; a single version over the limit is not stored (FR-005, FR-009). Both limits are defined once, as named constants on `DrawioFile`.

## Revision list item (dialog item, in memory)
- Built by `getRevisions` for local and storage files: `modifiedDate`, `title`, `getXml(success, error)` (decompresses the snapshot or returns the current content), `getUrl(page)` (not provided for local files).
- Order: oldest first, the current content last; the dialog shows "Current" first and the rest newest first (FR-014). The "Current" row is added only when at least one readable snapshot exists.

## DrawioFile in-memory state (additions)
- `revisionCount`: number of readable snapshots, cached on load and save (NFR-002).
- `revisionOpened`: true once a device or storage file has been loaded through an open path; unset for new diagrams (FR-008, Q4).
- `revisionRemove`: set by the Remove Revision History action; consumed by the next save, which writes no `revision` children (FR-020).

## Browser-storage record
- Unchanged: `files` store (`title`, `data`), `filesInfo` store (`title`, `size`, `lastModified`, `type`). The `data` value carries the `revision` children.
