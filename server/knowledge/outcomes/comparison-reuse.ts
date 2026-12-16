import { resolve } from 'node:path';
import type { TicketJob } from '../../../src/shared';
import { writerHandoffSchema, type DeclaredReviewInput, type WriterHandoff } from '../../delivery/pipeline/technical-review/assignment';
import { pathWithin } from '../../delivery/pipeline/technical-review/artifacts';
import { deliveryInputSha256 } from '../../github/delivery-inputs';
import { digest } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { range } from '../sharing/methods';
import { methodKey, type CheckResult } from './observed';
import { checkUpstreamWindow } from './upstream-window';

interface ConfirmedWindows {
    scope: string;
    check: typeof checkUpstreamWindow;
    decisions: Map<string, CheckResult>;
}

// One scope per accepted writer, at most one entry per declared input. Never persist raw bytes or decisions.
const confirmed = new WeakMap<WriterHandoff, ConfirmedWindows>();

function scopeOf(store: Store, job: TicketJob, writer: WriterHandoff, eventId: string, source: string) {
    const { project } = store, checks = job.approach?.checks;
    if (project.provider !== 'github' || !project.id || !project.repo || !project.target ||
        !/^[\w.-]+\/[\w.-]+$/.test(project.repository) || !job.id || !job.key || !eventId ||
        !/^[a-f0-9]{40}$/.test(job.candidateBase ?? '') || !writerHandoffSchema.safeParse(writer).success ||
        !writer.claim.trim() || !writer.attempt || job.head !== writer.candidate.head ||
        job.branch !== writer.candidate.branch || job.worktree !== writer.candidate.worktree ||
        !pathWithin(resolve(store.dataRoot, 'sessions', writer.attempt), writer.savedResult.path) ||
        !Array.isArray(checks) || !checks.length || checks.some(check => typeof check !== 'string' || !check.trim())) return;

    // source is the digest of the full accepted handoff, including checkout, claim, result and every artifact.
    return digest({
        project: [project.id, project.provider, project.repository, project.repo, project.target, store.dataRoot],
        candidate: [job.id, job.key, job.head, job.candidateBase, source],
        acceptance: [eventId, deliveryInputSha256(store, job.key), job.approach, project.checks, methodKey(range)],
        runtime: [process.versions.node, process.versions.v8, process.platform, process.arch],
    });
}

/** Only the optional linear-history evaluation can be shared. The caller verifies each owned copy first,
 * including separate declarations for the same original file. Historical handoffs still get a fresh check. */
export function comparisonEvaluator(store: Store, job: TicketJob, writer: WriterHandoff, eventId: string) {
    const source = 'writer-handoff:' + digest(writer);
    const scope = scopeOf(store, job, writer, eventId, source);
    const check = checkUpstreamWindow;
    let cache = confirmed.get(writer);
    if (!scope) {
        confirmed.delete(writer);
        cache = undefined;
    } else if (cache?.scope !== scope || cache.check !== check) {
        cache = { scope, check, decisions: new Map() };
        confirmed.set(writer, cache);
    }

    function evaluate(item: DeclaredReviewInput, start: string, end: string, verified: Buffer): CheckResult {
        // checkInput already rehashed these bytes against expectedSha256 for this declaration.
        const key = digest([start, end, item.locator, item.producer, item.path, item.expectedSha256, verified.length]);
        const prior = cache?.decisions.get(key);
        if (prior) return { ...prior };
        let raw: unknown;
        try { raw = JSON.parse(verified.toString('utf8')); }
        catch { /* The retained comparison is unreadable as JSON. */ }
        const decision = check(start, end, raw);
        if (decision.result === 'confirmed') cache?.decisions.set(key, { ...decision });
        return decision;
    }
    return { source, evaluate };
}
