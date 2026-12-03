import { isDeepStrictEqual } from 'node:util';
import { activeEffectId } from '../harness/effect';
import { laneEffectKey } from './lane-effect';
import { hasStatusWriteReceipt, type StatusTarget } from './status-write-receipt';
import { statusRevision } from '../stopped-card/status-revision';
import { reconcileGitHubWrite } from '../../github/identity/write-boundary';
import type { Execute } from './project-graphql';
import type { Store } from '../../store/store';
import type { EffectIntent, TicketJob } from '../../../src/shared';

export function registeredStatusEffect(store: Store, job: TicketJob, operation: string, target: StatusTarget, lane = 'In review') {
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
        throw new Error(`The original ${lane} move has no unambiguous verified Status revision; it will not be resent`);
    return effect;
}

/** Identify the one final mutation across retries and settle only its own provider-correlated revision. */
export async function readStatusEffect(store: Store, job: TicketJob, operation: string, target: StatusTarget, execute: Execute, beforeSettlement?: () => Promise<void>, lane = 'In review',
    recordConflict?: (saved: Readonly<EffectIntent>, live: Awaited<ReturnType<typeof statusRevision>>) => void) {
    const effect = registeredStatusEffect(store, job, operation, target, lane);
    if (!effect) return;
    const receipt = effect.receipt;
    if (effect.status !== 'verified') {
        const settled = await reconcileGitHubWrite(store, effect.id, async saved => {
            if (recordConflict && (saved.firstVerification === 'returned-false' || saved.freshReviewConflict))
                throw new Error('An independent Status read already conflicted with the original final move');
            const expected = hasStatusWriteReceipt(receipt, target, effect.id) && isDeepStrictEqual(saved.receipt, receipt) ? receipt : undefined;
            const live = await statusRevision(store, execute, target.item, target.field, expected);
            const verified = !!expected && live.option === expected.option && live.revision === expected.revision;
            if (expected && !verified) recordConflict?.(saved, live);
            if (verified && beforeSettlement) {
                await beforeSettlement();
                const current = store.getEffect(effect.id);
                if (current?.status !== 'verified' && !isDeepStrictEqual(current, saved))
                    throw new Error('The original final board intent changed during read-back');
            }
            return { verified, receipt, requireUnchangedIntent: !!recordConflict };
        });
        if (!settled || !isDeepStrictEqual(store.getEffect(effect.id)?.receipt, receipt))
            throw new Error(`The original ${lane} mutation revision remains unverified; it will not be resent`);
    }
    if (!hasStatusWriteReceipt(receipt, target, effect.id))
        throw new Error(`The original ${lane} move has no unambiguous verified Status revision; it will not be resent`);
    return receipt;
}
