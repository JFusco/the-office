import type { ExpectedWait } from '../../../src/contracts/incidents';
import { compareDeliveryJobs } from '../../../src/contracts/ticket-progress';
import type { HumanAction, OfficeSnapshot } from '../../../src/shared';
import { mergeApprovalActionable } from '../../../src/work/work-summary';
import { projectOutbox } from '../../conversations/outbox';
import { matchingAdoptionDelivery } from '../../conversations/reservation-outbox';
import { touchesUnsettled } from '../../operations/stale-records';
import { boundedEvidence } from '../bounded-evidence';
import { normalizeCause } from '../normalize-cause';
import type { IncidentCollector, ProjectObservation } from '../observation';
import { freezePrerequisites } from '../repair/freeze-reads';
import { stoppedCoverage } from '../stopped-coverage';
import { outboxCoverage } from './outbox-coverage';
import { stoppedRecord } from './stopped-record';
import { stoppedWork } from './stopped-work';

export interface OutboxObservation extends ProjectObservation {
    /** The live tray, including scheduler and worker evidence, when observing from the Office. */
    readWriterOutbox?: () => HumanAction[];
}

/** Outbox items another collector already reads from their source record. */
const COVERED = ['ticket-job', 'checkpoint', 'maintenance', 'maintenance-blocker', 'assignment-listener', 'intake', 'azure', 'github', 'message', 'merge-notice', 'merge-approval'];
/** Outbox items that stand for records stopped work may already hold; they are kept only while it does not. */
const FALLBACK = ['ticket', 'assignment', 'ownership-capability'];
/** Outbox items that are a person's own step, by the kind of item. */
const EXPECTED: Record<string, ExpectedWait> = { question: 'question', merge: 'merge-approval', time: 'uncertain-effect',
    'major-reservation': 'decision', 'lesson-digest': 'decision', 'lesson-issue': 'decision', 'office-lesson': 'decision' };

/** The record behind a ticket's or intake review's item, which binds its subject. */
function fallbackRecord(state: OfficeSnapshot, projectId: string, itemId: string) {
    const [kind, ...rest] = itemId.split(':');
    if (kind === 'ticket') return stoppedRecord(state, { projectId, kind: 'delivery', id: `ticket:${rest[0]}` }, '');
    return kind === 'assignment' ? stoppedRecord(state, { projectId, kind: 'intake', id: rest.join(':') }, '') : null;
}

/**
 * Whatever else the Office is asking a person about: open outbox items no other collector reads
 * from their own record, so nothing put in front of Joe is missing from the ledger. Only the
 * item's harness wording is used. The detail can quote a conversation.
 * An item has no stop marker of its own: it is one episode until it is resolved and comes back.
 *
 * A ticket's, an intake review's and the capability summary's items are kept only while stopped work
 * holds none of their records (see `outboxCoverage`), and a kept ticket or review item is bound to its
 * record: its saved stop, head and last run, which it takes in, and the record's unsettled writes.
 */
