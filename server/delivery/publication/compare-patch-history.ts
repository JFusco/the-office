import { isDeepStrictEqual } from 'node:util';
import type { PatchObservation, PatchSnapshot, PatchTarget } from '../../../src/contracts/pr-metadata';
import type { EffectWriter } from '../../../src/contracts/write-identity';

function sameTarget(h: PatchSnapshot, t: PatchTarget): boolean {
    return h.repository === t.repository && h.number === t.number && h.url === t.url && h.state === 'OPEN' &&
        h.base === t.base && h.branch === t.branch && h.head === t.head;
}

/** Describes the observed transition only. The provider edit carries no identifier for the initiating PATCH. */
export function comparePatchHistory(record: PatchObservation, writer: EffectWriter): string {
    const { before, firstRead, target } = record, after = firstRead?.after;
    if (!before || !('history' in before) || !after || !('history' in after)) return 'history-unavailable';
    const a = before.history, b = after.history;
    if (!sameTarget(a, target) || !sameTarget(b, target) || a.createdAt !== b.createdAt) return 'target-changed';
    if (a.contentSha256 !== target.beforeSha256 || b.contentSha256 !== target.selectedSha256) return 'content-changed';
    if (target.beforeSha256 === target.selectedSha256) return 'identical-content';
    if (!target.bodyChanged) return 'title-only';
    if (a.edits.some(e => e.deletedAt) || b.edits.some(e => e.deletedAt)) return 'deleted-edit';
    if (a.includesCreatedEdit && !b.includesCreatedEdit) return 'earlier-history-changed';
    const old = new Map(a.edits.map(e => [e.id, e])), current = new Map(b.edits.map(e => [e.id, e]));
    if (a.edits.some(e => !isDeepStrictEqual(e, current.get(e.id)))) return 'earlier-history-changed';
    const added = b.edits.filter(e => !old.has(e.id));
    if (!added.length) return 'no-new-edit';
    if (added.length !== 1) return 'multiple-new-edits';
    const [edit] = added, edited = Date.parse(edit.editedAt);
    if (b.revision.lastEditId !== edit.id || a.edits.some(e => Date.parse(e.editedAt) >= edited)) return 'ambiguous-latest-edit';
    if (!writer.botId || !edit.editor?.id || !edit.editor.type || !edit.editor.databaseId) return 'editor-unavailable';
    if (edit.editor.type !== 'Bot' || edit.editor.databaseId !== writer.botId || edit.editor.login !== writer.login) return 'different-editor';
    if (!record.invokedAt || !record.returnedAt) return 'app-edit-request-window-unknown';
    const start = Date.parse(record.invokedAt), end = Date.parse(record.returnedAt);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return 'app-edit-request-window-unknown';
    if (edited < start || edited > end) return 'app-edit-outside-local-clock-window';
    // The provider and Office clocks have no established offset. Even an apparent match cannot bind a request.
    return 'app-edit-observed-request-unproved';
}
