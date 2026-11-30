import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { cleanupFakes } from '../../support/fake-github';
import { harnessDraft } from '../../../../../server/delivery/publication/draft-stage';
import { inspectResumingDraft } from '../../../../../server/delivery/recovery/unsent-draft/publication';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { stoppedDraft } from './fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

async function returnedDraft(sourceLane = 'review', owners?: string[]) {
    const f = await stoppedDraft(sourceLane);
    if (owners) {
        f.job.admittedAssignees = [...owners];
        f.state.issue.assignees = owners.map(login => ({ login }));
    }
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

test('the original claimed delivery step advances its recovered draft after normal publication', async () => {
    const f = await returnedDraft();
    const delivery = new GitHubDelivery(f.store, f.engine, f.execute);
    await claimedDelivery(f.store, f.job, () => delivery.step(f.job), false);
    expect(f.job.detail).not.toContain('Error:');
    expect(f.job.stage).not.toBe('draft');
    expect(f.job.unsentDraftRecovery?.completedAt).toBeTruthy();
    expect(f.state.prs[0].head.sha).toBe(f.job.head);
    expect(f.pushed()).toBe(1);
});

test('the normal step retains a lost-response stop and settles its exact original push on operator read-back', async () => {
    const f = await returnedDraft();
    let loseResponse = true, missRead = false;
    const delivery = new GitHubDelivery(f.store, f.engine, async (program, args, opts) => {
        const out = await f.execute(program, args, opts);
        if (missRead && program === 'git' && args[0] === 'ls-remote') throw new Error('Provider read unavailable');
        if (loseResponse && program === 'git' && args[0] === 'push') throw new Error('Lost response after branch update');
        return out;
    });
    const step = () => claimedDelivery(f.store, f.job, () => delivery.step(f.job), false);
    await step();
    const saved = f.job.unsentDraftRecovery!;
    expect(f.job.status).toBe('blocked');
    expect(f.job.stop).toEqual(saved.originalStop);
    expect(saved.failure?.uncertainIntent).toBe(saved.push?.id);
    expect(f.store.getEffect(saved.push!.id)?.status).toBe('uncertain');
    loseResponse = false;
    await f.admit();
    missRead = true;
    await step();
    expect(f.store.getEffect(saved.push!.id)?.status).toBe('uncertain');
    expect(saved.failure?.uncertainIntent).toBe(saved.push!.id);
    missRead = false;
    await f.admit();
    await step();
    expect(f.store.getEffect(saved.push!.id)?.status).toBe('verified');
    expect(saved.completedAt).toBeTruthy();
    expect(f.pushed()).toBe(1);
});

test.each(['lane', 'PR'] as const)('if the %s changes during the push, stop before moving any card', async field => {
    const f = await returnedDraft();
    const run = async (program: string, args: string[], opts: any) => {
        const out = await f.execute(program, args, opts);
        if (program === 'git' && args[0] === 'push') {
            if (field === 'lane') f.state.cards[0].status = 'ready';
            else f.state.prs[0].state = 'closed';
        }
        return out;
    };
    await expect(f.publish(run)).rejects.toThrow();
    expect(f.pushed()).toBe(1);
    expect(f.store.getEffect(f.job.unsentDraftRecovery!.push!.id)?.status).toBe('verified');
    expect(f.job.unsentDraftRecovery?.completedAt).toBeUndefined();
    expect(f.state.cards[0].status).toBe(field === 'lane' ? 'ready' : 'review');
});

test('an interrupted zero-intent claim can resume after fresh validation of its returned card and refs', async () => {
    const f = await returnedDraft();
    const delivery = new GitHubDelivery(f.store, f.engine, f.execute);
    const execute = vi.spyOn(delivery, 'execute').mockRejectedValueOnce(new Error('git ls-remote exited 128: HTTP 502'));
    await claimedDelivery(f.store, f.job, () => delivery.step(f.job), false);
    execute.mockRestore();
    const saved = f.job.unsentDraftRecovery!;
    expect(saved.claim).toBeTruthy();
    expect(f.job.stop).toEqual(saved.originalStop);
    expect(f.pushed()).toBe(0);
    // Restart replaces a working status with interrupted and preserves the typed stop and persisted claim.
    f.job.status = 'interrupted';
    f.state.targetTip = f.base;
    await expect(f.admit()).rejects.toThrow();
    f.state.targetTip = f.input.target;
    await f.admit();
    expect(f.job.status).toBe('resuming-draft');
    expect(f.pushed()).toBe(0);
});


test('a human move after board intent preparation stops the final board write', async () => {
    const f = await returnedDraft('progress');
    const item = f.job.stoppedCard!.route!.item;
    const id = `harness:${f.job.id}:draft:${f.job.head}:in-review:lane:${item}`;
    await expect(f.publish((program, args, opts) => {
        if (f.store.getEffect(id)?.status === 'prepared') f.state.cards[0].status = 'ready';
        return f.execute(program, args, opts);
    })).rejects.toThrow('person changed');
    expect(f.pushed()).toBe(1);
    expect(f.state.cards[0].status).toBe('ready');
    expect(f.store.getEffect(id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
});

test.each([['progress', false], ['review', false], ['progress', true]] as const)(
    'rechecks recovered draft owners in %s when a co-owner remains: %s', async (lane, retained) => {
        const f = await returnedDraft(lane, ['OwnerOne', 'OwnerTwo']);
        const item = f.job.stoppedCard!.route!.item;
        const move = `harness:${f.job.id}:draft:${f.job.head}:in-review:lane:${item}`;
        const push = `harness:${f.job.id}:push:${f.job.head}`;
        let changed = false;
        const publish = () => f.publish(async (program, args, options) => {
            const value = await f.execute(program, args, options);
            if (!changed && f.store.getEffect(push)?.status === 'verified' && program === 'gh' &&
                args[1] === 'graphql' && options?.input?.includes('SingleSelectValue{optionId field')) {
                changed = true;
                f.state.issue.assignees = [{ login: retained ? 'OwnerTwo' : 'NewOwner' }];
            }
            return value;
        });
        if (retained) {
            await expect(publish()).resolves.toMatchObject({ outcome: 'passed' });
            expect(f.job.unsentDraftRecovery?.completedAt).toBeTruthy();
        } else {
            await expect(publish()).rejects.toThrow('Issue no longer belongs');
            await expect(publish()).rejects.toThrow('Issue no longer belongs');
            expect(f.job.unsentDraftRecovery?.completedAt).toBeFalsy();
        }
        expect(changed).toBe(true);
        expect(f.pushed()).toBe(1);
        expect(f.store.getEffect(push)).toMatchObject({ status: 'verified', receipt: { head: f.job.head } });
        expect(f.state.cards[0].status).toBe(retained ? 'review' : lane);
        expect(f.state.mutations.filter(m => m.method === 'GRAPHQL' && JSON.parse(m.args[0]).mutation === move)).toHaveLength(retained ? 1 : 0);
    });

test.each(['progress', 'review'])('keeps the card revision authoritative during the last owner read in %s', async lane => {
    const f = await returnedDraft(lane, ['Owner']);
    const push = `harness:${f.job.id}:push:${f.job.head}`;
    const move = `harness:${f.job.id}:draft:${f.job.head}:in-review:lane:${f.job.stoppedCard!.route!.item}`;
    let changed = false;
    await expect(f.publish(async (program, args, options) => {
        const output = await f.execute(program, args, options);
        if (!changed && f.store.getEffect(push)?.status === 'verified' && (lane === 'review' || f.store.getEffect(move)?.status === 'prepared') &&
            program === 'gh' && args[1]?.endsWith('/issues/5')) {
            f.state.cards[0].editedAt = '2026-12-01T00:00:00Z';
            changed = true;
        }
        return output;
    })).rejects.toThrow(/card|revision/i);
    expect(changed).toBe(true);
    expect(f.pushed()).toBe(1);
    expect(f.job.unsentDraftRecovery?.completedAt).toBeFalsy();
    expect(f.state.mutations.filter(m => m.method === 'GRAPHQL' && JSON.parse(m.args[0]).mutation === move)).toHaveLength(0);
});
