import { realpathSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { admittedIssueIdentity, publishedFingerprint } from './ownership';
import { inspectionReads } from '../superseded-base/provider-transport';
import { canonicalProvider } from '../superseded-base/provider-proof';
import { assertDraftLane } from '../unsent-draft/facts';
import { originalGit, localGitRunner, type Execute } from '../../publication/original-git';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { PublishedTargetAdvance, PublishedTargetEpisode } from '../../../../src/contracts/published-target';

async function checkout(store: Store, job: TicketJob, head: string, execute: Execute) {
    const git = originalGit(execute, job.worktree);
    if (realpathSync(job.worktree) === realpathSync(store.project.repo) ||
        realpathSync((await git(['rev-parse', '--show-toplevel'])).trim()) !== realpathSync(job.worktree))
        throw new Error('The retained checkout root changed.');
    await verifyRepairCandidate(store.project, { ...job, head }, localGitRunner(execute));
}

/** Inspect refs, native closing link, admitted issue/PR ownership and returned field twice without journaling publication reads. */
export async function advanceProof(store: Store, job: TicketJob, episode: PublishedTargetEpisode,
    input: PublishedTargetAdvance, from: string, raw: Execute) {
    await checkout(store, job, input.retained, raw);
    const git = originalGit(raw, job.worktree);
    const parents = (await git(['show', '-s', '--format=%P', input.retained, '--'])).trim().split(' ');
    if (!isDeepStrictEqual(parents, [episode.input.baseline, input.admittedTarget])) throw new Error('The retained merge parents changed.');
    await git(['merge-base', '--is-ancestor', input.published, input.retained]);
    const read = await inspectionReads(raw, store.project.repo);
    const repo = store.project.repository, issuePath = 'repos/' + repo + '/issues/' + job.key.slice(3), prPath = 'repos/' + repo + '/pulls/' + job.pr;
    async function pass() {
        // Capture precisely the same REST responses the canonical reader validates for this pass.
        let issue: Parameters<typeof admittedIssueIdentity>[3] | undefined, pull: Parameters<typeof publishedFingerprint>[3] | undefined;
        const provider = canonicalProvider(store, job, repo, async args => {
            const result = await read(args);
            if ('value' in result && result.value && typeof result.value === 'object') {
                if (args.includes(issuePath)) issue = result.value;
                if (args.includes(prPath)) pull = result.value;
            }
            return result;
        });
        const { source, tip, remotePR, link, owner } = await provider.readPass();
        if (!issue || !pull || link !== true || owner !== 'matching' ||
            publishedFingerprint(store, job, admittedIssueIdentity(store, job, episode.input.owner, issue), pull) !== episode.ownership)
            throw new Error('The admitted provider ownership or native PR link is changed or unavailable.');
        const pr = remotePR?.fields;
        if (!pr?.sourceBound || !pr.targetBound || pr.state !== 'open' || pr.draft || remotePR?.snapshotConflict !== true ||
            source !== input.published || pr.head !== source || tip !== input.target || pr.base !== tip)
            throw new Error('The current conflicting PR, its head, or its target is changed or unavailable.');
        await assertDraftLane(store, job, raw, true);
        return { pr: { number: job.pr, head: pr.head, base: pr.base, conflicting: true as const }, refs: { candidate: source, target: tip } };
    }
    const first = await pass();
    const relationship = await canonicalProvider(store, job, repo, read).compare('checkedTarget', from, input.target);
    if (relationship !== 'advanced') throw new Error('The target is not a verified strict descendant of its predecessor.');
    const second = await pass();
    if (!isDeepStrictEqual(first, second)) throw new Error('The provider refs changed during inspection.');
    await checkout(store, job, input.retained, raw);
    return { parents, ...second, ancestry: { from, to: input.target, relationship } } as const;
}
