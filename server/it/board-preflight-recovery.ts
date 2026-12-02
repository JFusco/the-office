import { recoveryHeld } from './held-recovery';
import { blockedBoardId, completedBoardContinuation } from '../delivery/recovery/board-block-history';
import { restoreBlockedDecision } from '../delivery/recovery/board-block-disposition';
import { boardPreflightCandidate } from '../delivery/recovery/board-preflight';
import { enqueueRequest } from '../scheduling/requests';
import type { ITContext } from './context';

/** The existing bounded IT ledger queues only a readback, never a source worker or provider retry. */
export async function recoverBoardPreflights(context: ITContext): Promise<void> {
    const { store, offices, recover } = context;
    for (const job of store.state.coordination?.jobs || []) {
        const admitted = completedBoardContinuation(store, job), consumed = job.baseBoardPreflight?.blockedContinuation;
        const episode = admitted?.boardPreflightId ?? blockedBoardId(job);
        const writerClaim = consumed?.writerClaim ?? admitted?.boardBlockWriterClaim;
        if (episode && recoveryHeld(context, episode)) continue;
        restoreBlockedDecision(store, job, 'A hold or competing claim prevented the next scheduled stage.', 'waiting');
        if (episode && !writerClaim) {
            context.current.add(episode);
            const bound = admitted ?? store.state.coordination?.requests?.find(r => r.boardPreflightId === episode);
            if (bound && bound.action === 'reconcile-base-update' && bound.key === job.key && bound.head === job.head &&
                bound.lane === 'delivery' && ['queued', 'working'].includes(bound.status)) {
                const entry = context.it.recoveries[episode] ??= { attempts: 1, status: 'retrying', nextAt: '', detail: job.detail };
                entry.attempts = Math.max(entry.attempts, 1); entry.requestId = bound.id;
                context.followUps.push({ id: episode, owner: 'IT', detail: `The bound original board recovery is ${bound.status}; scheduler owns execution.` });
                continue;
            }
            if (consumed || bound && !['queued','working'].includes(bound.status)) {
                const entry = context.it.recoveries[episode] ??= { attempts: 1, status: 'retrying', nextAt: '', detail: job.detail };
                entry.requestId = bound?.id ?? consumed?.request;
                entry.attempts = Math.max(entry.attempts, 1);
                const failure = consumed?.refusal ?? admitted?.boardBlockRefusal ?? (bound && bound.status !== 'completed' ? bound.detail : undefined);
                if (failure) {
                    entry.status = 'needs-human'; entry.detail = failure; entry.nextAt = '';
                    context.followUps.push({ id: episode, owner: 'Morgan', detail: failure });
                }
                continue;
            }
        }
        if (['blocked', 'interrupted'].includes(job.status) && job.stage === 'update-base' && job.boardUpdates?.some(update => update.status !== 'verified'))
            for (const id of Object.keys(context.it.recoveries))
                if (id.startsWith(`board-preflight:${job.id}:`)) context.current.add(id);
        const candidate = boardPreflightCandidate(store, job), owner = candidate && offices.sessions?.forProject(store, job.key);
        if (episode && !candidate && !writerClaim) {
            context.followUps.push({ id: episode, owner: 'Morgan', detail: 'The original ownership stop needs complete matching claims, settled Effects and a clear delivery owner.' });
            continue;
        }
        if (!candidate || !owner?.complete || !owner.fresh || owner.ownership?.status !== 'clear') {
            if (episode && candidate) context.followUps.push({ id: episode, owner: 'Morgan', detail: 'The original ownership stop awaits a complete fresh clear ownership inventory.' });
            continue;
        }
        await recover(candidate.id, job.detail, async () => enqueueRequest(store, 'reconcile-base-update', job.key, candidate.head, 'delivery', undefined, candidate.id),
            `Morgan reads ${job.key}'s exact original board transition before the current update-base writer. A missing or unlanded transition stays uncertain; no write is resent.`, 'Morgan');
    }
}
