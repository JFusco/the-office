import { easternDay } from '../office/clock';
import type { WorkEligibility } from '../../src/shared';
import type { ScheduledWork } from '../scheduling/scheduler';
import type { Store } from '../store/store';
import { runRetrospective, type KnowledgeRunner } from './run-retrospective';
import { currentTerminalCandidates } from './learning-maintenance';
import { coveredMaintenanceStop } from './maintenance-triggers';
import { retrospectiveClaims, reviewSubject } from './review-queue';
import { busySubjects, reviewWait, subjectReviewClaimed, terminalForReview } from './review-eligibility';
import { blockingTrigger, isBlocking } from './blocking-trigger';

const status = (state: WorkEligibility['state'], reason: string, nextCheckAt: string | null = null): WorkEligibility => ({ state, reason, owner: 'Harper', nextCheckAt });

/** Harper's queue: recorded triggers plus unrecorded terminal jobs, Jira runs and maintenance runs. Pure; reading never mutates. */
export function scheduledRetrospectives(store: Store, run: KnowledgeRunner, now = store.clock.now(), context?:import('./context').KnowledgeContext, propose?: Parameters<typeof runRetrospective>[4]): ScheduledWork[] {
    const knowledge = store.state.knowledge;
    if (!knowledge) return [];
    const claimableCandidates = () => {
        const consumed = store.state.knowledge!.consumed;
        return currentTerminalCandidates(store).filter(candidate => candidate.subject !== 'maintenance' || candidate.trigger !== 'blocked' ||
            !coveredMaintenanceStop(consumed, candidate.subjectId, candidate.steps));
    };
    const candidates = claimableCandidates(), claimed = retrospectiveClaims(store);
    const waitForTerminal = 'Waiting to combine evidence with the terminal review';
    const busy = busySubjects(store);
    const atCap = (state = store.state.knowledge!) => (state.learningAttempts?.[easternDay(store.clock.now())] || 0) >= 8;
    const entries = [
        ...knowledge.pending.map(entry => ({ id: entry.id, source: reviewSubject(entry), at: entry.createdAt,
            nextAt: entry.nextAt, attempts: entry.attempts, blocked: !!blockingTrigger(entry),
            wait: terminalForReview(entry, candidates) ? waitForTerminal : reviewWait(knowledge, entry, claimed, store) })),
        ...candidates.map(candidate => {
            const source = { kind: candidate.subject, id: candidate.subjectId };
            return { id: candidate.id, source, at: candidate.at, nextAt: '', attempts: 0, blocked: isBlocking(candidate.trigger),
                wait: subjectReviewClaimed(knowledge, source, claimed) ? 'Another retrospective holds this subject' : undefined };
        }),
    ];
    const due = (id: string) => {
        const current = store.state.knowledge!;
        const entry = current.pending.find(pending => pending.id === id);
        const candidates = claimableCandidates(), claimed = retrospectiveClaims(store);
        const candidate = candidates.find(event => event.id === id);
        if (!current.enabled || current.consumed.includes(id) || !entry && !candidate) return false;
        const source = entry ? reviewSubject(entry) : { kind: candidate!.subject, id: candidate!.subjectId };
        if (entry ? terminalForReview(entry, candidates) || reviewWait(current, entry, claimed, store) : subjectReviewClaimed(current, source, claimed)) return false;
        const blocked = entry ? blockingTrigger(entry) : isBlocking(candidate!.trigger);
        if (busySubjects(store).has(source.id) || !blocked && atCap(current)) return false;
        return !entry?.nextAt || Date.parse(entry.nextAt) <= store.clock.now().getTime();
    };
    return entries.map(({ id, source, at, nextAt, attempts, blocked, wait }) => {
        const eligibility = !knowledge.enabled ? status('waiting', 'Harper retrospectives are turned off')
            : wait ? status('waiting', wait)
            : nextAt && Date.parse(nextAt) > now.getTime() ? status('waiting', attempts ? 'Retrying after an earlier attempt' : 'Waiting for 30 quiet minutes or a phase boundary', nextAt)
            : busy.has(source.id) ? status('waiting', source.kind === 'maintenance' ? 'Waiting for the maintenance run to finish' : 'Waiting for the delivery stage on this ticket to finish')
            : !blocked && atCap() ? status('waiting', 'Daily learning attempt limit reached') : status('runnable', blocked ? 'Blocked work: Harper writes its unblock brief first' : 'Ready for Harper');
        return { store, work: { projectId: store.project.id, kind: 'retrospective' as const, id }, stage: 'retrospective', rank: blocked ? 2 : 3, enqueuedAt: at, eligibility,
            claimEligible: () => due(id),
            identity: () => { const current = store.state.knowledge!; const entry = current.pending.find(pending => pending.id === id); return JSON.stringify([current.enabled, current.consumed.includes(id), entry?.attempts ?? null, entry?.nextAt ?? null, entry?.review?.keys]); },
            execute: () => runRetrospective(store, run, id,context,propose) };
    });
}
