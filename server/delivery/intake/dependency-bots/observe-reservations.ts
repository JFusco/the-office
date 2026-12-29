import { isDeepStrictEqual } from 'node:util';
import type { DependabotAdoption } from '../../../../src/shared';
import type { ReservationObservation } from '../../../../src/contracts/major-reservation';
import { holdReason } from '../../../office/project-holds';
import type { Store } from '../../../store/store';
import { currentOutbox } from '../../../conversations/current-outbox';
import type { Execute } from '../../board/project-graphql';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { deliveryEffectsSettled } from '../../recovery/delivery-effects-settled';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { readRepo } from '../dependabot/qualify';
import { pinCourierTracker } from '../dependabot/tracking-issue';
import { majorReservation, type MajorReservation } from './major-reservation';
import { pinCourierAccount } from './pin-courier-account';

type Facts = Pick<ReservationObservation, 'pull' | 'tracker' | 'head' | 'merge'>;
const fullSha = (value: unknown): value is string => typeof value === 'string' && /^[0-9a-f]{40}$/.test(value);

function pullFacts(pull: any, subject: MajorReservation): Facts {
    const { pr, branch, repository, target } = subject.evidence;
    if (!pull) return { pull: 'unknown' };
    if (pull.number !== pr || pull.html_url !== subject.url || !pinCourierAccount(pull.user) ||
        pull.head?.repo?.full_name !== repository || pull.head.ref !== branch || pull.base?.repo?.full_name !== repository ||
        pull.base.ref !== target || !fullSha(pull.head.sha)) return { pull: 'conflict' };
    const head = pull.head.sha;
    if (pull.state === 'open')
        return pull.merged === true || pull.merged_at || pull.closed_at ? { pull: 'conflict' } : { pull: 'open', head };
    if (pull.state === 'closed' && Number.isFinite(Date.parse(pull.closed_at))) {
        if (pull.merged === true && Number.isFinite(Date.parse(pull.merged_at)) && fullSha(pull.merge_commit_sha))
            return { pull: 'merged', head, merge: pull.merge_commit_sha };
        if (pull.merged === false && !pull.merged_at) return { pull: 'closed', head };
    }
    return { pull: 'unknown', head };
}

/** Reuse the open inventory and settled merges. Tracker state can still change. */
async function readFacts(store: Store, execute: Execute, pulls: any[], subject: MajorReservation, prior?: ReservationObservation): Promise<Facts> {
    if (subject.conflict) return { pull: 'unknown' };
    const { pr, issue, target, project, repository, adoption, branch } = subject.evidence;
    const matches = pulls.filter(p => p.number === pr);
    if (matches.length) {
        const [first, ...others] = matches;
        const facts = pullFacts(first, subject);
        return facts.pull === 'open' && others.every(pull => isDeepStrictEqual(pullFacts(pull, subject), facts))
            ? facts : { pull: 'conflict' };
    }
    let facts: Facts = { pull: 'unknown' };
    try {
        if (prior?.pull === 'merged' && target && fullSha(prior.head) && fullSha(prior.merge) &&
            prior.project === project && prior.repository === repository && prior.target === target &&
            prior.adoption === adoption && prior.branch === branch && prior.pr === pr && prior.issue === issue)
            facts = { pull: 'merged', head: prior.head, merge: prior.merge };
        else
            facts = pullFacts(await readRepo(store, execute, `pulls/${pr}`), subject);
        if (facts.pull !== 'closed' && facts.pull !== 'merged') return facts;
        facts.tracker = 'unknown';
        const tracker = await readRepo(store, execute, `issues/${issue}`);
        facts.tracker = pinCourierTracker(store, tracker, pr, issue) && ['open', 'closed'].includes(tracker.state)
            ? tracker.state : 'conflict';
    } catch { /* A missing or incomplete read is a wait, never a disposition. */ }
    return facts;
}

