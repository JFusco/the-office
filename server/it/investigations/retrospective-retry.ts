import { z } from 'zod';
import type { ITInvestigation } from '../../../src/contracts/it-investigations';
import type { RetrospectiveRecord } from '../../../src/contracts/knowledge';
import type { Store } from '../../store/store';
import { RELEASE_RECEIPT } from '../../jira-azure/taken-back/released';
import { maintenanceKey } from '../../knowledge/maintenance-triggers';
import { completedExecution } from '../../workers/worker-completion';

export const RETROSPECTIVE_RETRY = 'retrospective-retry:';
export const RETROSPECTIVE_RETRY_LOST = 'Retrospective retry proof no longer matches the original source; Morgan must reconcile it.';
export const RETROSPECTIVE_RESOLUTION_LOST = 'Resolution no longer applies to this retrospective; Morgan must reconcile it.';
const proofTime = z.iso.datetime({ offset: true });

export function retrospectiveAttempt(store: Store, entry: ITInvestigation) {
    const { source } = entry;
    if (source.kind !== 'worker') return false;
    // A withdrawn receipt still identifies which recheck owns the warning.
    if (entry.lastError === RETROSPECTIVE_RETRY_LOST || entry.lastError === RETROSPECTIVE_RESOLUTION_LOST ||
        typeof entry.resolution?.receipt === 'string' && entry.resolution.receipt.startsWith(RETROSPECTIVE_RETRY)) return true;
    const work = store.state.workLog ?? [], originals = work.filter(w => w?.id === source.id);
    if (originals.some(w => w.stage === 'retrospective')) return true;
    if (originals.some(w => w.stage) || !source.requestId) return false;
    // Retained request evidence identifies the route even when the failed worker was pruned.
    const knowledge = store.state.knowledge;
    return work.some(w => w?.requestId === source.requestId && w.stage === 'retrospective' && w.role === 'knowledge' &&
        w.ticket === source.ticket && source.workerIds.includes(w.id)) ||
        !!(Array.isArray(knowledge?.consumed) && knowledge.consumed.includes(source.requestId)) ||
        !!(Array.isArray(knowledge?.pending) && knowledge.pending.some(r => r?.id === source.requestId)) ||
        !!(Array.isArray(knowledge?.retrospectives) && knowledge.retrospectives.some(r => r?.id === source.requestId));
}

export function savedRetry(store: Store, entry: ITInvestigation) {
    const receipt = entry.resolution?.receipt;
    if (typeof receipt !== 'string') return false;
    return receipt.startsWith(RETROSPECTIVE_RETRY) || (receipt.startsWith('worker:') &&
        entry.source.failureKind === 'transient-read' && retrospectiveAttempt(store, entry));
}

function matchingRequest(report: RetrospectiveRecord) {
    const { id, trigger, jobId, review } = report;
    const { source, subject } = report;
    if (typeof jobId !== 'string' || !jobId.trim()) return false;
    if (subject !== undefined && (typeof subject !== 'string' || !subject.trim())) return false;
    if (source !== undefined && (source?.id !== jobId || typeof source.kind !== 'string' || !source.kind.trim() ||
        subject !== undefined && subject !== source.kind)) return false;
    if (review !== undefined && (!review || typeof review !== 'object' || Array.isArray(review))) return false;
    const terminal = review?.terminal, isTerminal = trigger === 'completed' || trigger === 'retired';
    if (terminal !== undefined && (!isTerminal || terminal !== trigger)) return false;
    if (id.startsWith('learning:')) return trigger === 'learning' || isTerminal && terminal === trigger;
    if (id.startsWith(RELEASE_RECEIPT)) return id === RELEASE_RECEIPT + jobId && trigger === 'retired' &&
        report.source?.kind === 'ticket' && report.source.id === jobId && (report.subject === undefined || report.subject === 'ticket');
    if (!id.startsWith(jobId + ':') || !['blocked', 'completed', 'retired', 'parked', 'repair-budget'].includes(trigger)) return false;
    const idTrigger = id.split(':')[1];
    if (idTrigger === 'blocked' && (subject !== undefined && subject !== 'maintenance' || source !== undefined && source.kind !== 'maintenance')) return false;
    return trigger === idTrigger || isTerminal && terminal === trigger && ['blocked', 'parked', 'repair-budget'].includes(idTrigger);
}

