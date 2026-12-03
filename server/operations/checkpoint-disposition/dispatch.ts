import type { DailyCheckpoint, HarnessRequest } from '../../../src/shared';
import { workKey, type WorkClaim } from '../../../src/contracts/work';
import { canonicalDigest } from '../../github/identity/route-entry';
import type { Store } from '../../store/store';
import { currentAssignment } from '../../workers/assignment-context';
import { dispositionAction } from './receipt';

const claimRows = (store: Store, key: string) => store.db.prepare('SELECT id,status,body FROM work_claims WHERE work_key=?').all(key) as
    { id: string; status: string; body: string }[];
const timingRows = (store: Store, key: string) => store.db.prepare('SELECT claim_id,body FROM queue_timings WHERE work_key=?').all(key) as
    { claim_id: string; body: string }[];
const claimAdmission = (store: Store, id: string) => store.db.prepare("SELECT 1 FROM admissions WHERE kind='claim' AND ref=?").get(id);
const dispatchEvents = (store: Store, id: string, stage: string) =>
    store.retainedEventIds('work-claimed', id, `${stage} claimed by the scheduler.`);

export function verifyNoCheckpointDispatch(store: Store, checkpoint: DailyCheckpoint) {
    const key = workKey({ projectId: store.project.id, kind: 'checkpoint', id: checkpoint.id });
    if (checkpoint.timing?.length || timingRows(store, key).length || claimRows(store, key).length ||
        dispatchEvents(store, checkpoint.id, 'checkpoint').length)
        throw Error('Retained checkpoint dispatch evidence prevents disposition');
}

export function verifyDispositionDispatch(store: Store, request: HarnessRequest, applying: boolean) {
    const key = workKey({ projectId: store.project.id, kind: 'reconciliation', id: request.id });
    const rows = claimRows(store, key), timings = timingRows(store, key);
    const events = dispatchEvents(store, request.id, dispositionAction);
    if (!applying) {
        if (rows.length || timings.length || events.length || request.timing?.length)
            throw Error('This disposition already has dispatch evidence and cannot claim again');
        return;
    }
    const current = currentAssignment(), claim = current?.claim;
    if (request.status !== 'working' || current?.lane !== 'operations' || claim?.lane !== 'operations' ||
        !claim || workKey(claim.work) !== key || claim.stage !== dispositionAction || !claimAdmission(store, claim.id) ||
        rows.length !== 1 || rows[0].id !== claim.id || rows[0].status !== 'running')
        throw Error('A single current scheduler claim bound to this request is required');
    const saved = JSON.parse(rows[0].body) as WorkClaim;
    if (canonicalDigest(saved) !== canonicalDigest(claim) || events.length !== 1 || events[0] !== current.dispatchEventId ||
        timings.length !== 1 || timings[0].claim_id !== claim.id || request.timing?.length !== 1 ||
        canonicalDigest(JSON.parse(timings[0].body)) !== canonicalDigest(request.timing[0]))
        throw Error('The current disposition claim, timing and event do not agree');
}
