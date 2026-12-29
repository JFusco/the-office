import { isDeepStrictEqual } from 'node:util';
import type { DependabotAdoption } from '../../../../src/shared';
import type { ReservationObservation } from '../../../../src/contracts/major-reservation';
import type { Store } from '../../../store/store';
import { currentOutbox } from '../../../conversations/current-outbox';
import { unsettledEffects } from '../../../operations/unsettled-effects';
import type { Execute } from '../../board/project-graphql';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { readRepo } from '../dependabot/qualify';
import { pinCourierTracker } from '../dependabot/tracking-issue';
import {
    competingAssignment, hasActiveReservationAssignment, jobIdentity, majorReservation, reservationFactConflict, reservationHeld,
    reservationHold, reservationWriteUnsettled, trackerClosureDetail, unconfirmedReservationWrite, withReservationConflict,
    type MajorReservation, type ReservationFacts as Facts,
} from './major-reservation';
import { pinCourierAccount } from './pin-courier-account';

const slotClearance = 'The slot stays occupied until a verified closeout of a matching merge or a verified withdrawal.';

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

/** A rejected call supplies no facts. A returned but unreadable body still needs to be reported. */
async function readReservationRecord(store: Store, execute: Execute, path: string) {
    let received = false;
    try {
        return await readRepo(store, async (...args) => {
            const raw = await execute(...args);
            received = true;
            return raw;
        }, path);
    } catch {
        return received ? null : undefined;
    }
}

/** Reuse the open inventory and settled merges. Tracker state can still change. */
async function readFacts(store: Store, execute: Execute, pulls: any[], subject: MajorReservation, prior?: ReservationObservation): Promise<Facts> {
    if (subject.conflict) return { pull: 'unknown' };
    const { job, dependentPull, ...identity } = subject.evidence;
    const { pr, issue, target } = identity;
    const matches = pulls.filter(p => p.number === pr);
    if (matches.length) {
        const [first, ...others] = matches;
        const facts = pullFacts(first, subject);
        return facts.pull === 'open' && others.every(pull => isDeepStrictEqual(pullFacts(pull, subject), facts))
            ? facts : { pull: 'conflict' };
    }
    const sameAdoption = prior && Object.entries(identity).every(([key, value]) =>
        prior[key as keyof typeof identity] === value);
    const matchingPrior = sameAdoption && isDeepStrictEqual(jobIdentity(prior.job), jobIdentity(job)) ? prior : undefined;
    let facts: Facts;
    if (sameAdoption && target && prior.pull === 'merged' && fullSha(prior.head) && fullSha(prior.merge))
        facts = { pull: 'merged', head: prior.head, merge: prior.merge };
    else {
        const response = await readReservationRecord(store, execute, `pulls/${pr}`);
        if (response === undefined && matchingPrior && matchingPrior.pull !== 'open') {
            const { pull, tracker, head, merge } = matchingPrior;
            return { pull, ...(tracker && { tracker }), ...(head && { head }), ...(merge && { merge }) };
        }
        facts = pullFacts(response, subject);
    }
    if (facts.pull !== 'closed' && facts.pull !== 'merged') return facts;
    const tracker = await readReservationRecord(store, execute, `issues/${issue}`);
    if (tracker === undefined) {
        const samePull = matchingPrior?.pull === facts.pull && matchingPrior.head === facts.head && matchingPrior.merge === facts.merge;
        return { ...facts, tracker: (samePull && matchingPrior.tracker) || 'unknown' };
    }
    try {
        if (pinCourierTracker(store, tracker, pr, issue) && ['open', 'closed'].includes(tracker.state))
            return { ...facts, tracker: tracker.state };
    } catch { /* Tracker identity validation can report ambiguity. */ }
    return { ...facts, tracker: 'conflict' };
}

function explain(store: Store, record: DependabotAdoption, subject: MajorReservation, facts: Facts) {
    const { job, conflict } = subject;
    const reason = (detail: string, next: string, reason: ReservationObservation['reason'] = 'wait') => ({ reason, detail, next });
    const missing = (detail: string) => reason(detail, 'Morgan needs matching records from GitHub and the original delivery.', 'evidence');
    if (conflict) return missing(conflict);
    const factConflict = reservationFactConflict(facts, subject);
    if (reservationHeld(store.project, subject)) return withReservationConflict(reservationHold, factConflict);
    if (reservationWriteUnsettled(store.state, subject, unsettledEffects(store)))
        return withReservationConflict(unconfirmedReservationWrite, factConflict);
    if (factConflict) return missing(factConflict);
    if ((facts.pull === 'closed' || facts.pull === 'merged') && facts.tracker !== 'open' && facts.tracker !== 'closed')
        return missing('GitHub has not confirmed the matching tracker.');
    if (job && job.status !== 'completed' && job.status !== 'cancelled' &&
        facts.pull === 'merged' && facts.merge && job.mergeCommit === facts.merge)
        return reason('The Office is responsible for closing out this merge.', 'The Office will verify tracker closure during closeout.');
    if (hasActiveReservationAssignment(store.state, subject, store.activeClaims().map(claim => claim.work)) ||
        job && assessDeliveryEligibility(store, job).conflicts.length)
        return competingAssignment;
    if (facts.pull === 'unknown') return missing('GitHub has not confirmed the state of this pull request.');
    if (facts.pull === 'open') {
        if (job?.status === 'cancelled') return reason(`The pull request is still open. ${slotClearance}`,
            'The Office will check the pull request on the next poll. Morgan needs to check the stopped handoff and route any decision to the project owner.');
        return reason('The pull request is still open.', 'The Office will check for a verified merge or closure on the next poll.');
    }
    if (facts.tracker === 'open' && job && ['queued', 'working', 'watching'].includes(job.status))
        return reason('The Office is still working on this upgrade.', 'The Office will check its progress on the next poll.');
    if (facts.tracker === 'open') return reason(trackerClosureDetail,
        `Project owner, check tracker #${record.issue} and close it if the work is finished or declined.`, 'decision');
    if (facts.pull === 'merged') return reason('The pull request merged and the tracker closed. The major keeps its place until a verified closeout for this merge or a verified withdrawal.',
        'Morgan needs to verify who merged it, which commit landed and whether its checks passed.', 'evidence');
    return reason(`The pull request and tracker closed without a merge. ${slotClearance}`,
        'Morgan needs to verify who closed the pull request and whether it stayed closed, then route any decision to the project owner.', 'evidence');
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
