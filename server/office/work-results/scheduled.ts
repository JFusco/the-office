import type { MaintenanceRun } from '../../../src/shared';
import type { Member } from './contract';
import type { ExaminedRun } from './scan';
import type { ResultsWindow } from './window';
import { group } from './group';

const maxDepth = 32;
const runKey = (run: MaintenanceRun) => run.checkpointId ? 'checkpoint/' + run.checkpointId : 'run/' + run.id;
const stopStatus = (run: MaintenanceRun) => run.status === 'blocked' || run.status === 'interrupted' ? run.status : undefined;

type Lineage = { depth: number; checkpointLeaf: boolean };
type Root = { key: string; depth: number; priorFailure: boolean };

function runEnd(w: ResultsWindow, run: MaintenanceRun, age?: number) {
    const start = w.date(run.startedAt || run.requestedAt, age), end = w.date(run.endedAt, age);
    return start && end && start <= end ? end : undefined;
}

// A dated failure can establish a retry even after the failure leaves the window.
function datedFailure(w: ResultsWindow, run: MaintenanceRun) {
    const datedEnd = !!runEnd(w, run, Infinity);
    return (!!stopStatus(run) && datedEnd) || run.steps.some(step => {
        const outcome = step.result?.outcome;
        if (outcome !== 'blocked' && outcome !== 'reroute') return false;
        return step.at ? !!w.date(step.at, Infinity) : datedEnd;
    });
}

export function scheduled(w: ResultsWindow, runs: ExaminedRun[], complete: boolean) {
    const index = w.index(runs), groups = new Map<string, Member[]>();
    const history = new Map<string, Lineage | null>();

    // Undefined means this particular walk ran out of depth. A shorter walk
    // can still establish the suffix, so only cache conclusive results.
    function lineage(run: ExaminedRun, path: Set<string>): Lineage | null | undefined {
        if (run.linksPending || path.has(run.id)) return null;
        if (path.size >= maxDepth) return;
        const cached = history.get(run.id);
        if (cached !== undefined) return cached;
        const checkpoint = run.checkpointId;
        if (checkpoint !== undefined && (typeof checkpoint !== 'string' || !checkpoint || checkpoint.length > 256)) return null;

        path.add(run.id);
        let depth = 1, checkpointLeaf = !!checkpoint && !run.supersedes?.length;
        try {
            for (const id of run.supersedes ?? []) {
                const prior = index.get(id);
                const resolved = prior ? lineage(prior, path) : null;
                if (resolved === undefined) return;
                if (!resolved || resolved.depth >= maxDepth) {
                    history.set(run.id, null);
                    return null;
                }
                depth = Math.max(depth, resolved.depth + 1);
                checkpointLeaf ||= resolved.checkpointLeaf;
            }
        } finally {
            path.delete(run.id);
        }
        const resolved = { depth, checkpointLeaf };
        history.set(run.id, resolved);
        return resolved;
    }

    // Runs sharing a checkpoint contribute to the same root claim. Collapse
    // same-checkpoint links here, after validating the actual run paths above.
    const claims = new Map<string, Set<string> | null>();
    const failures = new Map<string, Set<string>>();
    for (const run of index.values()) {
        if (!run) continue;
        const key = runKey(run), links = claims.get(key);
        if (links === null) continue;
        const path = lineage(run, new Set());
        if (!path) {
            claims.set(key, null);
            continue;
        }
        const parents = links ?? new Set<string>();
        for (const id of run.supersedes ?? []) {
            const prior = runKey(index.get(id)!);
            if (prior !== key) parents.add(prior);
        }
        claims.set(key, parents);
        if ((complete || !path.checkpointLeaf) && datedFailure(w, run)) {
            const ids = failures.get(key) ?? new Set<string>();
            ids.add(run.id);
            failures.set(key, ids);
        }
    }

    const roots = new Map<string, Root | null>();
    function root(key: string, path: Set<string>): Root | null | undefined {
        if (path.has(key)) return null;
        if (path.size >= maxDepth) return;
        const cached = roots.get(key);
        if (cached !== undefined) return cached;
        const parents = claims.get(key);
        if (!parents) return null;

        path.add(key);
        let original: string | undefined, depth = 1, priorFailure = false;
        try {
            for (const parent of parents) {
                const resolved = root(parent, path);
                if (resolved === undefined) return;
                if (!resolved || resolved.depth >= maxDepth || (original && original !== resolved.key)) {
                    roots.set(key, null);
                    return null;
                }
                original = resolved.key;
                priorFailure ||= resolved.priorFailure || failures.has(parent);
                depth = Math.max(depth, resolved.depth + 1);
            }
        } finally {
            path.delete(key);
        }
        const resolved = { key: original ?? key, depth, priorFailure };
        roots.set(key, resolved);
        return resolved;
    }

    const recoveries = new Set<Member>();
    for (const run of index.values()) {
        if (!run) continue;
        const path = history.get(run.id), identity = root(runKey(run), new Set());
        // An unexamined run of the terminal checkpoint could change its root.
        if (!path || !identity || (!complete && (path.checkpointLeaf || identity.key.startsWith('checkpoint/')))) {
            w.invalid();
            continue;
        }
        const key = identity.key, members = groups.get(key) ?? [];
        // A run cannot be its own retry, even when one of its steps expired.
        const peers = failures.get(runKey(run));
        const retry = identity.priorFailure || (peers && (peers.size > 1 || !peers.has(run.id)));
        const ended = runEnd(w, run);
        let recovery: Member | undefined, failedStep = false;
        for (const step of run.steps) {
            const at = step.at ? w.date(step.at) : ended;
            if (!at || !step.result || !['passed', 'blocked', 'reroute'].includes(step.result.outcome)) { w.invalid(); continue; }
            const member: Member = { source: 'maintenance', status: step.result.outcome, at, findings: [], fallback: !step.at };
            members.push(member);
            if (member.status !== 'passed') failedStep = true;
            else if (!member.fallback && (!recovery || at > recovery.at)) recovery = member;
        }
        const stopped = stopStatus(run);
        if (stopped || run.status === 'completed') {
            if (ended) {
                const member: Member = { source: 'maintenance', at: ended, status: stopped ?? 'passed', findings: [], fallback: true };
                if (!stopped) recovery = member;
                members.push(member);
            } else if (stopped || retry || failedStep) w.invalid();
        }
        if (retry && recovery) recoveries.add(recovery);
        groups.set(key, members);
    }
    return [...groups].flatMap(([key, members]) => {
        if (members.every(member => member.status === 'passed')) {
            for (const member of members) if (recoveries.has(member)) member.status = 'repair';
        }
        return group(w, 'maintenance', w.ref('maintenance', key), members) ?? [];
    });
}
