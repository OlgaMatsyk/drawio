const test = require('node:test');
const assert = require('node:assert');
const { loadDiagramly, graph } = require('./load');

const ctx = loadDiagramly(['DrawioFile.js']);
const proto = ctx.DrawioFile.prototype;
const file = Object.create(proto);

const PAGES = '<mxfile host="test">\n  <diagram id="p1" name="Page-1">abc</diagram>\n</mxfile>';

function withRevisions(data, elements) {
	return proto.setRevisionElements.call(file, data, elements);
}

test('limits are defined once', () => {
	assert.strictEqual(ctx.DrawioFile.MAX_REVISIONS, 10);
	assert.strictEqual(ctx.DrawioFile.MAX_REVISION_CHARS, 2097152);
});

test('readable snapshots are listed oldest first and unreadable ones are skipped', () => {
	const first = proto.createRevisionElement.call(file, PAGES, '2026-12-22T10:00:00.000Z');
	const broken = '<revision modified="2026-12-22T10:30:00.000Z">%%%not-valid%%%</revision>';
	const second = proto.createRevisionElement.call(file, PAGES.replace('abc', 'def'), '2026-12-22T11:00:00.000Z');
	const data = withRevisions(PAGES, [first, broken, second]);

	const entries = proto.getRevisionEntries.call(file, data);

	assert.strictEqual(entries.length, 2);
	assert.strictEqual(entries[0].modified, '2026-12-22T10:00:00.000Z');
	assert.strictEqual(entries[1].modified, '2026-12-22T11:00:00.000Z');
	assert.strictEqual(entries[1].xml, PAGES.replace('abc', 'def'));
});

test('a snapshot holds the whole previous file without its own snapshots', () => {
	const older = proto.createRevisionElement.call(file, PAGES, '2026-12-22T10:00:00.000Z');
	const previous = withRevisions(PAGES.replace('abc', 'xyz'), [older]);

	const element = proto.createRevisionElement.call(file, previous, '2026-12-22T12:00:00.000Z');
	const stored = element.match(/>([^<]*)<\/revision>$/)[1];

	assert.strictEqual(graph.decompress(stored), PAGES.replace('abc', 'xyz'));
	assert.ok(element.startsWith('<revision modified="2026-12-22T12:00:00.000Z">'));
});

test('snapshots are placed after the pages and the pages stay unchanged', () => {
	const element = proto.createRevisionElement.call(file, PAGES, '2026-12-22T10:00:00.000Z');
	const data = withRevisions(PAGES, [element]);

	assert.strictEqual(data, PAGES.replace('\n</mxfile>', '\n' + element + '\n</mxfile>'));
	assert.ok(data.indexOf('<revision') > data.indexOf('</diagram>'));
});

test('without snapshots the file data keeps its bytes', () => {
	assert.strictEqual(withRevisions(PAGES, []), PAGES);
});

test('removing all snapshots restores the file without them', () => {
	const element = proto.createRevisionElement.call(file, PAGES, '2026-12-22T10:00:00.000Z');
	const data = withRevisions(PAGES, [element]);

	assert.strictEqual(withRevisions(data, []), PAGES);
});

test('trimming keeps at most the newest ten snapshots', () => {
	const entries = [];
	for (let i = 0; i < 12; i++) {
		entries.push({ modified: String(i), element: 'x'.repeat(10) });
	}

	proto.trimRevisionEntries.call(file, entries);

	assert.strictEqual(entries.length, 10);
	assert.strictEqual(entries[0].modified, '2');
	assert.strictEqual(entries[9].modified, '11');
});

test('trimming drops the oldest snapshots until the size limit holds', () => {
	const entries = [
		{ modified: 'old', element: 'x'.repeat(1000000) },
		{ modified: 'mid', element: 'x'.repeat(1000000) },
		{ modified: 'new', element: 'x'.repeat(1000000) }
	];

	proto.trimRevisionEntries.call(file, entries);

	assert.deepStrictEqual(entries.map((e) => e.modified), ['mid', 'new']);
});

test('no snapshot is added while the stored version of the file is not known', () => {
	const unknown = Object.create(proto);

	assert.strictEqual(proto.addRevisionSnapshot.call(unknown, PAGES, PAGES), PAGES);
	assert.strictEqual(unknown.revisionCount, undefined);
});

test('a save adds the replaced version as the newest snapshot and counts it', () => {
	const stored = Object.create(proto);
	stored.storedVersion = true;
	const older = proto.createRevisionElement.call(file, PAGES.replace('abc', 'old'), '2026-12-22T10:00:00.000Z');
	const previous = withRevisions(PAGES, [older]);

	const data = proto.addRevisionSnapshot.call(stored, PAGES.replace('abc', 'new'), previous);

	const entries = proto.getRevisionEntries.call(file, data);
	assert.strictEqual(entries.length, 2);
	assert.strictEqual(entries[0].xml, PAGES.replace('abc', 'old'));
	assert.strictEqual(entries[1].xml, PAGES);
	assert.strictEqual(stored.revisionCount, 2);
});

test('the snapshot count is the number of readable snapshots of the stored data', () => {
	const first = proto.createRevisionElement.call(file, PAGES, '2026-12-22T10:00:00.000Z');
	const second = proto.createRevisionElement.call(file, PAGES.replace('abc', 'def'), '2026-12-22T11:00:00.000Z');
	const counted = Object.create(proto);
	counted.isRevisionHistorySupported = () => true;
	counted.storedData = withRevisions(PAGES, [first, second]);

	assert.strictEqual(counted.getRevisionCount(), 2);
});

test('a file without revision history shows no count', () => {
	const plain = Object.create(proto);
	plain.isRevisionHistorySupported = () => false;

	assert.strictEqual(plain.getRevisionCount(), null);
});

test('a restore keeps the stored bytes as the base of the next snapshot and cancels the autosave', () => {
	const calls = [];
	const self = Object.create(proto);
	self.data = PAGES;
	self.ui = { replaceFileData: (xml) => calls.push(['replace', xml]) };
	self.clearAutosave = () => calls.push(['clear']);
	self.setModified = (value) => calls.push(['modified', value]);
	self.addUnsavedStatus = () => calls.push(['unsaved']);

	proto.restoreRevisionData.call(self, 'RESTORED');

	assert.strictEqual(self.storedData, PAGES);
	assert.deepStrictEqual(calls, [['clear'], ['replace', 'RESTORED'], ['clear'], ['modified', true], ['unsaved']]);
});

test('a save after a removal writes the file without snapshots and no snapshot is added', () => {
	const removed = Object.create(proto);
	removed.storedVersion = true;
	removed.revisionHistoryRemoved = true;
	const older = proto.createRevisionElement.call(file, PAGES.replace('abc', 'old'), '2026-12-22T10:00:00.000Z');
	const previous = withRevisions(PAGES, [older]);

	const data = proto.addRevisionSnapshot.call(removed, PAGES.replace('abc', 'new'), previous);

	assert.strictEqual(data.indexOf('<revision'), -1);
	assert.strictEqual(data, PAGES.replace('abc', 'new'));
	removed.finishRevisionHistoryRemoval();
	assert.strictEqual(removed.revisionHistoryRemoved, false);
	assert.strictEqual(removed.revisionCount, 0);
});
