import { enrolled } from '../../features/enrollment-gate';
import { repairWaitFor } from '../../incidents/repair/repair-wait';
import { holdReason } from '../../office/project-holds';
import { sanitize } from '../../office/security';
import { unresolvedAttempts } from '../../time/jira-attempts';
import { ResultSchema } from '../../workers/stage-result-schema';
import { completedResult } from '../../workers/worker-completion';
import { readOnlyStop, stoppedReadFailure } from '../read-only-stop';
import { verifiedTransition } from '../transition-readback';
import { pilotReleasedAt } from './released';
import type { Store } from '../../store/store';
import type { Stage, StageResult, Ticket, WorkTime } from '../../../src/shared';

const ACTIVE = ['queued', 'working'];
const IN_FLIGHT = [...ACTIVE, 'interrupted'];
const LIVE_WORKER = ['running', 'stopping'];
const CANDIDATE = 'The pilot has a candidate, evidence or findings.';
const PASSED = 'A stage of the pilot passed.';
const NEEDS_READ_BACK = 'A saved write still needs read-back.';
const produced = (result: StageResult) => !!(result.commit || result.branch || result.worktree || result.prId || result.previewUrl || result.qaRunDir || result.evidence?.length || result.findings?.length);
const unknown = (receipts: readonly { verified: boolean; uncertain: boolean }[]) => receipts.some(receipt => !receipt.verified || receipt.uncertain);

function completedStageResult(store: Store, run: WorkTime): StageResult | undefined {
    const saved = completedResult(store, run);
    if (!saved) return;
    try {
        const output = JSON.parse(saved.bytes.toString('utf8'));
        if (output.session === run.sessionId && output.provider === run.provider) {
            const parsed = ResultSchema.safeParse(output.result);
            if (parsed.success) return parsed.data;
        }
    } catch { /* Unreadable result. */ }
}

type AttemptRow = { id: string; stage: Stage; status: string; body: string };
type AttemptBody = { startedAt?: string; endedAt?: string } & (StageResult | { outcome?: undefined });

function savedAttemptWork(store: Store, ticket: Ticket, runs: WorkTime[], since: number): string {
    const rows = store.db.prepare('SELECT id, stage, status, body FROM attempts WHERE ticket=? ORDER BY rowid DESC').all(ticket.key) as AttemptRow[];
    const nextStart = new Map<Stage, number>();
    for (const { id, stage, status, body } of rows) {
        const saved = JSON.parse(body) as AttemptBody;
        const startedAt = Date.parse(saved.startedAt ?? ''), endedAt = Date.parse(saved.endedAt ?? '');
        if (!((saved.endedAt ? endedAt : startedAt) > since)) continue;
        const nextStartedAt = nextStart.get(stage) ?? Infinity;
        if (Number.isFinite(startedAt)) nextStart.set(stage, startedAt);
        if (status === 'passed') return PASSED;
        if (saved.outcome) {
            if (produced(saved)) return CANDIDATE;
            if (!unknown(saved.receipts ?? [])) continue;
            // Bind the runner's placeholder to the failed read inside this particular attempt.
            const attemptRuns = runs.filter(run => Date.parse(run.startedAt) >= startedAt && Date.parse(run.endedAt ?? '') <= endedAt);
            // The attempt stores the raw summary. The worker log stores a redacted diagnostic.
            const placeholder = { ...saved, summary: sanitize(saved.summary) };
            if (saved.receipts[0]?.id !== id || !readOnlyStop({ ...ticket, stage, results: { [stage]: placeholder } }, attemptRuns))
                return NEEDS_READ_BACK;
        } else if (status === 'interrupted' || status === 'running') {
            // Startup can interrupt the attempt after the worker saved its result. The next
            // attempt of this stage bounds which workers could have belonged to this one.
            const workers = runs.filter(run => run.stage === stage && run.executionStatus === 'completed' &&
                Date.parse(run.startedAt) >= startedAt && Date.parse(run.startedAt) < nextStartedAt);
            for (const run of workers) {
                const result = completedStageResult(store, run);
                if (!result) return 'A completed stage worker result could not be read back.';
                if (result.outcome === 'passed') return PASSED;
                if (produced(result)) return CANDIDATE;
                if (unknown(result.receipts)) return NEEDS_READ_BACK;
            }
        }
    }
    return '';
}

function hasUnverifiedTransition(ticket: Ticket, runs: WorkTime[]): boolean {
    const transitions = runs.filter(run => run.stage === 'transition');
    return transitions.some((run, index) => {
        if (LIVE_WORKER.includes(run.status)) return false;
        const endedAt = Date.parse(run.endedAt ?? '');
        const next = transitions[index + 1];
        const nextStartedAt = next ? Date.parse(next.startedAt) : Infinity;
        const update = ticket.progressUpdates?.find(update => {
            const at = Date.parse(update.at);
            return at >= endedAt && at < nextStartedAt;
        });
        return !update || !verifiedTransition(update.result);
    });
}

