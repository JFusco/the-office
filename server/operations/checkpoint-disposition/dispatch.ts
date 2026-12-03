import { z } from 'zod';
import type { DailyCheckpoint, HarnessRequest } from '../../../src/shared';
import { workKey, type WorkClaim } from '../../../src/contracts/work';
import { canonicalDigest } from '../../github/identity/route-entry';
import type { Store } from '../../store/store';
import { currentAssignment } from '../../workers/assignment-context';
import { dispositionAction, instant } from './receipt';

const claimRows = (store: Store, key: string) => store.db.prepare('SELECT id,status,body FROM work_claims WHERE work_key=?').all(key) as
    { id: string; status: string; body: string }[];
const timingRows = (store: Store, key: string) => store.db.prepare(`SELECT claim_id,work_key,body FROM queue_timings
    WHERE work_key=? OR claim_id IN (SELECT id FROM work_claims WHERE work_key=?)`).all(key, key) as
    { claim_id: string; work_key: string; body: string }[];
const dispatchEvents = (store: Store, id: string, stage: string) =>
    store.retainedEventIds('work-claimed', id, `${stage} claimed by the scheduler.`);
const dispositionTiming = z.strictObject({
    stage: z.literal(dispositionAction), enqueuedAt: instant, readyAt: instant, claimedAt: instant,
    queueMs: z.number().int().nonnegative(),
});

function embeddedTiming(value: unknown): unknown[] {
    if (value === undefined) return [];
    if (!Array.isArray(value)) throw Error('The retained timing is unreadable');
    return value;
}

export function verifyNoCheckpointDispatch(store: Store, checkpoint: DailyCheckpoint) {
    const key = workKey({ projectId: store.project.id, kind: 'checkpoint', id: checkpoint.id });
    if (embeddedTiming(checkpoint.timing).length || timingRows(store, key).length || claimRows(store, key).length ||
        dispatchEvents(store, checkpoint.id, 'checkpoint').length)
        throw Error('Retained checkpoint dispatch evidence prevents disposition');
}

export function verifyDispositionDispatch(store: Store, request: HarnessRequest, applying: boolean) {
    const key = workKey({ projectId: store.project.id, kind: 'reconciliation', id: request.id });
    const embedded = embeddedTiming(request.timing);
    const rows = claimRows(store, key), timings = timingRows(store, key);
    const events = dispatchEvents(store, request.id, dispositionAction);
    if (!applying) {
        if (rows.length || timings.length || events.length || embedded.length)
            throw Error('This disposition already has dispatch evidence and cannot claim again');
        return;
    }
    const current = currentAssignment(), claim = current?.claim;
    if (request.status !== 'working' || current?.lane !== 'operations' || claim?.lane !== 'operations' ||
        !claim || workKey(claim.work) !== key || claim.stage !== dispositionAction ||
        rows.length !== 1 || rows[0].id !== claim.id || rows[0].status !== 'running')
        throw Error('A single current scheduler claim bound to this request is required');
    verifyOwnAdmission(store, 'claim', claim.id, claim.claimedAt);
    const saved = JSON.parse(rows[0].body) as WorkClaim;
    const timing = dispositionTiming.safeParse(embedded.length === 1 ? embedded[0] : undefined);
    if (canonicalDigest(saved) !== canonicalDigest(claim) || events.length !== 1 || events[0] !== current.dispatchEventId ||
        timings.length !== 1 || timings[0].claim_id !== claim.id || timings[0].work_key !== key ||
        !timing.success || timing.data.claimedAt < claim.claimedAt ||
        canonicalDigest(JSON.parse(timings[0].body)) !== canonicalDigest(timing.data))
        throw Error('The current disposition claim, timing and event do not agree');
    return claim;
}

export function verifyOwnAdmission(store: Store, kind: 'request' | 'claim', id: string, at: string) {
    const rows = store.db.prepare('SELECT at FROM admissions WHERE kind=? AND ref=?').all(kind, id);
    if (rows.length !== 1 || rows[0].at !== at)
        throw Error(`The disposition's own ${kind} admission is missing or ambiguous`);
}
