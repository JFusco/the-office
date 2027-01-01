import { afterEach, expect, test, vi } from 'vitest';
import { automationMergePolicy } from '../../../../server/delivery/readiness/automation-merge-policy';
import { automationMergePolicy as routedPolicy } from '../../../../server/delivery/readiness/automation-merge';
import { LinkObservationConflict } from '../../../../server/delivery/repairs/bot-redo/link-wait';
import { cleanupFakes, fakeGitHub, HEAD } from '../support/fake-github';

afterEach(cleanupFakes);

function adopted(bot: 'dependabot' | 'pin-courier' = 'dependabot') {
    const { delivery, store, candidate } = fakeGitHub();
    const job = candidate({ existingPR: true, pr: 200 });
    const courier = bot === 'pin-courier';
    const user = courier ? { login: 'pin-courier[bot]', id: 351979519 } : { login: 'dependabot[bot]' };
    const pr = {
        number: job.pr, user, draft: false,
        head: { sha: HEAD, ref: courier ? 'renovate/patch' : 'dependabot/npm/patch', repo: { full_name: store.project.repository } },
        base: { ref: store.project.target, repo: { full_name: store.project.repository } },
    };
    const adoptions = store.state.coordination!.adoptions ??= [];
    adoptions.push({ id: 'bot', issue: 5, pr: job.pr, status: 'adopted', ...(bot === 'pin-courier' ? { bot } : {}),
        title: 'Patch', url: '', detail: '', at: store.clock.now().toISOString() });
    const verification = { verified: true };
    const execute = vi.fn(async () => JSON.stringify([[
        { sha: HEAD, author: user, committer: { login: 'web-flow' }, commit: { verification } },
    ]]));
    delivery.execute = execute;
    return { job, pr, adoptions, execute, verification, check: () => automationMergePolicy(delivery, job, pr) };
}

test('the merge router exposes the same qualification policy', () => {
    expect(routedPolicy).toBe(automationMergePolicy);
});

test('only one current adoption can qualify an existing PR', async () => {
    const { job, adoptions, execute, check } = adopted();
    const record = adoptions.pop()!;
    expect(await check()).toBeNull();
    adoptions.push(record, { ...record, id: 'second' });
    expect(await check()).toBeNull();
    adoptions.pop();
    job.existingPR = false;
    expect(await check()).toBeNull();
    expect(execute).not.toHaveBeenCalled();
});

test('a changed pull, head, target, repository or Dependabot author fails before qualification', async () => {
    const { pr, execute, check } = adopted();
    const original = structuredClone(pr);
    for (const change of [
        { number: pr.number + 1 }, { head: { ...pr.head, sha: 'e'.repeat(40) } },
        { base: { ...pr.base, ref: 'other' } }, { base: { ...pr.base, repo: { full_name: 'other/repo' } } },
        { user: { login: 'another-author' } },
    ]) {
        Object.assign(pr, original, change);
        await expect(check()).rejects.toThrow(/changed/);
    }
    expect(execute).not.toHaveBeenCalled();
});

test.each(['dependabot', 'pin-courier'] as const)('%s requires verified commits and preserves its refusal type', async bot => {
    const { check, execute, verification } = adopted(bot);
    expect(await check()).toBe(bot);
    verification.verified = false;
    const error = await check().catch((reason: unknown) => reason);
    expect(error).toBeInstanceOf(Error);
    expect(error instanceof LinkObservationConflict).toBe(bot === 'pin-courier');
    expect(execute).toHaveBeenCalledTimes(2);
    expect(execute).toHaveBeenCalledWith('gh', expect.arrayContaining(['api', '--paginate']), expect.objectContaining({ readOnly: true }));
});
