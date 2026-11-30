import { hasForwardReceipt } from '../../publication/conditional-push';
import { EffectUncertainError } from '../../../store/effects';
import { isDeepStrictEqual } from 'node:util';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import { reconcileGitHubWrite } from '../../../github/identity/write-boundary';
import { remoteRefs } from '../../publication/marker-publication';
import type { Execute } from '../../publication/original-git';

/** This recovery registered the original intent during its own preflight. Nothing here can prepare or dispatch it. */
export function recordedRecoveryPush(store: Store, job: TicketJob) {
    const binding = job.unsentDraftRecovery, proof = binding?.push;
    if (!binding || !proof) return;
    const effect = store.getEffect(proof.id);
    const row = store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(proof.claim) as { body: string } | undefined;
    const claim = row && JSON.parse(row.body);
    if (proof.id !== `harness:${job.id}:push:${binding.input.head}` ||
        claim?.stage !== 'draft' || claim.work.projectId !== store.project.id || claim.work.kind !== 'delivery' || claim.work.id !== job.id ||
        !effect?.dispatchedAt || !['dispatching','uncertain','verified'].includes(effect.status) ||
        effect.operation !== 'git-push' || effect.work.kind !== 'delivery' || effect.work.projectId !== store.project.id ||
        effect.work.id !== job.id || effect.attemptId !== job.id || effect.target !== binding.repository + ':' + binding.branch ||
        !isDeepStrictEqual(effect.payload, { head: binding.input.head, branch: binding.branch, ...(job.publishedTargets?.length ? {expectedOld:binding.input.published} : {}) }))
        throw new Error('The registered push has no matching dispatch; preserve the original intent');
    return effect;
}

export async function settleRecoveryPush(store: Store, job: TicketJob, execute: Execute, readHead?: () => Promise<string>) {
    const effect = recordedRecoveryPush(store, job);
    if (!effect) throw new Error('The admitted recovery has no dispatched push');
    const expected = job.unsentDraftRecovery!.input.head;
    if (job.publishedTargets?.length && !hasForwardReceipt(store,job,expected,job.unsentDraftRecovery!.input.published))
        throw new EffectUncertainError(effect.id,'The native conditional push has no correlated forward-update receipt');
    if (effect.status !== 'verified') {
        try {
            const verified = await reconcileGitHubWrite(store, effect.id, async () => {
                const head = readHead ? await readHead() : (await remoteRefs(execute, job, store.project.target)).candidate;
                return { verified: head === expected, receipt: head === expected ? { head } : null };
            });
            if (!verified) throw new Error('Original push still needs read-back; nothing was resent');
        } catch (error) {
            if (['dispatching', 'uncertain'].includes(store.getEffect(effect.id)?.status || ''))
                throw new EffectUncertainError(effect.id, String(error));
            throw error;
        }
    }
    if (!isDeepStrictEqual(store.getEffect(effect.id)?.receipt, { head: expected })) throw new Error('The verified original push receipt changed');
}
