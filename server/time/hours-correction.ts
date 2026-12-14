import { isDeepStrictEqual } from 'node:util';
import { executeGitHubWrite } from '../github/identity/write-boundary';
import { holdReason } from '../office/project-holds';
import type { Store } from '../store/store';
import { command } from '../workers/process';
import { githubGraphql } from './board-number-field';
import { correctionAttempted, settleHoursCorrection } from './hours-correction-readback';
import { boundHoursCorrection, exactHoursReceipt, hoursCorrectionId } from './hours-history';
import { assessHours, proofStillCurrent, readHoursBoard, type HoursProof } from './hours-proof';

export type HoursGrant = Pick<HoursProof, 'projectId' | 'entryId' | 'publicationId' | 'fingerprint'>;
export type HoursResult = { status: 'verified' | 'uncertain' | 'held'; effectId: string; reason: string };
const mutation = 'mutation($project:ID!,$item:ID!,$field:ID!,$hours:Float!){updateProjectV2ItemFieldValue(input:{projectId:$project,itemId:$item,fieldId:$field,value:{number:$hours}}){projectV2Item{id}}}';
const matches = (grant: HoursGrant, proof: HoursProof) => grant.projectId === proof.projectId && grant.entryId === proof.entryId
    && grant.publicationId === proof.publicationId && grant.fingerprint === proof.fingerprint;

/** Grant a single absolute correction for this publication. A new digest cannot buy a second dispatch. */
export async function correctHours(store: Store, grant: HoursGrant, authorized: () => boolean, execute: typeof command = command): Promise<HoursResult> {
    const effectId = hoursCorrectionId(store, grant.publicationId);
    const held: HoursResult = { status: 'held', effectId, reason: 'Hours evidence or authority changed before dispatch.' };
    const uncertain: HoursResult = { status: 'uncertain', effectId, reason: 'Hours correction needs independent read-back.' };
    if (store.project.provider !== 'github' || store.project.id !== grant.projectId) return held;
    try {
        let receipt: unknown;
        const existing = store.getEffect<HoursProof>(effectId);
        if (existing && (!matches(grant, existing.payload) || existing.status === 'rejected')) return held;
        if (!existing?.dispatchedAt) {
            if (store.state.paused || store.state.draining || !authorized()) return held;
            const proof = await assessHours(store, grant.entryId, execute);
            if (!proof || !matches(grant, proof)) return held;
            const allowed = () => !store.state.paused && !store.state.draining && !holdReason(store.project, proof.key)
                && authorized() && proofStillCurrent(store, proof);
            const admit = () => { if (!allowed()) throw new Error(held.reason); };
            const preflight = async () => {
                admit();
                const current = await assessHours(store, grant.entryId, execute).catch(() => null);
                if (!isDeepStrictEqual(current, proof)) throw new Error('Hours preflight no longer matches the approved proof.');
            };
            receipt = await executeGitHubWrite(store, {
                id: effectId, work: { projectId: proof.projectId, kind: 'reconciliation', id: `time:${proof.key}` },
                operation: 'github-hours-correction', attemptId: proof.publicationId, target: proof.key,
                authorization: `approved-hours:${proof.fingerprint}`, payload: proof,
                expectedState: { value: proof.previousValue, updatedAt: proof.fieldUpdatedAt },
                admit, preflight,
                claim: intent => {
                    if (!allowed()) return held.reason;
                    if (!boundHoursCorrection(intent, proof)) return 'Hours correction writer or payload does not match.';
                },
                dispatch: async payload => {
                    const { boardId: project, itemId: item, fieldId: field, intendedValue: hours } = payload;
                    try {
                        const result = await githubGraphql(store, execute)(mutation, { project, item, field, hours });
                        if (result?.updateProjectV2ItemFieldValue?.projectV2Item?.id !== item) throw new Error(uncertain.reason);
                        return await readHoursBoard(store, payload, execute);
                    } catch { throw new Error(uncertain.reason); }
                },
                verify: async (receipt, payload) => exactHoursReceipt(payload, receipt, store.getEffect(effectId)!.dispatchedAt),
            }, { board: proof.boardId, field: proof.fieldId, credentialCheck: preflight });
        }
        return await settleHoursCorrection(store, grant.publicationId, execute, receipt)
            ? { status: 'verified', effectId, reason: 'Exact board hours verified.' } : uncertain;
    } catch {
        return correctionAttempted(store, grant.publicationId) ? uncertain : held;
    }
}