function explain(store: Store, record: DependabotAdoption, subject: MajorReservation, facts: Facts) {
    const { job, key, conflict } = subject;
    const reason = (detail: string, next: string, reason: ReservationObservation['reason'] = 'wait') => ({ reason, detail, next });
    const missing = (detail: string) => reason(detail, 'Morgan needs matching records from GitHub and the original delivery.', 'evidence');
    if (conflict) return missing(conflict);
    if (holdReason(store.project, key) || holdReason(store.project, `GH-${record.pr}`))
        return reason('A project hold applies.', 'The project owner must lift the hold first.', 'decision');
    if (!deliveryEffectsSettled(store, record.id) || job && (!deliveryEffectsSettled(store, job.id) ||
        job.boardUpdates?.some(update => update.status !== 'verified') ||
        job.steps.some(s => s.result.receipts && hasUncertainEffects(s.stage, s.result))))
        return reason('An earlier change is still unconfirmed.', 'The Office must verify the original change before moving on.', 'evidence');
    if (facts.pull === 'conflict') return missing('GitHub’s pull request details conflict with each other or with the original adoption.');
    if (job?.stage === 'closeout' && ['queued', 'working'].includes(job.status) &&
        facts.pull === 'merged' && job.mergeCommit === facts.merge)
        return reason('The Office is responsible for closing out this merge.', 'The Office will verify tracker closure during closeout.');
    if (store.activeClaims().some(c => [record.id, job?.id, `ticket:${key}`].includes(c.work.id)) ||
        job && assessDeliveryEligibility(store, job).conflicts.length ||
        store.state.coordination?.requests?.some(r => r.key === key && ['queued', 'working'].includes(r.status)) ||
        store.state.coordination?.listener.reviews.some(r => r.key === key && ['queued', 'working'].includes(r.status)))
        return reason('Another assignment is still responsible for this work.', 'The Office will check again after that assignment finishes.');
    if (facts.pull === 'unknown') return missing('GitHub has not confirmed the state of this pull request.');
    if (facts.pull === 'open') return reason('The pull request is still open.', 'The Office will check for a verified merge or closure on the next poll.');
    if (facts.tracker === 'unknown' || facts.tracker === 'conflict') return missing('GitHub has not confirmed the matching tracker.');
    if (facts.tracker === 'open') return reason('The pull request closed while its tracker stayed open.',
        `Project owner, check tracker #${record.issue} and close it if the work is finished or declined.`, 'decision');
    if (facts.pull === 'merged') return reason('The pull request merged and the tracker closed. The major keeps its place until a verified closeout for this merge or a verified withdrawal.',
        'Morgan needs to verify who merged it, which commit landed and whether its checks passed.', 'evidence');
    return reason('The pull request and tracker closed without a merge.',
        'Morgan needs to verify who closed the pull request and whether it stayed closed.', 'evidence');
}

/** Full Pin Courier polls only. Saving a changed explanation never initiates a delivery or a provider write. */
export async function observeReservations(store: Store, execute: Execute, pulls: any[]) {
    for (const record of store.state.coordination?.adoptions ?? []) {
        const subject = majorReservation(store.state, record);
        if (!subject || store.state.paused || store.state.draining) continue;
        const facts = await readFacts(store, execute, pulls, subject, record.reservationObservation);
        const current = majorReservation(store.state, record);
        if (store.state.paused || store.state.draining || !store.state.coordination?.adoptions?.includes(record) ||
            !current || !isDeepStrictEqual(current.evidence, subject.evidence) || current.conflict !== subject.conflict) continue;
        const observation = { ...current.evidence, ...facts, ...explain(store, record, current, facts) };
        const prior = record.reservationObservation;
        if (prior && isDeepStrictEqual(prior, { ...observation, at: prior.at })) continue;
        store.transaction(() => {
            record.reservationObservation = { ...observation, at: store.clock.now().toISOString() };
            store.state.outbox = currentOutbox(store);
        });
    }
}
