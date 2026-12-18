import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { boardPreflightCandidate } from '../delivery/recovery/board-preflight';
import { enqueueRequest } from './requests';
import type { Store } from '../store/store';

const selection = z.strictObject({ preflight: z.string().min(1), effect: z.string().min(1), target: z.string().regex(/^[a-f0-9]{40}$/) });

/** Only an explicit operator command may select a miss. Never upgrade a queued automatic read. */
export function enqueueMissedBoard(store: Store, key: string, head: string, input: unknown) {
    const miss = selection.parse(input);
    const jobs = store.state.coordination?.jobs?.filter(j => j.key === key && j.status !== 'cancelled') ?? [];
    const [job] = jobs;
    if (jobs.length !== 1 || !job || job.head !== head || job.baseBoardPreflight || !job.boardUpdates?.some(
        u => u.status === 'uncertain' && u.uncertainEffect === miss.effect) || boardPreflightCandidate(store, job)?.id !== miss.preflight)
        throw Error('Select the exact original board preflight and uncertain Effect');
    return store.transaction(() => {
        const prior = store.state.coordination?.requests?.filter(r => r.key === key && ['queued', 'working'].includes(r.status)) ?? [];
        if (prior.length) {
            const [r] = prior;
            if (prior.length === 1 && r.action === 'reconcile-base-update' && r.head === head &&
                r.boardPreflightId === miss.preflight && isDeepStrictEqual(r.boardMiss, miss)) return r;
            throw Error('Another request already owns this delivery');
        }
        const request = enqueueRequest(store, 'reconcile-base-update', key, head, 'delivery', undefined, miss.preflight);
        request.boardMiss = miss;
        store.save();
        return request;
    });
}