export const outboxItems: IncidentCollector = (observation: OutboxObservation) => {
    const { projectId, provider, state, unsettled, now, retry } = observation;
    // Read directly, the collector reads stopped work itself; the sync supplies what stopped work reported this pass.
    const covered = observation.covered ?? stoppedCoverage(observation, stoppedWork(observation), [], new Set());
    const reads = { unsettled: () => unsettled };
    const deliveryStops = state.project?.id === projectId && retry
        ? { reads: { ...reads, gated: freezePrerequisites({ state, project: state.project }, now) }, retries: retry }
        : null;
    let progression: ProjectObservation['progression'];
    try { progression = observation.progression; }
    catch { progression = []; }
    const jobs = new Map(state.coordination?.jobs?.map(job => [job.id, job]));
    const ordinaryAdoptions = new Map((state.coordination?.adoptions || []).filter(record => !record.majorBranch)
        .map(record => ['dependabot:' + record.pr, record]));
    const prerequisiteWaits = new Set<string>();
    for (const { work, stage, eligibility } of progression) {
        if (work.projectId !== projectId || work.kind !== 'delivery' || eligibility.state !== 'waiting') continue;
        const job = jobs.get(work.id);
        if (job?.stage === stage && (eligibility.cause === 'dependency' ||
            job.prerequisites?.length && observation.dependency(job.prerequisites)?.state === 'waiting'))
            prerequisiteWaits.add('ticket-job:' + work.id);
    }
    let served: HumanAction[] | undefined;
    const liveTray = () => served ??= observation.readWriterOutbox?.();
    const openDelivery = (id: string) => (action: HumanAction) => action.id === id && action.status === 'open';
    const reservationReads = {
        // Stopped work can be unreadable while the Outbox is still the only source for an intake review.
        activeWork: () => progression.filter(item => item.eligibility.state === 'running').map(item => item.work),
        keepAdoptionSeparate: (id: string) => {
            const tray = liveTray();
            return tray ? !tray.some(openDelivery(id)) : prerequisiteWaits.has(id);
        },
        deliveryStops,
    };
    const items = projectOutbox(state, now, reads, undefined, undefined, undefined, undefined, reservationReads);
    let filtered: HumanAction[] | undefined;
    function coveredAdoption(item: HumanAction) {
        const record = ordinaryAdoptions.get(item.id);
        if (!record) return false;
        const job = matchingAdoptionDelivery(record, [...jobs.values()]);
        if (!job || item.ticket && item.ticket !== job.key) return false;
        const id = 'ticket-job:' + job.id;
        const tray = liveTray();
        if (tray)
            return tray.some(openDelivery(id)) && !tray.some(action => action.id === item.id && action.status === 'open');
        // Direct ledger readings can still establish coverage from an open current stop and the matching scheduler entry.
        const candidates = [...jobs.values()].filter(candidate => candidate.key === job.key && candidate.status !== 'cancelled');
        if (mergeApprovalActionable(job) || candidates.every(candidate => candidate.requestedAt) &&
            candidates.some(candidate => compareDeliveryJobs(candidate, job) > 0)) return false;
        const eligibility = progression.find(entry => entry.work.projectId === projectId && entry.work.id === job.id &&
            entry.work.kind === 'delivery' && entry.stage === job.stage)?.eligibility;
        if (prerequisiteWaits.has(id) || eligibility?.state === 'running' ||
            eligibility?.state === 'waiting' && (eligibility.nextCheckAt || eligibility.writerQuotaWait)) return false;
        filtered ??= deliveryStops ? projectOutbox(state, now, deliveryStops.reads, deliveryStops.retries) : items;
        return filtered.some(openDelivery(id));
    }
    return items
        .filter(item => {
            const kind = item.id.split(':')[0];
            if (item.status !== 'open' || kind === 'dependabot' && coveredAdoption(item)) return false;
            // A ticket or intake review stopped work does not hold, such as a blocked mailbox epic or a review whose job took over, has no other reader.
            return FALLBACK.includes(kind) ? !outboxCoverage(state, projectId, item.id, covered) : !COVERED.includes(kind);
        })
        .map(item => {
            const kind = item.id.split(':')[0], record = fallbackRecord(state, projectId, item.id);
            // Keep the original cause keys when the display wording changes.
            const causeTitle = kind === 'time' ? 'Reconcile ' + item.ticket + ' hours' :
                kind === 'backlog-promotion' ? 'Read back ' + item.ticket + ' Ready promotion' : item.title;
            return {
                // An hours item is in the outbox only while its write is unconfirmed.
                subject: { projectId, kind: 'outbox', id: item.id, episode: '', stage: kind, stop: record?.stop ?? null, lastWorker: record?.lastWorker ?? '', head: record?.head ?? '', unsettledEffect: kind === 'time' || !!record && touchesUnsettled(unsettled, record.effects) },
                // A ticket's or review's title is the same template for every one of them; what stopped it is in a detail of unrecorded origin.
                cause: { source: 'outbox' as const, provider, stage: kind, kind, ...(['ticket', 'assignment'].includes(kind) ? { text: '', author: 'unknown' as const } : { text: normalizeCause(causeTitle), author: 'harness' as const }) },
                expected: EXPECTED[kind] ?? null,
                evidence: boundedEvidence(item.title),
                ...(record ? { absorbs: record.covers.filter(([kind]) => kind === 'worker').map(([kind, id]) => `${projectId}/${kind}/${id}`) } : {}),
            };
        });
};
