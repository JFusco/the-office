import type { FixtureIdentity } from '../../support/marker-publication';
import { expect, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import * as identity from '../../../../../server/office/release-identity';
import { continuePublishedDraft } from '../../../../../server/delivery/recovery/unsent-draft/continue-published';
import { draftLaneReceipt } from '../../../../../server/delivery/recovery/unsent-draft/facts';
import { reviewedDraft } from '../stale-draft/reviewed-draft-fixture';
import type { Execute } from '../../../../../server/delivery/publication/original-git';

/** Persist the old mismatch after GitHub receives the one push. Then serve the corrective release. */
export async function historicalStop(fixtureIdentity?: FixtureIdentity) {
    const f = await reviewedDraft('progress', { onDisk: true, identity:fixtureIdentity });
    await f.stage(); await f.stage();
    const id = f.job.id, head = f.job.head;
    const stopAfterPush: Execute = async (program, args, options) => {
        const result = await f.execute(program, args, options);
        if (program === 'git' && args[0] === 'push') f.state.prs[0].base.sha = '0'.repeat(40);
        return result;
    };
    const original = new GitHubDelivery(f.store, f.engine, stopAfterPush);
    await claimedDelivery(f.store, f.job, () => original.step(f.job), false);
    expect(f.job).toMatchObject({ stage:'draft', status:'blocked', detail:'Error: The authorized PR or target changed during publication' });
    f.state.prs[0].base.sha = f.input.target;
    const reopened = f.reopen();
    const job = reopened.delivery.jobs.find(j => j.id === id)!;
    const saved = job.unsentDraftRecovery!, push = saved.push!;
    expect(reopened.store.getEffect(push.id)).toMatchObject({status:'verified',receipt:{ head }});
    const release = { ...f.release(), commit:'8'.repeat(40), hash:'b'.repeat(64) };
    vi.mocked(identity.releaseIdentity).mockImplementation(({ loadedHash }) => loadedHash === release.hash
        ? release : { status:'unknown',reason:'fixture loaded hash mismatch' });
    const packet = { job:id, stop:saved.card.id, failureAt:saved.failure!.at, claim:push.claim, push:push.id, head,
        target:f.input.target, pr:job.pr, revision:draftLaneReceipt(reopened.store,job,true).revision, fromRelease:f.input.release, release:release.commit };
    const admit = (execute: Execute = f.execute) => continuePublishedDraft(reopened.store, job.key, packet, execute, () => release);
    const step = (execute: Execute = f.execute) => claimedDelivery(reopened.store, job, () => new GitHubDelivery(reopened.store,reopened.engine,execute).step(job), false);
    const pushes = () => f.provider.filter(c => c.startsWith('git push ')).length;
    const writes = () => f.state.mutations.filter(m => m.method === 'GRAPHQL' && JSON.parse(m.args[0]).mutation?.includes(':in-review:lane:')).length;
    return { ...f, ...reopened, job, packet, admit, step, pushes, writes, replacement:release };
}
