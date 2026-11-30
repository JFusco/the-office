import { isDeepStrictEqual } from 'node:util';
import { activeEffectId } from '../../harness/effect';
import { laneEffectKey } from '../../board/lane-effect';
import { hasStatusWriteReceipt, verifyStatusWrite, type StatusTarget } from '../../board/status-write-receipt';
import { reconcileGitHubWrite } from '../../../github/identity/write-boundary';
import type { Execute } from '../../board/project-graphql';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';

/** Identify the one final mutation across retries and settle only its own provider-correlated revision. */
export async function readFinalMove(store: Store, job: TicketJob, operation: string, target: StatusTarget, execute: Execute) {
    const key = laneEffectKey({ id: operation }, target.item), base = `harness:${job.id}:${key}`;
    const attempts = store.db.prepare(`SELECT id FROM effects WHERE id = ? OR instr(id, ?) = 1`)
        .all(base, base + ':retry-') as { id: string }[];
    const sent = attempts.map(entry => store.getEffect(entry.id))
        .filter(effect => effect && (effect.dispatchedAt || ['dispatching', 'uncertain', 'verified'].includes(effect.status)));
    if (!sent.length) return;
    const effect = sent[0]!;
    if (sent.length !== 1 || effect.id !== activeEffectId(store, base) || !['dispatching', 'uncertain', 'verified'].includes(effect.status) || !effect.dispatchedAt ||
        effect.work.kind !== 'delivery' || effect.work.projectId !== store.project.id || effect.work.id !== job.id ||
        effect.attemptId !== job.id || effect.authorization !== 'office-harness' || effect.operation !== 'github-project-status' ||
        effect.target !== `${target.project}:${target.item}` || !isDeepStrictEqual(effect.expectedState, { key }) ||
        !isDeepStrictEqual(effect.payload, { ...target, head: job.head }) || !hasStatusWriteReceipt(effect.receipt, target, effect.id))
        throw new Error('The original In review move has no unambiguous verified Status revision; it will not be resent');
    const receipt = effect.receipt;
    if (effect.status !== 'verified') {
        const settled = await reconcileGitHubWrite(store, effect.id, async saved => ({
            verified: isDeepStrictEqual(saved.receipt, receipt) && await verifyStatusWrite(store, execute, target, receipt),
            receipt,
        }));
        if (!settled || !isDeepStrictEqual(store.getEffect(effect.id)?.receipt, receipt))
            throw new Error('The original In review mutation revision remains unverified; it will not be resent');
    }
    return receipt;
}
