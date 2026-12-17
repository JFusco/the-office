import type { Member } from './contract';
import type { ExaminedRun } from './scan';
import type { ResultsWindow } from './window';
import { group } from './group';
import { runEvidence } from './evidence';

const maxDepth = 32;
const runKey = (run: ExaminedRun) => typeof run.checkpointId === 'string' ? 'checkpoint/' + run.checkpointId : 'run/' + run.id;

type Root = { key: string; depth: number; priorFailure?: string };
type Lineage = { depth: number; latestStart?: string; linkedAt?: string; linksElsewhere: boolean; originStart?: string };

function earlier(a?: string, b?: string) {
    return !a || (b && b < a) ? b : a;
}

export function scheduled(w: ResultsWindow, runs: ExaminedRun[], parentsComplete: boolean) {
    const index = w.index(runs, parentsComplete), groups = new Map<string, Member[]>();
    if (!parentsComplete) return [];
    const history = new Map<string, Lineage | null>();
    const evidence = new Map<string, ReturnType<typeof runEvidence>>();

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
        const key = runKey(run);
        let depth = 1, linksElsewhere = false;
        let latestStart: string | undefined, linkedParent: string | undefined;
        try {
            for (const id of run.supersedes) {
                const prior = index.get(id);
                const resolved = prior ? lineage(prior, path) : null;
                if (resolved === undefined) return;
                if (!resolved || resolved.depth >= maxDepth) {
                    history.set(run.id, null);
                    return null;
                }
                depth = Math.max(depth, resolved.depth + 1);
                if (runKey(prior!) !== key) {
                    linksElsewhere = true;
                    continue;
                }
                if (resolved.latestStart && (!latestStart || latestStart < resolved.latestStart)) latestStart = resolved.latestStart;
                linkedParent = earlier(linkedParent, resolved.linkedAt);
            }
        } finally {
            path.delete(run.id);
        }
        const events = runEvidence(w, run), { start } = events;
        evidence.set(run.id, events);
        // A backdated retry cannot establish a linked origin ahead of its own checkpoint ancestry.
        const orderedStart = start && (!latestStart || latestStart <= start) ? start : undefined;
        const originStart = linksElsewhere ? orderedStart : undefined;
        // A same-checkpoint retry can continue a linked failure at its exact end.
        const followsLinked = orderedStart && linkedParent && linkedParent <= orderedStart;
        const linkedAt = originStart || followsLinked ? events.failureEnd ?? orderedStart : undefined;
        if (start && (!latestStart || latestStart < start)) latestStart = start;
        const resolved = { depth, latestStart, linkedAt, linksElsewhere, originStart };
        history.set(run.id, resolved);
        return resolved;
    }

    // Runs sharing a checkpoint contribute to the same root claim. Collapse
    // same-checkpoint links here, after validating the actual run paths above.
    const claims = new Map<string, Set<string> | null>();
    const origins = new Map<string, { independent?: string; linked?: string }>();
    const failures = new Map<string, { id: string; end: string }>();
    for (const run of runs) {
        // Each copy of a duplicate ID still claims its recorded checkpoint.
        if (index.get(run.id) !== run) {
            if (typeof run.checkpointId === 'string') claims.set(runKey(run), null);
            continue;
        }
        const key = runKey(run), links = claims.get(key);
        if (links === null) continue;
        const path = lineage(run, new Set());
        if (!path) {
            claims.set(key, null);
            continue;
        }
        const parents = links ?? new Set<string>();
        for (const id of run.supersedes) {
            const prior = runKey(index.get(id)!);
            if (prior !== key) parents.add(prior);
        }
        claims.set(key, parents);
        const events = evidence.get(run.id)!;
        if (events.start) {
            const origin = origins.get(key) ?? {};
            if (path.originStart) origin.linked = earlier(origin.linked, path.originStart);
            else if (!path.linksElsewhere && !path.linkedAt && (events.failureEnd || events.members.some(m => m.status !== 'passed'))) {
                origin.independent = earlier(origin.independent, events.start);
            }
            origins.set(key, origin);
        }
        // The earliest failure end suffices to prove that a prior run finished in time.
        const end = events.failureEnd, first = failures.get(key);
        if (end && (!first || end < first.end)) failures.set(key, { id: run.id, end });
    }

    // A checkpoint that could already be hidden has its own identity. Only
    // an earlier, dated link can establish that it began as another's retry.
    for (const [key, { independent, linked }] of origins) {
        if (independent && claims.get(key)?.size && (!linked || independent <= linked)) claims.set(key, null);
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
        let original: string | undefined, depth = 1, priorFailure: string | undefined;
        try {
            for (const parent of parents) {
                const resolved = root(parent, path);
                if (resolved === undefined) return;
                if (!resolved || resolved.depth >= maxDepth || (original && original !== resolved.key)) {
                    roots.set(key, null);
                    return null;
                }
                original = resolved.key;
                priorFailure = earlier(priorFailure, earlier(resolved.priorFailure, failures.get(parent)?.end));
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
    const incomplete = new Set<string>();
    for (const run of index.values()) {
        if (!run) continue;
        const events = evidence.get(run.id), identity = root(runKey(run), new Set());
        if (!events || !identity) {
            w.invalid();
            continue;
        }
        if (!run.stepsComplete) incomplete.add(identity.key);
        const peer = failures.get(runKey(run));
        const failure = earlier(identity.priorFailure, peer?.id !== run.id ? peer?.end : undefined);
        if (events.excluded) w.invalid(events.excluded);
        if (failure && events.missingCompletion) w.invalid();
        const { start, recovery } = events;
        if (failure && start && recovery && failure <= start && failure < recovery.at) recoveries.add(recovery);
        const members = groups.get(identity.key) ?? [];
        members.push(...events.members);
        groups.set(identity.key, members);
    }
    return [...groups].flatMap(([key, members]) => {
        if (!incomplete.has(key) && members.every(member => member.status === 'passed')) {
            for (const member of members) if (recoveries.has(member)) member.status = 'repair';
        }
        return group(w, 'maintenance', w.ref('maintenance', key), members) ?? [];
    });
}
