import type { Finding, GitHubPR, MaintenanceRun, StageResult, TicketJob, WorkTime } from '../../../src/shared';
import type { RequestContext } from '../http/context';

type DeliveryStep = Pick<TicketJob['steps'][number], 'stage'> & {
    /** Null while the worker link is awaiting its own charge. */
    workerId?: string | null;
    result?: Pick<StageResult, 'outcome' | 'commit'>;
    findings: Finding[];
};
export type ExaminedJob = Pick<TicketJob, 'id' | 'key' | 'status' | 'stage' | 'head' | 'pr' | 'requestedAt' | 'updatedAt' | 'stop' | 'retry'> & {
    steps: DeliveryStep[];
    repair: boolean;
};
export type ExaminedRun = MaintenanceRun & { linksPending: boolean };

function alternatingIndex(offset: number, length: number) {
    return offset % 2 ? (offset - 1) / 2 : length - 1 - offset / 2;
}

// Each yield reserves one entry before access. Some parents can publish a
// snapshot before all their children are examined, so completion uses exhaustion.
function cursor<T, S>(
    source: readonly T[] | undefined,
    examine: (item: T, publish: (snapshot: S) => void) => Generator,
    alternate = false,
) {
    const items: S[] = [];
    let complete = false;
    function* walk() {
        if (!Array.isArray(source)) return;
        for (let n = 0; n < source.length; n++) {
            yield;
            const index = alternate ? alternatingIndex(n, source.length) : source.length - 1 - n;
            yield* examine(source[index], snapshot => items.push(snapshot));
        }
        complete = true;
    }
    return { items, walk: walk(), complete: () => complete };
}

// Visit unproven chronology from alternating ends, while storing complete
// collections in their recorded order for stable presentation.
function* unordered<T>(source: readonly T[] | undefined, items: T[]) {
    if (!source) return;
    for (let n = 0; n < source.length; n++) {
        yield;
        const index = alternatingIndex(n, source.length);
        items[index] = source[index];
    }
}

function* delivery(job: TicketJob, publish: (snapshot: ExaminedJob) => void) {
    const { id, key, status, stage, head, pr, requestedAt, updatedAt, stop } = job;
    const snapshot: ExaminedJob = { id, key, status, stage, head, pr, requestedAt, updatedAt, stop, steps: [], repair: false };
    publish(snapshot);
    for (let i = job.steps.length - 1; i >= 0; i--) {
        yield;
        const step = job.steps[i], result = step.result;
        const examined: DeliveryStep = {
            stage: step.stage,
            result: result && { outcome: result.outcome, commit: result.commit },
            findings: [],
        };
        snapshot.steps.push(examined);
        if (Object.hasOwn(step, 'workerId')) {
            examined.workerId = null;
            yield;
            examined.workerId = step.workerId;
        }
        // A partially examined result can hide a conflicting finding status.
        const findings: Finding[] = [];
        yield* unordered(result?.findings, findings);
        examined.findings = findings;
    }
    if (Object.hasOwn(job, 'repairCycle')) {
        yield;
        const cycle = job.repairCycle;
        snapshot.repair = (cycle?.attempts ?? 0) > 0;
        const pending = cycle?.pendingFindingIds;
        for (let i = 0; pending && i < pending.length; i++) {
            yield;
            const id = pending[alternatingIndex(i, pending.length)];
            if (typeof id === 'string' && id.length > 0) snapshot.repair = true;
        }
    }
    for (const records of [job.ciRepairs, job.writerRestarts]) {
        for (let i = (records?.length ?? 0) - 1; records && i >= 0; i--) {
            yield;
            if (records[i]) snapshot.repair = true;
        }
    }
    if (Object.hasOwn(job, 'retry')) {
        yield;
        snapshot.retry = job.retry;
    }
}

function* maintenance(run: MaintenanceRun, publish: (snapshot: ExaminedRun) => void) {
    const steps: MaintenanceRun['steps'] = [], supersedes: string[] = [];
    const ids = run.supersedes ?? [];
    const snapshot = { ...run, steps, supersedes, linksPending: ids.length > 0 };
    publish(snapshot);
    for (let i = run.steps.length - 1; i >= 0; i--) {
        yield;
        steps.push(run.steps[i]);
    }
    for (let i = 0; i < ids.length; i++) {
        yield;
        supersedes.push(ids[i]);
    }
    snapshot.linksPending = false;
}

function* prInventory(pr: GitHubPR, publish: (snapshot: GitHubPR) => void) {
    const checks: GitHubPR['checks'] = [];
    yield* unordered(pr.checks, checks);
    publish({ ...pr, checks });
}

export function scan(state: RequestContext['store']['state']) {
    const jobs = cursor(state.coordination?.jobs, delivery);
    const log = cursor(state.workLog, function* (row: WorkTime, publish: (row: WorkTime) => void) { publish(row); });
    const runs = cursor(state.maintenance?.runs, maintenance);
    const prs = cursor(state.github?.prs, prInventory, true);
    const active = new Set([jobs, log, runs, prs]);
    let left = 10000, limited = false;
    while (active.size) for (const part of active) {
        if (part.walk.next().done) active.delete(part);
        // Finish already charged reads even after another cursor spends the
        // last charge. A new uncharged yield is never resumed.
        else if (left === 0) { limited = true; active.delete(part); }
        else left--;
    }
    return { jobs, log, runs, prs, limited };
}
