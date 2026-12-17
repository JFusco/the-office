import type { Finding, GitHubPR, MaintenanceRun, StageResult, TicketJob, WorkTime } from '../../../src/shared';
import type { RequestContext } from '../http/context';

type DeliveryStep = Pick<TicketJob['steps'][number], 'stage'> & {
    /** Null while the worker link is awaiting its own charge. */
    workerId?: string | null;
    result?: Pick<StageResult, 'outcome' | 'commit'>;
    /** Published only after the entire finding list has been examined. */
    findings?: Finding[];
};
export type ExaminedJob = Pick<TicketJob, 'id' | 'key' | 'status' | 'stage' | 'head' | 'pr' | 'branch' | 'worktree' |
    'candidateBase' | 'repairReason' | 'requestedAt' | 'updatedAt' | 'stop' | 'retry'> & {
    steps: DeliveryStep[];
    workerLinksComplete: boolean;
    ciRepairs: NonNullable<TicketJob['ciRepairs']>;
    writerRestarts: NonNullable<TicketJob['writerRestarts']>;
};
export type ExaminedRun = Pick<MaintenanceRun, 'id' | 'checkpointId' | 'status' | 'requestedAt' | 'startedAt' | 'endedAt' | 'steps'> & {
    supersedes: string[];
    linksPending: boolean;
    stepsComplete: boolean;
};
export type ExaminedPR = { number: number; head?: string; checks?: GitHubPR['checks'] };

const isRow = (value: unknown) => value !== null && typeof value === 'object' && !Array.isArray(value);

function alternatingIndex(offset: number, length: number) {
    return offset % 2 ? (offset - 1) / 2 : length - 1 - offset / 2;
}

// Each yield reserves one entry before access. Some parents can publish a
// snapshot before all their children are examined, so completion uses exhaustion.
function cursor<T, S>(
    source: readonly T[] | undefined,
    examine: (item: T, publish: (snapshot: S) => void, reject: () => void) => Generator,
    alternate = false,
) {
    const items: S[] = [];
    let complete = false, read = 0, rejected = 0;
    const reject = () => { rejected++; };
    function* walk() {
        if (!Array.isArray(source)) return;
        for (let n = 0; n < source.length; n++) {
            yield;
            const index = alternate ? alternatingIndex(n, source.length) : source.length - 1 - n;
            const item = source[index];
            read++;
            if (!isRow(item)) { reject(); continue; }
            yield* examine(item, snapshot => items.push(snapshot), reject);
        }
        complete = true;
    }
    return { items, walk: walk(), complete: () => complete, rejected: () => rejected,
        parentsComplete: () => Array.isArray(source) && read === source.length };
}

// Visit unproven chronology from alternating ends, while storing complete
// collections in their recorded order for stable presentation.
function* unordered<T>(source: readonly T[], items: T[]) {
    for (let n = 0; n < source.length; n++) {
        yield;
        const index = alternatingIndex(n, source.length);
        items[index] = source[index];
    }
}

function* recent<T>(source: readonly T[], reject: () => void, items: T[] = []) {
    if (!Array.isArray(source)) { reject(); return items; }
    for (let i = source.length - 1; i >= 0; i--) {
        yield;
        const item = source[i];
        if (isRow(item)) items.push(item);
        else reject();
    }
    return items;
}

function* delivery(job: TicketJob, publish: (snapshot: ExaminedJob) => void, reject: () => void) {
    const { id, key, status, stage, head, pr, branch, worktree, candidateBase, repairReason, requestedAt, updatedAt, stop, steps } = job;
    const snapshot: ExaminedJob = { id, key, status, stage, head, pr, branch, worktree, candidateBase, repairReason, requestedAt, updatedAt,
        stop, steps: [], workerLinksComplete: false, ciRepairs: [], writerRestarts: [] };
    publish(snapshot);
    if (!Array.isArray(steps)) reject();
    for (let i = Array.isArray(steps) ? steps.length - 1 : -1; i >= 0; i--) {
        yield;
        const step = steps[i];
        if (!isRow(step)) { reject(); continue; }
        const result = step.result;
        const examined: DeliveryStep = {
            stage: step.stage,
            result: result && { outcome: result.outcome, commit: result.commit },
        };
        snapshot.steps.push(examined);
        if (Object.hasOwn(step, 'workerId')) {
            examined.workerId = null;
            yield;
            examined.workerId = step.workerId ?? null;
        }
        if (i === 0) snapshot.workerLinksComplete = true;
        // A partially examined result can hide a conflicting finding status.
        const reports = result?.findings;
        if (reports !== undefined && !Array.isArray(reports)) { reject(); continue; }
        const findings: Finding[] = [];
        yield* unordered(reports ?? [], findings);
        examined.findings = findings;
    }
    snapshot.workerLinksComplete = Array.isArray(steps);
    // A cycle and its pending IDs consume scan budget but have no event time.
    if (Object.hasOwn(job, 'repairCycle')) {
        yield;
        const pending = job.repairCycle?.pendingFindingIds;
        if (pending !== undefined && !Array.isArray(pending)) reject();
        else for (let i = 0; pending && i < pending.length; i++) {
            yield;
            const id = pending[alternatingIndex(i, pending.length)];
            if (typeof id !== 'string' || !id) reject();
        }
    }
    const ci = job.ciRepairs, restarts = job.writerRestarts;
    // An unread copy could contradict any identity in its collection. Publish each only on exhaustion.
    if (ci !== undefined) snapshot.ciRepairs = yield* recent(ci, reject);
    if (restarts !== undefined) snapshot.writerRestarts = yield* recent(restarts, reject);
    if (Object.hasOwn(job, 'retry')) {
        yield;
        snapshot.retry = job.retry;
    }
}

function* maintenance(run: MaintenanceRun, publish: (snapshot: ExaminedRun) => void, reject: () => void) {
    const { id, checkpointId, status, requestedAt, startedAt, endedAt, supersedes = [] } = run;
    const snapshot: ExaminedRun = { id, checkpointId, status, requestedAt, startedAt, endedAt, steps: [], stepsComplete: false,
        supersedes: [], linksPending: !Array.isArray(supersedes) || supersedes.length > 0 };
    publish(snapshot);
    const steps = run.steps;
    yield* recent(steps, reject, snapshot.steps);
    snapshot.stepsComplete = Array.isArray(steps) && snapshot.steps.length === steps.length;
    if (!Array.isArray(supersedes)) return;
    for (let i = 0; i < supersedes.length; i++) {
        yield;
        snapshot.supersedes.push(supersedes[i]);
    }
    snapshot.linksPending = false;
}

function* prInventory(pr: GitHubPR, publish: (snapshot: ExaminedPR) => void) {
    const { number, head, checks: source } = pr;
    if (!Array.isArray(source)) { publish({ number, head }); return; }
    const checks: GitHubPR['checks'] = [];
    yield* unordered(source, checks);
    publish({ number, head, checks });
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
