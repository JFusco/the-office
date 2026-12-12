import { isDeepStrictEqual } from 'node:util';
import type { PatchObservation, PatchSnapshot, PatchTarget } from '../../../src/contracts/pr-metadata';
import type { EffectWriter } from '../../../src/contracts/write-identity';
import { restLogin } from '../../github/pr-observation-shape';

export function matchesPatchTarget(h: Pick<PatchSnapshot, 'repository' | 'number' | 'url' | 'state' | 'base' | 'branch' | 'head'>, t: PatchTarget): boolean {
    return h.repository === t.repository && h.number === t.number && h.url === t.url && h.state === 'OPEN' &&
        h.base === t.base && h.branch === t.branch && h.head === t.head;
}

/** Describes the observed transition only. The provider edit carries no identifier for the initiating PATCH. */
export function comparePatchHistory(record: PatchObservation, writer: EffectWriter): string {
    const { before, firstRead, target } = record, after = firstRead?.after;
    if (!before || !('history' in before) || !after || !('history' in after)) return 'history-unavailable';
    const a = before.history, b = after.history;
    if (!matchesPatchTarget(a, target) || !matchesPatchTarget(b, target) || a.createdAt !== b.createdAt) return 'target-changed';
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
    const editor = edit.editor;
    if (editor?.type && editor.type !== 'Bot') return 'different-editor';
    if (!writer.botId || !editor?.type || typeof editor.id !== 'string' || !editor.id || typeof editor.login !== 'string' || !editor.login ||
        !(typeof editor.databaseId === 'number' && editor.databaseId > 0)) return 'editor-unavailable';
    // GraphQL gives a bot's login bare and REST adds `[bot]`; the pinned writer login is the REST form. The numeric id decides first.
    if (editor.databaseId !== writer.botId || restLogin({ __typename: editor.type, login: editor.login }, 'description editor') !== writer.login)
        return 'different-editor';
    // No bound on provider clock offset or edit timestamp precision establishes an ordering with the local request.
    return 'app-edit-request-window-unknown';
}
