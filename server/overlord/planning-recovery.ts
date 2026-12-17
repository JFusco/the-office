import { inspectRejectedPlan } from '../incidents/action-planning';
import { subjectKey } from '../../src/contracts/incidents';
import type { ProgressionItem } from '../../src/contracts/work';
import { planningRejection } from '../delivery/pipeline/planning-reroute';
import { repairWaitFor } from '../incidents/repair/repair-wait';
import { captureLearning } from '../knowledge/learning-events';
import { harperSource } from '../knowledge/review-material';
import type { Store } from '../store/store';
import type { eligibleSubjects, RecoveryCase } from './recovery-cases';
import { digest } from './repair-case';

type Route = 'planningWorker' | 'planningHarness';

/** Only a fresh, unowned, fully bound request reaches the journal. Observation of a legacy stop is read-only. */
export function planningCases(store: Store, items: ProgressionItem[], subjects: ReturnType<typeof eligibleSubjects>): RecoveryCase[] {
    const { state, project } = store;
    const cases: RecoveryCase[] = [];
    for (const { work, stage, eligibility } of items) {
        if (work.kind !== 'delivery' || work.projectId !== project.id || stage !== 'implement' || eligibility.state !== 'blocked') continue;
        const match = subjects.get(subjectKey(work));
        if (!match || match.stage !== stage || repairWaitFor(state, work, stage, store.clock.now())) continue;
        const job = state.coordination?.jobs?.find(row => row.id === work.id);
        if (job && inspectRejectedPlan(store, job)) {
            if (state.coordination?.pickup?.enabled === false) continue;
            const key = digest(['planningRestart', project.id, job.id]);
            const evidence = digest([match.id, match.digest, job]);
            cases.push({ projectId: project.id, id: job.id, route: 'planningRestart', key, evidence, rows: [work], incidents: [match.id] });
            continue;
        }
        if (!state.knowledge?.enabled || !job || !job.stop?.planningReroute || harperSource(store, { kind: 'job', id: job.id }, job.key)) continue;
        const cause = planningRejection(job);
        if (cause !== 'worker' && cause !== 'harness') continue;
        const route = cause === 'worker' ? 'planningWorker' : 'planningHarness';
        const key = digest(['planning', project.id, job.key, job.id, job.stop.at]);
        const evidence = digest([match.id, match.digest, route, job.stop.planningReroute]);
        cases.push({ projectId: project.id, id: job.id, route, key, evidence, rows: [work], incidents: [match.id] });
    }
    return cases;
}

export function planningHold(route: Route) {
    return { state: 'held' as const, reason: route === 'planningWorker'
        ? 'Planning request had unresolved blocking findings. Referred to Harper for guidance. Ticket remains blocked.'
        : 'A pre-work planning request with advisory findings was rejected. Referred for harness review. Ticket remains blocked.' };
}

/** The decision and its material learning event commit together. No provider, ticket or retry mutation. */
export function teachPlanning(store: Store, item: RecoveryCase, route: Route) {
    const job = store.state.coordination?.jobs?.find(row => row.id === item.id);
    const worker = route === 'planningWorker';
    if (!job?.stop?.planningReroute || planningRejection(job) !== (worker ? 'worker' : 'harness'))
        throw Error('Planning evidence changed');
    const { advisory, blocking, unknown } = job.stop.planningReroute;
    const guidance = worker
        ? 'Resolve blocking findings or report the blocker before requesting a planning change. Keep review and validation.'
        : 'Investigate a harness correction for a rejected pre-work plan with only advisory findings. Do not teach a worker workaround.';
    captureLearning(store, { kind: 'job', id: job.id }, job.key, 'implement', item.key, {
        outcome: 'blocked', cause: route, decision: worker ? 'review worker guidance' : 'review harness correction',
        advisory, blocking, unknown, guidance,
    }, guidance, 'work', true);
}