/**
 * Why this pilot is still the Office's although its ticket may have been taken back in Jira, or '' when the
 * pilot has produced nothing of its own and nothing local holds it. Reads the store only. Nothing of its own
 * means no candidate, no passed stage and no write whose outcome is unknown; the runs made, their events and
 * their time are history either way. Records of a pilot released earlier (`released.ts`) are that pilot's.
 */
export function ownWork(store: Store, ticket: Ticket): string {
    if (!ticket.pilot || !ticket.runId || ticket.activity !== 'blocked') return 'The ticket is not a stopped pilot.';
    const { state } = store, now = store.clock.now(), work = 'ticket:' + ticket.key;
    const releasedAt = pilotReleasedAt(ticket), since = releasedAt ? Date.parse(releasedAt) : -Infinity;
    // The wait itself is asked, not whether it freezes recovery: a wait for a stop saved as an unknown write freezes nothing and still stands.
    if (holdReason(store.project, ticket.key) || repairWaitFor(state, { projectId: store.project.id, kind: 'delivery', id: work }, ticket.stage, now))
        return 'A hold or repair wait covers this ticket.';
    if (ticket.parked || ticket.featureBinding || enrolled(store, ticket.key)) return 'A park or feature still needs settlement.';
    const results = Object.values(ticket.results);
    if (ticket.attempt || ticket.commit || ticket.branch || ticket.worktree || ticket.prId || ticket.previewUrl || ticket.evidence.length || ticket.findings.length || results.some(produced))
        return CANDIDATE;
    if (results.some(result => result.outcome === 'passed')) return PASSED;
    // The pilot's own runs carry no request; a conversation, investigation or retrospective about the ticket does.
    const runs = (state.workLog || []).filter(run => run.ticket === ticket.key && !run.requestId && Date.parse(run.startedAt) > since);
    const attemptWork = savedAttemptWork(store, ticket, runs, since);
    if (attemptWork) return attemptWork;
    // The one receipt allowed to be unverified is the runner's own for a worker it ran read-only that returned nothing.
    const stoppedRead = !!readOnlyStop(ticket, state.workLog || []);
    if (results.some(result => unknown(result.receipts) && !(stoppedRead && result === ticket.results[ticket.stage])) ||
        ticket.progressUpdates?.some(update => unknown(update.result.receipts)) || ticket.stop?.kind === 'uncertain-effect' && !stoppedRead ||
        runs.some(run => !LIVE_WORKER.includes(run.status) && run.executionStatus !== 'completed' && !stoppedReadFailure(run)) ||
        hasUnverifiedTransition(ticket, runs))
        return NEEDS_READ_BACK;
    const ledger = state.coordination?.time;
    if (ledger?.entries.some(entry => entry.key === ticket.key && unresolvedAttempts(store, ledger, entry)
        .some(attempt => attempt.publication.key === ticket.key && attempt.state === 'attempted')))
        return NEEDS_READ_BACK;
    const open = store.db.prepare("SELECT id FROM effects WHERE status IN ('prepared', 'dispatching', 'uncertain')").all() as { id: string }[];
    if (open.some(({ id }) => {
        const effect = store.getEffect(id);
        return effect && (effect.target === ticket.key || effect.work.projectId === store.project.id && effect.work.kind === 'delivery' && effect.work.id === ticket.key);
    })) return 'A write of the ticket is unsettled.';
    const requests = [...(state.deliveryQueue ?? []), ...(state.coordination?.requests ?? [])].filter(request => request.key === ticket.key);
    const reviews = (state.coordination?.listener?.reviews ?? []).filter(review => review.key === ticket.key);
    const conversations = state.messages.filter(message => message.ticket === ticket.key);
    const investigations = (state.it?.investigations ?? []).filter(investigation => investigation.source.ticket === ticket.key);
    // A claim can outlive its request's working status, so it is matched by every identity the ticket's work is scheduled under.
    const ticketWork = [...reviews, ...conversations, ...investigations];
    const identities = new Set([work, ticket.key, ticket.runId, ...[...requests, ...ticketWork].map(record => record.id)]);
    if (requests.some(request => IN_FLIGHT.includes(request.status)) || ticketWork.some(record => ACTIVE.includes(record.status)) ||
        state.workLog?.some(run => run.ticket === ticket.key && LIVE_WORKER.includes(run.status)) ||
        store.activeClaims().some(claim => identities.has(claim.work.id)))
        return 'A request, review, worker, claim or investigation is in flight for this ticket.';
    return '';
}
