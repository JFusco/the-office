import { isDeepStrictEqual } from 'node:util';
import { workKey, type TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { digest } from '../../../store/readback-evidence';
import { completedResult } from '../../../workers/worker-completion';
import { incompleteDeliveryWriters } from '../../harness/delivery-authority';
import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { originalAlertClaimRows } from '../../intake/dependabot/admission-only-claim';
import { stoppedAt } from '../../stopped-card/eligible';

/** Identify a failed writer without accepting its result or adding a worker link to the historical step. */
export function supersededWriter(store: Store, job: TicketJob) {
    const step = job.steps[0], result = step?.result, card = job.stoppedCard;
    if (job.status !== 'blocked' || job.stage !== 'implement' || job.head !== '' || !job.worktree || !job.branch ||
        !/^[a-f0-9]{40}$/.test(job.candidateBase ?? '') || job.stop?.kind !== 'unclassified' || job.parked ||
        job.retry || job.steps.length !== 1 || step.stage !== 'superseded-stage-result' || step.workerId !== undefined ||
        result.outcome !== 'failed' || result.prId !== 0 || result.receipts.length || result.branch !== job.branch ||
        result.worktree !== job.worktree || !/^[a-f0-9]{40}$/.test(result.commit) || result.commit === job.candidateBase)
        throw Error('Expected one superseded implementation on the retained candidate');
    const workers = store.state.workLog ?? [], attempts = workers.filter(w => w.requestId === job.id), worker = attempts[0];
    if (attempts.length !== 1 || worker.ticket !== job.key || worker.lane !== 'delivery' || worker.role !== 'developer' ||
        worker.stage !== 'github-implement' || worker.status !== 'failed' || worker.executionStatus !== 'completed' ||
        !/^[a-f0-9-]{36}$/.test(worker.id) || !worker.claimId || !worker.sessionId ||
        workers.filter(w => w.id === worker.id || w.claimId === worker.claimId || w.sessionId === worker.sessionId).length !== 1 ||
        incompleteDeliveryWriters(store, job)[0] !== worker || originalAlertClaimRows(store, job).length !== 1)
        throw Error('A unique incomplete implementation writer is required');
    const claim = retiredStageClaim(store, job, 'implement', worker.claimId);
    const sealed = completedResult(store, worker), saved = sealed && JSON.parse(sealed.bytes.toString('utf8'));
    if (!sealed || saved?.provider !== worker.provider || saved.session !== worker.sessionId || !isDeepStrictEqual(saved.result, result) ||
        !(Date.parse(claim.claimedAt) <= Date.parse(worker.startedAt) && Date.parse(worker.startedAt) <= Date.parse(worker.endedAt) &&
            Date.parse(worker.endedAt) <= Date.parse(claim.endedAt) && Date.parse(worker.endedAt) <= Date.parse(job.stop.at)))
        throw Error('The original completed execution must match the retained result');
    if (!card?.id || card.repository !== store.project.repository || card.stage !== job.stage || card.stop !== stoppedAt(job) ||
        card.phase !== 'pending' || Object.keys(card).some(k => !['id', 'stage', 'reason', 'repository', 'stop', 'phase'].includes(k)))
        throw Error('Only the original unrouted stopped card can be withdrawn');
    const requests = store.state.coordination?.requests ?? [];
    const cards = requests.filter(r => r.action === 'reconcile-stopped-card' && (r.key === job.key || r.head === card.id));
    const request = cards[0];
    if (cards.length !== 1 || !request.id || request.status !== 'queued' || request.key !== job.key || request.head !== card.id ||
        request.lane !== 'delivery' || !(Date.parse(request.requestedAt) >= Date.parse(job.stop.at)) ||
        requests.filter(r => r.id === request.id).length !== 1 ||
        Object.keys(request).some(k => !['id', 'action', 'key', 'head', 'requestedAt', 'lane', 'status', 'detail'].includes(k)))
        throw Error('One original queued card request is required');
    const key = workKey({ projectId: store.project.id, kind: 'reconciliation', id: request.id });
    const admissions = store.db.prepare("SELECT at FROM admissions WHERE kind='request' AND ref=?").all(request.id);
    if (admissions.length !== 1 || admissions[0].at !== request.requestedAt ||
        store.db.prepare("SELECT 1 FROM work_claims WHERE work_key=? OR json_extract(body,'$.work.id')=? LIMIT 1").get(key, request.id) ||
        store.db.prepare("SELECT 1 FROM effects WHERE instr(id,?)>0 OR work_key=? OR instr(body,?)>0 LIMIT 1")
            .get('stopped-card:' + card.id + ':', key, request.id))
        throw Error('A previously claimed or attempted card cannot be withdrawn');
    return { request, proof: { candidate: result.commit, writer: worker.id, claim: claim.id, result: sealed.sha256,
        card: card.id, request: request.id, binding: digest([worker, claim, request]) } };
}