function reportTicket(store: Store, report: RetrospectiveRecord) {
    if (report.key !== '' || !report.id.startsWith('learning:') || report.source?.kind !== 'maintenance') return report.key;
    if (typeof report.jobId !== 'string' || !report.jobId || report.source.id !== report.jobId ||
        report.subject !== undefined && report.subject !== 'maintenance') return;
    const runs = store.state.maintenance?.runs;
    if (!Array.isArray(runs) || !runs.every(run => typeof run?.id === 'string')) return;
    const matching = runs.filter(run => run.id === report.jobId);
    if (matching.length === 1 && typeof matching[0].weekly === 'boolean') return maintenanceKey(matching[0]);
}

/** A completed model call alone is insufficient. Harper must have accepted that attempt for the same read-only batch. */
export function retrospectiveRetry(store: Store, entry: Pick<ITInvestigation, 'source' | 'report'>) {
    const { source } = entry;
    if (source.kind !== 'worker' || !['other', 'transient-read'].includes(source.failureKind) || typeof source.requestId !== 'string' || !source.requestId ||
        entry.report?.officeFix?.status === 'proposed') return;
    const knowledge = store.state.knowledge, work = store.state.workLog ?? [];
    if (!Array.isArray(knowledge?.consumed) || !knowledge.consumed.every(id => typeof id === 'string') ||
        !Array.isArray(knowledge.pending) || !knowledge.pending.every(r => typeof r?.id === 'string') ||
        !Array.isArray(knowledge.retrospectives) || !knowledge.retrospectives.every(r => typeof r?.id === 'string') ||
        !knowledge.consumed.includes(source.requestId) || knowledge.pending.some(r => r.id === source.requestId)) return;
    const reports = knowledge.retrospectives.filter(r => r.id === source.requestId), [report] = reports;
    if (reports.length !== 1 || typeof report.attemptId !== 'string' || !report.attemptId || typeof report.key !== 'string' ||
        typeof report.summary !== 'string' || !report.summary.trim() ||
        report.summary.startsWith('Learning unavailable after five attempts') || !matchingRequest(report)) return;
    const originals = work.filter(w => w.id === source.id), [failed] = originals;
    if (originals.length !== 1 || failed.role !== 'knowledge' || failed.stage !== 'retrospective' ||
        failed.requestId !== source.requestId || failed.ticket !== source.ticket || failed.status !== 'failed' ||
        failed.failure?.dispatched !== true || failed.failure.category !== source.failureKind || failed.failure.code || failed.failure.contractId) return;
    const claimed = work.filter(w => w.claimId === report.attemptId), [retry] = claimed;
    if (claimed.length !== 1 || retry.role !== 'knowledge' || retry.stage !== 'retrospective' ||
        retry.requestId !== source.requestId || typeof retry.ticket !== 'string' || retry.ticket !== failed.ticket || retry.ticket !== reportTicket(store, report) ||
        retry.status !== 'completed' || retry.failure || typeof retry.id !== 'string' || !retry.id || retry.id === failed.id ||
        work.filter(w => w.id === retry.id).length !== 1) return;
    if (![failed.startedAt, failed.endedAt, retry.startedAt, retry.endedAt, report.at].every(at => proofTime.safeParse(at).success)) return;
    const ended = Date.parse(failed.endedAt), started = Date.parse(retry.startedAt), completed = Date.parse(retry.endedAt);
    const accepted = Date.parse(report.at);
    if (!(Date.parse(failed.startedAt) <= ended && ended < started && started <= completed && completed <= accepted &&
        accepted <= store.clock.now().getTime()) || !completedExecution(store, retry)) return;
    return { kind: 'superseded' as const, sourceId: retry.id, receipt: RETROSPECTIVE_RETRY + report.attemptId };
}
