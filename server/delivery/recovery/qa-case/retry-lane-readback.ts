import { officeTime } from '../../../../src/contracts/office-time';
import { isDeepStrictEqual } from 'node:util';
import { workKey, type HarnessRequest, type TicketJob, type WorkClaim } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { readerStage } from './reader';

export const laneRefusal = 'Error: Current authorized board lane required';

/** Retry the original lane read only when its stopped scheduler claim retired before reserving or running Riley. */
export function retryCaseLaneReadback(store: Store, request: HarnessRequest, job: TicketJob) {
    const stop = request.stop, ref = { projectId: store.project.id, kind: 'reconciliation' as const, id: request.id };
    const original = (store.state.workLog || []).filter(w => w.id === request.head);
    if (request.status !== 'blocked' || request.lane !== 'delivery' || request.detail !== laneRefusal ||
        stop?.kind !== 'unclassified' || !Number.isFinite(Date.parse(stop.at)) || job.qaCaseReadback || job.status !== 'blocked' ||
        job.stage !== 'validate' || job.key !== request.key || job.head !== request.qaCaseSelection?.head || original.length !== 1 ||
        original[0].stage !== 'github-validate' || original[0].role !== 'qa' || original[0].requestId !== job.id ||
        original[0].ticket !== job.key || original[0].status !== 'completed' || original[0].executionStatus !== 'completed')
        throw new Error('The original pre-worker validation lane refusal is unverified');

    const rows = store.db.prepare('SELECT id,status,body FROM work_claims WHERE work_key=?').all(workKey(ref)) as {id:string;status:string;body:string}[];
    const claims = rows.map(row => {
        const claim: WorkClaim = JSON.parse(row.body);
        if (claim.id !== row.id || !isDeepStrictEqual(claim.work,ref) || claim.stage !== request.action ||
            claim.lane !== 'delivery' || row.status !== 'completed' || claim.status !== row.status ||
            !Number.isFinite(Date.parse(claim.claimedAt)) || !Number.isFinite(Date.parse(claim.endedAt)))
            throw new Error('The lane read has an active or unverifiable scheduler claim');
        return claim;
    });
    const ended = claims.filter(c => Date.parse(c.claimedAt) <= Date.parse(stop.at) && Date.parse(stop.at) <= Date.parse(c.endedAt));
    if (ended.length !== 1 || store.state.workLog?.some(w => w.requestId === job.id && w.stage === readerStage ||
        claims.some(c => c.id === w.claimId)) || store.db.prepare('SELECT 1 FROM effects WHERE work_key=? LIMIT 1').get(workKey(ref)))
        throw new Error('The lane refusal has prior worker activity, Effects, or no exact retired claim');
    request.status = 'queued';
    store.emit('qa-case-lane-retry', `${request.key}: retry original request ${request.id}; ${request.detail} at ${officeTime(stop.at, 'second')}, retired claim ${ended[0].id}.`, 'qa', request.key);
    return request;
}
