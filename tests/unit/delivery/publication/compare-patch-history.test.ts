import { expect, test } from 'vitest';
import type { PatchEdit, PatchObservation, PatchSnapshot } from '../../../../src/contracts/pr-metadata';
import type { EffectWriter } from '../../../../src/contracts/write-identity';
import { comparePatchHistory } from '../../../../server/delivery/publication/compare-patch-history';

const writer = { botId: 3, login: 'office[bot]' } as EffectWriter;
const edit = (id: string, minute: number): PatchEdit => ({
    id, createdAt: `2026-11-26T12:0${minute}:00Z`, editedAt: `2026-11-26T12:0${minute}:00Z`, deletedAt: null,
    editor: { id: 'BOT', type: 'Bot', databaseId: 3, login: 'office[bot]' },
});
function evidence() {
    const old = edit('old', 0), next = edit('new', 1);
    const target = { repository: 'org/repo', number: 1, url: 'pr', base: 'main', branch: 'topic', head: 'a',
        beforeSha256: 'A', selectedSha256: 'B', bodyChanged: true };
    const snap = (contentSha256: string, edits: PatchEdit[]): PatchSnapshot => ({
        ...target, state: 'OPEN', contentSha256, createdAt: old.createdAt, includesCreatedEdit: true,
        revision: { edits: edits.length, lastEditId: edits.at(-1)!.id, lastEditedAt: edits.at(-1)!.editedAt, sha256: 'fixture' }, edits,
    });
    const before = snap('A', [old]), after = snap('B', [structuredClone(old), next]);
    const record: PatchObservation = { version: 1, target, authorship: 'unproved', before: { at: old.createdAt, history: before },
        invokedAt: old.createdAt, returnedAt: next.editedAt, firstRead: { source: 'dispatch', status: 'observed', startedAt: next.editedAt, after: { at: next.editedAt, history: after } } };
    return { record, before, after, next, compare: () => comparePatchHistory(record, writer) };
}
test('different histories, actors, scopes and clock ambiguity are retained as unproved observations', () => {
    const f = evidence();
    f.after.edits.reverse();
    expect(f.compare()).toBe('app-edit-request-window-unknown');
    delete f.record.returnedAt;
    expect(f.compare()).toBe('app-edit-request-window-unknown');
    delete f.next.editor!.databaseId;
    expect(f.compare()).toBe('editor-unavailable');
    f.next.editor = { login: 'JFusco', type: 'User', id: 'human' };
    expect(f.compare()).toBe('different-editor');
    f.after.edits[1].editor!.login = 'different';
    expect(f.compare()).toBe('earlier-history-changed');
    f.after.edits[1].deletedAt = f.next.editedAt;
    expect(f.compare()).toBe('deleted-edit');
});
test('provider timestamps with unknown precision or clock offset do not order the local request', () => {
    const f = evidence();
    f.record.invokedAt = '2026-11-26T12:01:00.250Z';
    f.record.returnedAt = '2026-11-26T12:01:00.750Z';
    expect(f.next.editedAt).toBe('2026-11-26T12:01:00Z');
    expect(f.compare()).toBe('app-edit-request-window-unknown');
    f.record.invokedAt = '2026-11-26T12:02:00.250Z';
    f.record.returnedAt = '2026-11-26T12:02:00.750Z';
    expect(f.compare()).toBe('app-edit-request-window-unknown');
    delete f.record.returnedAt;
    expect(f.compare()).toBe('app-edit-request-window-unknown');
});
test('title-only, no-op, multiple, deleted, incomplete, tied or foreign-target reads cannot qualify', () => {
    const f = evidence();
    f.after.revision.lastEditId = null;
    expect(f.compare()).toBe('ambiguous-latest-edit');
    f.after.edits.push(edit('other', 2));
    expect(f.compare()).toBe('multiple-new-edits');
    f.after.edits.splice(1);
    expect(f.compare()).toBe('no-new-edit');
    f.record.target.selectedSha256 = f.after.contentSha256 = 'A';
    expect(f.compare()).toBe('identical-content');
    f.record.target.selectedSha256 = f.after.contentSha256 = 'B';
    f.record.target.bodyChanged = false;
    expect(f.compare()).toBe('title-only');
    f.after.repository = 'foreign';
    expect(f.compare()).toBe('target-changed');
    f.record.before = { at: 'today', unavailable: 'partial page' };
    expect(f.compare()).toBe('history-unavailable');
});
