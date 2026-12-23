# Contract: snapshot entry in a stored diagram file

Owner: the draw.io web app, `src/main/webapp/js/diagramly/DrawioFile.js` (the writers in `LocalFile.js` and `StorageFile.js` and the readers in `DrawioFile.js` use this one definition).

Readers: the web app (revision list, count, recovery) and any older app version, which ignores an element it does not know (FR-004).

```
<mxfile ...>
  <diagram ...> ... </diagram>            pages, unchanged
  <revision modified="2026-12-22T19:10:00.000Z">{compressed text}</revision>
  <revision modified="...">{compressed text}</revision>
</mxfile>
```

- Element `revision` is a child of `mxfile`, placed after the `diagram` children.
- Attribute `modified`: ISO-8601 time, the moment the version was replaced.
- Text: the whole previous `mxfile` as XML, compressed with the editor's existing compression (`Graph.compress`), with its own `revision` children removed. Always compressed, whatever the diagram's compression setting.
- Order: oldest first.
- A reader that cannot decompress or parse an entry skips it (FR-011).
- Exports, Copy and Publish never carry these elements (FR-027).
