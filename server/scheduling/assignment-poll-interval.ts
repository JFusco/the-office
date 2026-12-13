import type { OfficeSnapshot, PickupPolicy, TicketJob } from '../../src/shared';
import type { Store } from '../store/store';
import { handsOff } from '../delivery/harness/scope';
import { defaultPickupStatus } from '../delivery/intake/default-pickup';
import { BACKLOG_PROMOTION, promotionEffects } from '../delivery/intake/backlog-promotion-ledger';
import { intakeUnderWay } from '../delivery/intake/intake-under-way';
import { unsettledAlert } from '../delivery/intake/dependabot/alert-scan-interval';
import { cleanupDue } from '../delivery/candidate/retry-candidate-cleanup';
import { holdReason } from '../office/project-holds';
import { hasBackgroundAuthority } from '../triage/settings';
import { nothingInFlight } from './nothing-in-flight';

/** From the end of an assignment poll to the next check. */
export const POLL_INTERVAL_MS = 60_000;
/** The same on a GitHub project with nothing in motion that a poll serves. */
export const IDLE_POLL_INTERVAL_MS = 120_000;

type Saved = Pick<OfficeSnapshot, 'github' | 'coordination'>;

/** What the idle rule reads besides the saved state; `idleForPolling` itself reads nothing. */
export type PollFacts = {
    state: Saved & Pick<OfficeSnapshot, 'tickets' | 'maintenance'>;
    pickup: PickupPolicy;
    handsOff: boolean;
    /** The ticket is held by the project's local holds. */
    held: (key: string) => boolean;
    /** Adoption and alert records whose own work started or whose Effect is still dispatching or uncertain (`intakeUnderWay`). */
    underWay: Pick<ReturnType<typeof intakeUnderWay>, 'adoption' | 'alert'>;
    /** A Backlog promotion or issue assignment Effect the poll reconciles is prepared, dispatching or uncertain. */
    intakeWritePending: boolean;
    /** A Backlog promotion verified at or after the last completed assignment read. */
    promotionUnread: boolean;
    /** The completed job's candidate cleanup is retried by the poll. */
    cleanupDue: (job: TicketJob) => boolean;
};

/**
 * True only when no work a GitHub assignment poll serves is in motion: the refresh rule, then intake the poll
 * moves on (reviews, the legacy Ready recovery, bot adoptions, alerts, promotions and assignments it reconciles,
 * promotions a later read must see), its cleanup retries and the Brain repair-assignment follow-up. New intake a
 * person or bot creates is not in motion until a read sees it. Errs toward the shorter interval.
 */
export function idleForPolling(facts: PollFacts): boolean {
    const { state, pickup } = facts, c = state.coordination;
    if (!nothingInFlight(state) || facts.intakeWritePending || facts.promotionUnread) return false;
    if (!c) return true;
    const jobs = c.jobs ?? [], lastRead = c.listener.lastCheckedAt;
    const owned = (key: string) => jobs.some(job => job.key === key && job.status !== 'cancelled');
    const latest = new Map(c.listener.reviews.map(review => [review.key, review]));
    if ([...latest.values()].some(review => ['queued', 'working', 'blocked', 'interrupted'].includes(review.status))) return false;
    // The legacy route enqueues fresh intake again for an orphaned Ready review while its card stays eligible.
    if (!c.triage && !c.triageUnavailable && !facts.handsOff && c.listener.assigned.some(issue => !issue.observationOnly &&
        pickup.enabled && (issue.pickupStatus ?? issue.status) === pickup.status && latest.get(issue.key)?.status === 'ready' &&
        !owned(issue.key) && !state.tickets.some(ticket => ticket.key === issue.key && ticket.pilot))) return false;
    // A Ready card the last read credited to a verified promotion still waits for its automatic handoff.
    if (c.listener.assigned.some(issue => issue.observedBacklogPromotion && !owned(issue.key) && !facts.held(issue.key))) return false;
    if (hasBackgroundAuthority(c)) {
        // An adoption settled after the last read made a tracker issue that only the next read can route.
        if ((c.adoptions ?? []).some(record => facts.underWay.adoption(record) ||
            record.status === 'adopted' && !(Date.parse(record.at) < Date.parse(lastRead)) && !owned(`GH-${record.issue}`))) return false;
        if (facts.handsOff && (c.alertIssues ?? []).some(record => facts.underWay.alert(record) || unsettledAlert(record, jobs))) return false;
        if (facts.handsOff && jobs.some(facts.cleanupDue)) return false;
    }
    return !(state.maintenance?.runs ?? []).some(run => run.status === 'reconciled' && !run.retirement &&
        !!run.blockerFollowup?.assignment && ['blocked', 'interrupted'].includes(run.blockerFollowup.status));
}

function intakeWritePending(store: Store): boolean {
    if (promotionEffects(store, 'attempted').length || promotionEffects(store, 'prepared').length) return true;
    const rows = store.db.prepare(`SELECT id, status FROM effects WHERE status IN ('prepared','dispatching','uncertain')
        AND json_extract(body,'$.operation') = 'github-issue-assign' AND json_extract(body,'$.work.projectId') = ?`)
        .all(store.project.id) as { id: string; status: string }[];
    // A prepared triage assignment is rejected or sent by the poll; other prepared assignments wait on their own owner.
    return rows.some(row => row.status !== 'prepared' || row.id.includes(`:${BACKLOG_PROMOTION}`) && row.id.includes(':triage:'));
}

/** The delay before the next check after a poll that ended `outcome`. Never throws: anything unexpected keeps 60 s. */
export function nextPollDelay(store: Store, outcome: 'completed' | 'held' | 'failed'): number {
    try {
        if (store.project.provider !== 'github' || outcome !== 'completed') return POLL_INTERVAL_MS;
        const c = store.state.coordination, jobs = c?.jobs ?? [], lastRead = c?.listener.lastCheckedAt ?? '';
        const lastReadAt = Date.parse(lastRead);
        return idleForPolling({
            state: store.state, pickup: c?.pickup ?? { enabled: true, status: defaultPickupStatus(store.project) }, handsOff: handsOff(store),
            held: key => !!holdReason(store.project, key),
            underWay: intakeUnderWay(store, jobs),
            intakeWritePending: intakeWritePending(store),
            promotionUnread: promotionEffects(store, 'verified').some(effect => !(Date.parse(effect.verifiedAt) < lastReadAt)),
            cleanupDue: job => cleanupDue(store, job),
        }) ? IDLE_POLL_INTERVAL_MS : POLL_INTERVAL_MS;
    } catch {
        return POLL_INTERVAL_MS;
    }
}
