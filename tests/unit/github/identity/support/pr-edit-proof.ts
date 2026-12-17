import type { EffectIntent } from '../../../../../src/shared';
import type { PatchEdit, PatchObservation, PatchSnapshot } from '../../../../../src/contracts/pr-metadata';
import { editQualification } from '../../../../../server/github/identity/app-trial/edit-qualification';
import { TRIAL_AUTHORIZATION } from '../../../../../server/github/identity/app-trial/saved-trial';
import { SCOPED_READS } from '../../../../../server/github/identity/app-trial/scoped-read-report';
import { PR_EDIT_TRIAL_OPERATION } from '../../../../../server/github/identity/trial-grant';

export interface ProofApp { appId: number; installationId: number; botLogin: string; botId: number; repositoryId: number }
export const HUMAN = { login: 'JFusco', id: 'U_operator', type: 'User' };
export const botEditor = (app: ProofApp) => ({ login: app.botLogin.replace(/\[bot\]$/, ''), id: 'BOT_node', type: 'Bot', databaseId: app.botId });
export const entry = (id: string, minute: number, editor: PatchEdit['editor'], editedAt = `2026-11-26T12:0${minute}:00Z`): PatchEdit =>
    ({ id, createdAt: `2026-11-26T12:0${minute}:00Z`, editedAt, deletedAt: null, editor });
const CREATED = '2026-11-26T11:00:00Z';

/** One history snapshot of the bound pull request, as the patch observer saves it. */
export function snapshot(target: PatchObservation['target'], contentSha256: string, edits: PatchEdit[], includesCreatedEdit = edits.length > 0): PatchSnapshot {
    const latest = edits.length ? [...edits].sort((a, b) => Date.parse(b.editedAt) - Date.parse(a.editedAt))[0] : undefined;
    return { repository: target.repository, number: target.number, url: target.url, state: 'OPEN', base: target.base, branch: target.branch, head: target.head,
        contentSha256, createdAt: CREATED, includesCreatedEdit,
        revision: { sha256: 'f'.repeat(64), edits: edits.length, lastEditId: latest?.id ?? null, lastEditedAt: latest?.editedAt ?? null }, edits };
}

/** A first edit whose after-history contains the bot edit alone. */
export function firstEditWithoutCreation(intent: EffectIntent, app: ProofApp): void {
    const observation = intent.patchObservation!, { target } = observation;
    observation.before = { at: intent.dispatchedAt, history: snapshot(target, target.beforeSha256, []) };
    observation.firstRead!.after = {
        at: intent.verifiedAt, history: snapshot(target, target.selectedSha256, [entry('UCE_new', 1, botEditor(app))], false),
    };
}

/**
 * A verified description trial saved as `trial-pr-edit.ts` saves one: the trial adapter and authorization, a dispatch
 * observation showing exactly one new edit by the pinned bot, every App-scoped read `ok` on its receipt, and the
 * qualification recomputed from that observation. `change` adjusts the intent before the qualification is derived.
 */
export function editProof(id: string, project: { id: string; repository: string }, target: string, app: ProofApp,
    change: (intent: EffectIntent) => void = () => {}): EffectIntent {
    const number = Number(target.split('/').pop()), at = '2026-11-26T12:01:30Z';
    const patchTarget = { repository: project.repository, number, url: target, base: 'main', branch: 'scratch', head: 'a'.repeat(40),
        beforeSha256: 'A'.repeat(64), selectedSha256: 'B'.repeat(64), bodyChanged: true };
    const old = entry('UCE_old', 0, HUMAN), next = entry('UCE_new', 1, botEditor(app));
    const patchObservation: PatchObservation = { version: 1, target: patchTarget, authorship: 'unproved',
        before: { at, history: snapshot(patchTarget, patchTarget.beforeSha256, [old]) }, invokedAt: at, returnedAt: at,
        firstRead: { source: 'dispatch', startedAt: at, status: 'observed', content: { at, outcome: 'matched' },
            after: { at, history: snapshot(patchTarget, patchTarget.selectedSha256, [structuredClone(old), next]) }, comparison: 'app-edit-request-window-unknown' } };
    const intent = {
        id, work: { projectId: project.id, kind: 'pr', id: String(number) }, attemptId: id, operation: PR_EDIT_TRIAL_OPERATION, target,
        authorization: TRIAL_AUTHORIZATION, payload: {}, expectedState: {}, status: 'verified', createdAt: at, dispatchedAt: at, verifiedAt: at, error: '', elapsedMs: 0,
        receipt: { number, head: patchTarget.head, contentSha256: patchTarget.selectedSha256, openerId: 7,
            scopedReads: { principal: `app:${app.installationId}`, reads: SCOPED_READS.map(read => ({ read, outcome: 'ok' })) } },
        writer: { principal: 'app', projectId: project.id, repository: project.repository, operation: 'pr-edit', login: app.botLogin, appId: app.appId,
            installationId: app.installationId, botId: app.botId, repositoryId: app.repositoryId, grant: { kind: 'trial', entryDigest: 'c'.repeat(64) },
            binding: { adapter: PR_EDIT_TRIAL_OPERATION, target } },
        patchObservation,
    } as EffectIntent;
    change(intent);
    const qualification = editQualification(intent);
    if (qualification) intent.qualification = qualification;
    return intent;
}
