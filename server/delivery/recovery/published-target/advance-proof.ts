import { checkoutReader } from '../superseded-base/checkout';
import { isDeepStrictEqual } from 'node:util';
import { admittedIssueIdentity, publishedFingerprint } from './ownership';
import { inspectionReads } from '../superseded-base/provider-transport';
import { canonicalProvider } from '../superseded-base/provider-proof';
import { assertDraftLane } from '../../stopped-card/lane-receipt';
import type { Execute } from '../../publication/original-git';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import type { PublishedTargetAdvance, PublishedTargetEpisode } from '../../../../src/contracts/published-target';

/** Inspect refs, native closing link, admitted issue/PR ownership and returned field twice without journaling publication reads. */
export async function advanceProof(store: Store, job: TicketJob, episode: PublishedTargetEpisode,
    input: PublishedTargetAdvance, from: string, raw: Execute) {
    const checkout = checkoutReader(store.project, job, raw);
    const identity = await checkout.identity();
    if (identity?.head !== input.retained || !await checkout.clean(input.retained)) throw new Error('The retained candidate changed or is dirty.');
    const merge = await checkout.parents(input.retained, episode.input.baseline);
    if (!merge || merge.target !== input.admittedTarget) throw new Error('The retained merge parents changed.');
    const parents = [merge.accepted, merge.target];
    await checkout.assertAncestor(input.published, identity.head);
    const read = await inspectionReads(raw, store.project.repo);
    const readBoard: Execute = (program, args, options) => raw(program, [...args, '--hostname', 'github.com'], options);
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
        await assertDraftLane(store, job, readBoard, true);
        return { pr: { number: job.pr, head: pr.head, base: pr.base, conflicting: true as const }, refs: { candidate: source, target: tip } };
    }
    const first = await pass();
    const relationship = await canonicalProvider(store, job, repo, read).compare('checkedTarget', from, input.target);
    if (relationship !== 'advanced') throw new Error('The target is not a verified strict descendant of its predecessor.');
    const second = await pass();
    if (!isDeepStrictEqual(first, second)) throw new Error('The provider refs changed during inspection.');
    if (!isDeepStrictEqual(identity, await checkout.identity()) || !await checkout.clean(input.retained))
        throw new Error('The retained candidate changed or is dirty.');
    return { parents, ...second, ancestry: { from, to: input.target, relationship } } as const;
}
