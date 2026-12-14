import type { PatchObservation } from '../../../../src/contracts/pr-metadata';
import type { EffectWriter } from '../../../../src/contracts/write-identity';
import { botEditor } from '../../../delivery/publication/bot-editor';
import { comparePatchHistory } from '../../../delivery/publication/compare-patch-history';

/**
 * True only when a description trial's observation is the App's first edit of a never-edited description. GitHub lists
 * the original text as its own entry beside a first edit, so the shared comparison stops at `multiple-new-edits`; this
 * rule tells that one shape apart and is used by trial qualification alone. Delivery keeps refusing it until D5.
 * All of these must hold:
 * - the baseline is completely unedited: no edits, no edit time, no created entry;
 * - the comparison passed every earlier check (target, content, deletions, earlier history) and stopped at the count;
 * - the history after the dispatch has its created entry and exactly two entries;
 * - one entry is dated exactly at the pull request's creation and was made by someone other than the App (neither its
 *   login nor its numeric id is the pinned bot's);
 * - the other is the unique latest edit, strictly later than the creation, by the pinned App bot.
 * Anything else, including a pull request the App itself opened, is ambiguous with two real edits and is not this.
 */
export function isFirstAppEdit(record: PatchObservation, writer: Pick<EffectWriter, 'botId' | 'login'>): boolean {
    const before = record.before, after = record.firstRead?.after;
    if (!before || !('history' in before) || !after || !('history' in after)) return false;
    const a = before.history, b = after.history;
    if (a.edits.length || a.includesCreatedEdit || a.revision.lastEditedAt !== null) return false;
    if (comparePatchHistory(record, writer as EffectWriter) !== 'multiple-new-edits') return false;
    if (!b.includesCreatedEdit || b.edits.length !== 2) return false;
    const latest = b.edits.filter(edit => edit.id === b.revision.lastEditId);
    if (latest.length !== 1) return false;
    const [edit] = latest, original = b.edits.find(other => other.id !== edit.id)!, created = Date.parse(b.createdAt);
    return Number.isFinite(created) && Date.parse(original.editedAt) === created && Date.parse(edit.editedAt) > created &&
        original.editor?.databaseId !== writer.botId && botEditor(original.editor, writer) === 'different-editor' && botEditor(edit.editor, writer) === 'match';
}
