import type { EffectIntent } from '../../../../src/shared';
import type { WriteQualification } from '../../../../src/contracts/write-identity';
import { botEditor } from '../../../delivery/publication/bot-editor';
import { comparePatchHistory } from '../../../delivery/publication/compare-patch-history';
import { PR_EDIT_TRIAL_OPERATION } from '../trial-grant';
import { isFirstAppEdit } from './first-edit';
import { TRIAL_AUTHORIZATION } from './saved-trial';

/**
 * The actor-bearing evidence a description trial earns, or undefined. Only the trial command's own dispatched PATCH
 * qualifies, from the observation its dispatch made: a first read reserved by the dispatch (never by reconciliation),
 * observed with matched content, whose recomputed comparison shows exactly one new edit by the pinned App bot (or its
 * first edit of a never-edited description, `first-edit.ts`). The canonical receipt must identify a different opener.
 * Returns the edit's id, the bot's numeric id and the pinned REST login. Verification and promotion use the same rule.
 */
export function editQualification(intent: Readonly<EffectIntent> | undefined): WriteQualification | undefined {
    const writer = intent?.writer, observation = intent?.patchObservation, first = observation?.firstRead;
    if (!intent || !writer || !observation || !first) return;
    if (intent.operation !== PR_EDIT_TRIAL_OPERATION || writer.binding.adapter !== PR_EDIT_TRIAL_OPERATION || intent.authorization !== TRIAL_AUTHORIZATION ||
        writer.principal !== 'app' || writer.grant.kind !== 'trial' || writer.operation !== 'pr-edit' || !writer.botId ||
        intent.target !== writer.binding.target || observation.target.url !== intent.target || !intent.dispatchedAt ||
        first.source !== 'dispatch' || first.status !== 'observed' || first.content?.outcome !== 'matched') return;
    const openerId = (intent.receipt as { openerId?: number } | null)?.openerId;
    if (typeof openerId !== 'number' || !Number.isSafeInteger(openerId) || openerId <= 0 || openerId === writer.botId) return;
    const { before } = observation, { after } = first;
    if (!before || !('history' in before) || !after || !('history' in after)) return;
    let transition: string;
    if (before.history.edits.length > 0) {
        if (comparePatchHistory(observation, writer) !== 'app-edit-request-window-unknown') return;
        transition = 'pull request description edited';
    } else {
        if (!isFirstAppEdit(observation, writer)) return;
        transition = 'pull request description first edited';
    }
    const edit = after.history.edits.find(entry => entry.id === after.history.revision.lastEditId);
    if (!edit?.editor || botEditor(edit.editor, writer) !== 'match') return;
    return { record: edit.id, target: intent.target, transition, actor: { login: writer.login, id: edit.editor.databaseId! }, observedAt: after.at };
}
