import type { PendingRetrospective } from '../../src/shared';
import type { Store } from '../store/store';
import { blockingTrigger } from './blocking-trigger';
import { busySubjects, reviewWait } from './review-eligibility';
import { reviewClaimed, reviewSubject, sameSubject, unstartedReview } from './review-queue';
import { findSubject, type RetrospectiveSubject } from './retrospective-subject';

// One accepted completion, with no other material decision, stop, repair or open evidence.
function routine(store: Store, entry: PendingRetrospective, subject: RetrospectiveSubject, reserved = false) {
    if (entry.trigger !== 'completed' || entry.review?.terminal !== 'completed' || entry.review.keys.length !== 1 ||
        blockingTrigger(entry) || (!reserved && !unstartedReview(entry)) || entry.omittedEvents ||
        subject.reroutes || subject.repairCycle || subject.ciRepairs.length || subject.maintenance?.error ||
        subject.steps.some(({ stage, result }) => stage === 'maintenance-readback' || stage.includes('conflict') ||
            result.outcome !== 'passed' || result.blocker || result.findings?.length ||
            result.receipts?.some(r => !r.verified || r.uncertain))) return false;
    const source = reviewSubject(entry);
    if (store.state.knowledge!.pending.some(other => other !== entry && sameSubject(other, source))) return false;
    if (subject.kind === 'maintenance') return subject.status === 'completed';
    const job = store.state.coordination?.jobs?.find(j => j.id === subject.id);
    if (subject.kind === 'job') {
        if (!job || job.status !== 'completed' || job.parked || job.repairReason || job.assessmentRedispatch ||
            job.writerRestarts?.length || job.ciFollowupKey || job.ciPublisherRecovery?.proof ||
            job.mergeScannerRetry || job.closeoutRecovery || job.initialDraftConflict || job.prMetadataRepair ||
            job.prMetadataRepairHistory?.length || job.scopeRepairReadback || job.discoveryRecovery ||
            job.discoveryRecoveryHistory?.length || job.implementationRecovery || job.candidateRecovery ||
            job.workflowRecoveryAudits?.length || job.qaGateRefusal || job.qaCaseReadback || job.releasedParks?.length) return false;
        const issue = store.state.tickets.find(t => t.key === job.key);
        return routinePriority(job.priority) && routinePriority(issue?.priority);
    }
    const ticket = store.state.tickets.find(t => t.runId === subject.id);
    return subject.kind === 'ticket' && !!ticket?.pilot && ticket.stage === 'complete' && !ticket.parked && !ticket.blocker &&
        !ticket.qaHistory?.some(({ result }) => result.outcome === 'failed' || result.outcome === 'blocked') &&
        routinePriority(ticket.priority);
}

const routinePriority = (priority?: string) => !priority || /^(normal|medium|low|lowest|p[234])$/i.test(priority.trim());

const compatible = (first: RetrospectiveSubject, second: RetrospectiveSubject) =>
    first.kind === second.kind && first.stage === second.stage && first.maintenance?.weekly === second.maintenance?.weekly;

/** Recheck the two reserved entries against the current records before dispatch. */
export function stillRoutinePair(store: Store, first: PendingRetrospective, second: PendingRetrospective) {
    const subject = findSubject(store, first.id), other = findSubject(store, second.id);
    return subject && other && compatible(subject, other) &&
        routine(store, first, subject, true) && routine(store, second, other, true);
}

/** Never wait for a partner. Only pair already due entries from this project's own queue. */
export function routineCompanion(store: Store, first: PendingRetrospective, subject: RetrospectiveSubject, claimed: Set<string>) {
    if (!routine(store, first, subject)) return;
    const knowledge = store.state.knowledge!, busy = busySubjects(store), now = store.clock.now().getTime();
    for (const entry of knowledge.pending) {
        const source = reviewSubject(entry);
        if (entry.id === first.id || source.kind !== subject.kind || source.id === subject.id ||
            entry.trigger !== 'completed' || reviewClaimed(entry, claimed) || busy.has(source.id) ||
            (entry.nextAt && !(Date.parse(entry.nextAt) <= now)) || reviewWait(knowledge, entry, claimed, store)) continue;
        const other = findSubject(store, entry.id);
        if (other && compatible(subject, other) && routine(store, entry, other)) return { pending: entry, subject: other };
    }
}
