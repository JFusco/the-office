import { afterEach, expect, test } from 'vitest';
import { planningFixture } from '../support/planning-fixture';
import { deliveryRetryDecision } from '../../../../server/delivery/attempts/delivery-retry';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { checkCompetingCheckout, CompetingCheckout } from '../../../../server/delivery/candidate/competing-checkout';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { createCandidate } from '../../../../server/delivery/candidate/create-candidate';
import { publishCandidate } from '../../../../server/delivery/publication/publish-pr';
import { CommandFailure, type command } from '../../../../server/workers/process';

afterEach(cleanupFakes);

function checkoutFixture() {
    const f = fakeGitHub();
    const checkedOut = new Set(['codex/51-another', 'codex/50-other']);
    const execute: typeof command = async (program, args, options) => {
        if (program === 'git' && args[0] === 'for-each-ref' && args[1].includes('worktreepath')) {
            expect(options).toMatchObject({ cwd: f.store.project.repo, readOnly: true });
            expect(args.slice(2)).toEqual(['refs/heads/codex/5', 'refs/heads/codex/5-*']);
            return [...checkedOut].filter(name => name.startsWith('codex/5-')).map(name => 'refs/heads/' + name).join('\n');
        }
        return f.execute(program, args, options);
    };
    return { ...f, checkedOut, execute };
}

test('a local issue checkout prevents candidate creation before any Git write', async () => {
    const f = checkoutFixture();
    f.delivery.enqueue('GH-5', 0, 'Ready');
    const job = f.delivery.jobs[0];
    f.checkedOut.add('codex/5-interactive');
    const create = () => createCandidate(f.store, f.execute, job, f.state.issue, () => {});
    await expect(create()).rejects.toThrow('Another checkout is reserved for GH-5');
    expect(f.state.calls.some(c => c.startsWith('git worktree add'))).toBe(false);
    f.checkedOut.delete('codex/5-interactive');
    const candidate = await create();
    f.checkedOut.add(candidate.branch);
    expect((await create()).reused).toBe(true);
});

test.each(['before push', 'after push'])('a competing checkout %s prevents a duplicate draft', async phase => {
    const f = checkoutFixture(), job = f.candidate({ stage: 'draft' });
    f.checkedOut.add(job.branch);
    if (phase === 'before push') f.checkedOut.add('codex/5-other');
    const execute: typeof command = async (program, args, options) => {
        const result = await f.execute(program, args, options);
        if (program === 'git' && args[0] === 'push') f.checkedOut.add('codex/5-other');
        return result;
    };
    const publish = () => claimedDelivery(f.store, job, () => publishCandidate(f.store, execute, f.delivery.jobs, job, f.artifactRoot(job)));
    await expect(publish()).rejects.toThrow('Another checkout is reserved for GH-5');
    expect(f.state.prs).toHaveLength(0);
    expect(f.state.calls.filter(c => c.startsWith('git push'))).toHaveLength(phase === 'before push' ? 0 : 1);
    f.checkedOut.delete('codex/5-other');
    await expect(claimedDelivery(f.store, job, () => publishCandidate(f.store, f.execute, f.delivery.jobs, job, f.artifactRoot(job)))).resolves.toMatchObject({created: true});
    expect(f.state.calls.filter(c => c.startsWith('git push'))).toHaveLength(1);
});

test('a checkout appearing after candidate verification prevents writer dispatch', async () => {
    const f = planningFixture(), original = f.delivery.execute;
    let reads = 0;
    f.delivery.execute = async (program, args, options) => {
        if (program === 'git' && args[0] === 'for-each-ref' && args[1].includes('worktreepath')) {
            const own = 'refs/heads/' + f.job.branch;
            return ++reads === 1 ? own : own + '\nrefs/heads/codex/5-new-work';
        }
        return original(program, args, options);
    };
    await f.step();
    expect(f.job.detail).toContain('Another checkout is reserved for GH-5');
    expect(f.run).not.toHaveBeenCalled();
});

test('a checkout read timeout before a developer run leaves the stop eligible for its read retry', async () => {
    const f = planningFixture(), original = f.delivery.execute;
    let reads = 0;
    f.delivery.execute = async (program, args, options) => {
        if (program === 'git' && args[0] === 'for-each-ref' && args[1].includes('worktreepath')) {
            if (++reads === 2) throw new CommandFailure('Git read timed out in /private/checkout on codex/5-private', 'transient-read', true);
            return 'refs/heads/' + f.job.branch;
        }
        return original(program, args, options);
    };

    await f.step();

    expect(reads).toBe(2);
    expect(f.run).not.toHaveBeenCalled();
    expect(f.job).toMatchObject({ status: 'blocked', stop: { kind: 'transient' } });
    expect(f.job.detail).toContain('Issue checkout inventory read timed out for GH-5');
    expect(f.job.detail).not.toMatch(/private|codex\//);
    const { store } = f.delivery;
    expect(deliveryRetryDecision(store, f.job, store.clock.now())).toMatchObject({ state: 'pending', mode: 'read' });
    const writes = structuredClone(f.state.mutations);
    await scheduleStoppedCards(store, f.delivery);
    expect(f.job.stoppedCard).toBeUndefined();
    expect(store.state.coordination?.requests?.some(request => request.action === 'reconcile-stopped-card')).toBeFalsy();
    expect(f.state.mutations).toEqual(writes);
    expect(f.state.comments).toEqual([]);
});

test('a retained branch without a checkout is ignored, but an unreadable inventory stops work', async () => {
    const f = fakeGitHub(), job = f.candidate();
    await checkCompetingCheckout(async () => '\nrefs/heads/' + job.branch + '\n', f.repo, job);
    await expect(checkCompetingCheckout(async () => 'refs/heads/codex/5-competing', f.repo, job)).rejects.toBeInstanceOf(CompetingCheckout);
    await expect(checkCompetingCheckout(async () => 'bad output', f.repo, job)).rejects.toThrow('Could not verify');
    await expect(checkCompetingCheckout(async () => { throw Error('read failed'); }, f.repo, job)).rejects.toThrow('read failed');
});

test('existing PR, feature and non-GitHub work keep their own ownership checks', async () => {
    const f = fakeGitHub(), job = f.candidate();
    const featureBinding = { featureId: 'feature', itemId: 'item', approvalId: 'approval', approvalDigest: 'digest' };
    for (const override of [{ pr: 12 }, { existingPR: true }, { featureBinding }, { key: 'OTHER-5' }])
        await checkCompetingCheckout(async () => { throw Error('unexpected probe'); }, f.repo, { ...job, ...override });
});
