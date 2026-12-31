import { resolve } from 'node:path';
import { readArtifact } from '../../../store/readback-evidence';
import { majorSeal } from './evidence';
import type { Candidate } from './candidate';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';

const sha = /^[a-f0-9]{40}$/;

/** A new, separately delivered fix is cause to reassess only. It never settles a finding. */
export function landedRepairs(store: Store, job: TicketJob) {
    if (job.steps.some(s => s.stage === 'major-repair-return')) return [];
    return (store.state.coordination?.jobs ?? []).flatMap(fix => {
        if (fix.id === job.id || fix.key === job.key || !fix.pr || fix.pr === job.pr || fix.existingPR ||
            fix.stage !== 'closeout' || fix.status !== 'completed' || !fix.mergeIntentId ||
            !fix.mergeCommit || !sha.test(fix.mergeCommit) || fix.mergeAttempt?.head !== fix.head ||
            !(Date.parse(fix.requestedAt) > Date.parse(job.updatedAt!))) return [];
        const effect = store.getEffect<{ sha: string }>(fix.mergeIntentId);
        const receipt = effect?.receipt as { sha?: string; merged?: boolean } | undefined;
        return effect?.operation === 'github-merge' && effect.status === 'verified' &&
            effect.work.projectId === store.project.id && effect.work.kind === 'delivery' && effect.work.id === fix.id &&
            effect.payload.sha === fix.head && receipt?.merged === true && receipt.sha === fix.mergeCommit
            ? [fix.mergeCommit] : [];
    }).slice(-5);
}

export function reviewedBase(store: Store, job: TicketJob) {
    const qa = job.steps.at(-1);
    if (qa?.stage !== 'major-checks' || !qa.major || qa.result.commit !== job.head) return;
    const { root, candidate, seal } = qa.major;
    const read = (side: string) => JSON.parse(readArtifact(store, resolve(root, side + '.json')).bytes.toString()).sha;
    const input = { candidate, base: read('before'), after: read('after'), head: job.head };
    if (sha.test(input.base) && sha.test(input.after) && majorSeal(store, job, qa, input) === seal) return input.base;
}

/** Compare immutable first-parent diffs. A title, issue reference or unrelated advance is insufficient. */
export async function touchesUpgrade(delivery: GitHubDelivery, input: Pick<Candidate, 'after' | 'head' | 'base'>, repairs: string[], target = input.base) {
    const merge = await delivery.api('commits/' + input.after);
    if (merge.sha !== input.after || merge.parents?.length !== 2 || merge.parents[0].sha !== input.base ||
        merge.parents[1].sha !== input.head || !Array.isArray(merge.files)) return false;
    const paths = new Set(merge.files.map((f: { filename: string }) => f.filename).filter(Boolean));
    for (const commit of repairs) {
        const fix = await delivery.api('commits/' + commit);
        if (fix.sha !== commit || !Array.isArray(fix.files) ||
            !fix.files.some((f: { filename: string }) => paths.has(f.filename))) continue;
        if (commit === target) return true;
        const relation = await delivery.api('compare/' + commit + '...' + target);
        if (relation.status === 'ahead' && relation.merge_base_commit?.sha === commit) return true;
    }
    return false;
}

/** GitHub can continue serving the exact rejected test merge after the target has advanced.
 * Use that merge only to identify affected paths. The repair must be on the live target. */
export async function repairRefresh(delivery: GitHubDelivery, job: TicketJob,
    proof: { previous: string; tip: string; merge: string }, repairs: string[]) {
    const base = reviewedBase(delivery.store, job);
    if (!base || proof.previous !== base || proof.tip === base) return false;
    return touchesUpgrade(delivery, { head: job.head, base, after: proof.merge }, repairs, proof.tip);
}
