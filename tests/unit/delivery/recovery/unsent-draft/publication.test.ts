import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { cleanupFakes } from '../../support/fake-github';
import { harnessDraft } from '../../../../../server/delivery/publication/draft-stage';
import { inspectResumingDraft } from '../../../../../server/delivery/recovery/unsent-draft/publication';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { stoppedDraft } from './fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

async function returnedDraft() {
    const f = await stoppedDraft();
    await f.admit();
    await f.reconcileCard();
    const publish = (execute = f.execute) => {
        const delivery = new GitHubDelivery(f.store, f.engine, execute);
        return claimedDelivery(f.store, f.job, async () => {
            await inspectResumingDraft(f.store, f.job, execute);
            return harnessDraft(delivery, f.job, f.root);
        });
    };
    const pushed = () => f.provider.filter(cmd => cmd.startsWith('git push ')).length;
    return { ...f, publish, pushed };
}

test('normal draft publishes once under its claim after the verified card return', async () => {
    const f = await returnedDraft();
    expect(f.state.cards[0].status).toBe('review');
    expect(f.job.stoppedCard?.phase).toBe('released');
    await expect(f.publish()).resolves.toMatchObject({ outcome: 'passed' });
    expect(f.job.unsentDraftRecovery?.completedAt).toBeTruthy();
    expect(f.state.prs[0].head.sha).toBe(f.job.head);
    expect(f.store.getEffect(f.job.unsentDraftRecovery!.push!.id)).toMatchObject({ status: 'verified', receipt: { head: f.job.head } });
    expect(f.pushed()).toBe(1);
});

test('a moved target or a human lane change cannot publish the candidate', async () => {
    const f = await returnedDraft();
    f.state.targetTip = f.base;
    await expect(f.publish()).rejects.toThrow();
    f.state.targetTip = f.input.target;
    f.state.cards[0].status = 'ready';
    await expect(f.publish()).rejects.toThrow('person changed');
    expect(f.pushed()).toBe(0);
});

test('preflight rechecks the pinned refs after intent preparation and records zero dispatches', async () => {
    const f = await returnedDraft(), id = `harness:${f.job.id}:push:${f.job.head}`;
    await expect(f.publish((program, args, opts) => {
        if (program === 'git' && args[0] === 'ls-remote' && f.store.getEffect(id)?.status === 'prepared') f.state.targetTip = f.base;
        return f.execute(program, args, opts);
    })).rejects.toThrow();
    expect(f.store.getEffect(id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(f.pushed()).toBe(0);
});

test('an already advanced PR without an original push intent cannot satisfy the recovery', async () => {
    const f = await returnedDraft();
    f.state.prs[0].head.sha = f.job.head;
    f.state.remote[f.job.branch] = f.job.head;
    await expect(f.publish()).rejects.toThrow();
    expect(f.pushed()).toBe(0);
});

test('interruption after dispatch permits only original-effect read-back on the same candidate', async () => {
    const f = await returnedDraft();
    await f.publish();
    const saved = f.job.unsentDraftRecovery!, id = saved.push!.id;
    // The provider received the push, but the controller exited before saving its read-back and advancing the job.
    delete saved.completedAt;
    f.store.putEffect({ ...f.store.getEffect(id)!, status: 'uncertain', verifiedAt: '', receipt: null });
    f.job.status = 'interrupted';
    await f.admit();
    await f.publish();
    expect(f.store.getEffect(id)).toMatchObject({ status: 'verified', receipt: { head: f.job.head } });
    expect(f.pushed()).toBe(1);
});
