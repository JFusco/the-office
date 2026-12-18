import { isDeepStrictEqual } from 'node:util';
import type { TicketJob } from '../../../../src/shared';
import { assertFeatureGate } from '../../../features/enrollment-gate';
import { digest } from '../../../store/readback-evidence';
import type { Subscription } from '../../../workers/quota/account';
import { refusalProof } from '../../../workers/quota/refusal';
import { incompleteDeliveryWriters } from '../../harness/delivery-authority';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import { settledOriginalBoard } from '../../recovery/owner-completion/settled-writes';
import { assertFieldSettled } from '../../stopped-card/board-write';
import { stoppedCardEligible } from '../../stopped-card/eligible';
import { draftLaneReceipt } from '../../stopped-card/lane-receipt';
import { ordinaryWriterRestart, stoppedWriter } from '../restart-writer';
import { quotaEffects } from './effects';
import { quotaObserver, requireEmptyWriter } from './original';
import { readWriterReceipts, requireAssignedCandidate } from './original-receipts';
import { pendingQuotaWriter } from './pending-writer';

/** Re-evaluate the sealed original at refusal time. Preserve the original classification and retry limits. */
export function expiredRefusal(delivery: GitHubDelivery, job: TicketJob, worker: string, login: Subscription) {
    const { store } = delivery, now = store.clock.now(), routing = delivery.engine.agents.quota;
    assertFeatureGate(store, job.key);
    const work = stoppedWriter(store, job)?.work, saved = work?.quotaRefusal;
    if (!work || work.id !== worker || work.quotaWriter || !saved || saved.replaySafe !== false || saved.basis !== 'provider' ||
        !routing || !routing.isCurrent(login) || login.key !== saved.account || routing.observations.active(login.key, now) ||
        !isDeepStrictEqual(saved, routing.observations.get(work.id)) || !(Date.parse(saved.until) <= now.getTime()))
        throw Error('The original expired subscription refusal is unavailable or the account is still held');
    const ordinary = ordinaryWriterRestart(job, work, job.head);
    if (!ordinary || now <= ordinary.deadline || ordinary.attempts >= ordinary.limit ||
        job.stage !== 'update-base' || job.repairReason !== 'conflicts' || !job.pr || job.existingPR || job.repairRelease ||
        job.writerRestarts?.some(r => r.quotaDecision) || job.baseBoardPreflight || job.mergeApprovalRequired || job.mergeIntentId ||
        job.boardUpdates?.some(b => b.readBack) || job.steps.some(s => s.result.outcome !== 'passed') ||
        delivery.jobs.some(j => j !== job && j.status !== 'cancelled' && (j.pr === job.pr || j.branch === job.branch || j.worktree === job.worktree)) ||
        store.state.workLog?.some(w => w !== work && (w.claimId === work.claimId || w.id === work.id || w.sessionId === work.sessionId)) ||
        !job.stoppedCard || !stoppedCardEligible(store, job) || !delivery.observableJobs().includes(job) ||
        !store.state.coordination?.enabled || store.state.coordination.pickup?.enabled === false ||
        pendingQuotaWriter(store, job) || incompleteDeliveryWriters(store, job).some(w => w !== work))
        throw Error('An expired, unspent base-update refusal on the original stopped job is required');
    const original = quotaObserver(store, job, work), { claim } = original;
    requireEmptyWriter(store, job, work);
    const packet = readWriterReceipts(store, job, work, claim);
    requireAssignedCandidate(job, packet.assignment.candidate);
    const times = [claim.claimedAt, work.startedAt, saved.at, packet.at, work.endedAt, job.stop?.at, claim.endedAt].map(Date.parse);
    if (claim.status !== 'completed' || work.status !== 'failed' || job.stop?.kind !== 'uncertain-effect' ||
        work.failure?.category !== 'uncertain-effect' || Object.keys(job.stop).some(key => !['kind','at'].includes(key)) ||
        times.some((t, i) => !Number.isFinite(t) || (i > 0 && t < times[i - 1])))
        throw Error('The original completed claim and refusal chronology are required');
    const native = refusalProof(login, store.project.id, worker, job.worktree, packet.result, new Date(saved.at));
    if (!native?.loginRoute || !isDeepStrictEqual(native.observation, { ...saved, replaySafe: true }))
        throw Error('The original transcript does not prove a refusal before any work');

    settledOriginalBoard(store, job, 'https://github.com/' + store.project.repository + '/issues/' + job.key.slice(3));
    const lane = draftLaneReceipt(store, job, false);
    assertFieldSettled(store, lane.route, '');
    const effects = quotaEffects(delivery, job, work, [lane.route.item, lane.route.project + ':' + lane.route.item]);
    if (effects.some(e => e.status !== 'verified' && !(e.status === 'rejected' && (!e.dispatchedAt || e.notLandedAt))))
        throw Error('An original Effect still requires read-back');
    return { binding: digest([store.project.target, store.project.githubProject, original, packet.hashes, native.sha256, effects]),
        lane, claim: claim.id, originalStop: structuredClone(job.stop), transcript: native.sha256 };
}
