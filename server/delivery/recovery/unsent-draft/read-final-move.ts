import { isDeepStrictEqual } from 'node:util';
import { activeEffectId } from '../../harness/effect';
import { laneEffectKey } from '../../board/lane-effect';
import { hasStatusWriteReceipt, type StatusTarget } from '../../board/status-write-receipt';
import { statusRevision } from '../../stopped-card/status-revision';
import { verifiedDraftPush } from './published-refs';
import { reconcileGitHubWrite } from '../../../github/identity/write-boundary';
import type { Execute } from '../../board/project-graphql';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';

/** Identify the one final mutation across retries and settle only its own provider-correlated revision. */
export async function readFinalMove(store: Store, job: TicketJob, operation: string, target: StatusTarget, execute: Execute, beforeSettlement?: () => Promise<void>) {
    const key = laneEffectKey({ id: operation }, target.item), base = `harness:${job.id}:${key}`;
    const attempts = store.db.prepare(`SELECT id FROM effects WHERE id = ? OR instr(id, ?) = 1`)
        .all(base, base + ':retry-') as { id: string }[];
    const sent = attempts.map(entry => store.getEffect(entry.id))
        .filter(effect => effect && (effect.dispatchedAt || ['dispatching', 'uncertain', 'verified'].includes(effect.status)));
    if (!sent.length) return;
    const effect = sent[0]!;
    if (sent.length !== 1 || effect.id !== activeEffectId(store, base) || !['dispatching', 'uncertain', 'verified'].includes(effect.status) || !effect.dispatchedAt ||
        (effect.status !== 'verified' && !!effect.verifiedAt) || effect.work.kind !== 'delivery' || effect.work.projectId !== store.project.id || effect.work.id !== job.id ||
        effect.attemptId !== job.id || effect.authorization !== 'office-harness' || effect.operation !== 'github-project-status' ||
        effect.target !== `${target.project}:${target.item}` || !isDeepStrictEqual(effect.expectedState, { key }) ||
        !isDeepStrictEqual(effect.payload, { ...target, head: job.head }))
        throw new Error('The original In review move has no unambiguous verified Status revision; it will not be resent');
    const receipt = effect.receipt;
    if (effect.status !== 'verified') {
        const settled = await reconcileGitHubWrite(store, effect.id, async saved => {
            const live = await statusRevision(store, execute, target.item, target.field);
            const verified = isDeepStrictEqual(saved.receipt, receipt) && hasStatusWriteReceipt(receipt, target, effect.id) &&
                live.option === target.option && live.revision === receipt.revision;
            if (verified && beforeSettlement) {
                await beforeSettlement();
                const current = store.getEffect(effect.id);
                if (current?.status !== 'verified' && !isDeepStrictEqual(current, saved))
                    throw new Error('The original final board intent changed during read-back');
            }
            return { verified, receipt };
        });
        if (!settled || !isDeepStrictEqual(store.getEffect(effect.id)?.receipt, receipt))
            throw new Error('The original In review mutation revision remains unverified; it will not be resent');
    }
    if (!hasStatusWriteReceipt(receipt, target, effect.id))
        throw new Error('The original In review move has no unambiguous verified Status revision; it will not be resent');
    return receipt;
}

/** An interrupted process may have saved the mutation reply but no failure marker. Settle only the original Effect. */
export async function settleAttemptedReviewMove(store: Store, job: TicketJob, execute: Execute) {
    const saved = job.unsentDraftRecovery, route = saved?.card.route;
    if (!saved?.push || !route || saved.completedAt || !['blocked', 'interrupted'].includes(job.status)) return false;
    const operation = `draft:${saved.input.head}:in-review`;
    const key = laneEffectKey({ id: operation }, route.item);
    const effect = store.getEffect(activeEffectId(store, `harness:${job.id}:${key}`));
    if (!effect?.dispatchedAt) return false;
    const option = (effect.payload as Partial<StatusTarget>)?.option;
    if (saved.input.job !== job.id || saved.input.head !== job.head || saved.input.pr !== job.pr ||
        saved.project !== store.project.id || saved.repository !== store.project.repository || saved.branch !== job.branch ||
        !option || typeof option !== 'string') throw new Error('The registered review move changed identity');
    verifiedDraftPush(store, job);
    await readFinalMove(store, job, operation, { project: route.project, item: route.item, field: route.field, option }, execute);
    return true;
}
