import { afterEach, expect, test, vi } from 'vitest';
import { planningFixture } from '../support/planning-fixture';
import { refusalFixture } from '../support/refusal-fixture';
import { deliveryRetryDecision } from '../../../../server/delivery/attempts/delivery-retry';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { checkCompetingCheckout, CompetingCheckout } from '../../../../server/delivery/candidate/competing-checkout';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { createCandidate } from '../../../../server/delivery/candidate/create-candidate';
import { publishCandidate } from '../../../../server/delivery/publication/publish-pr';
import { CommandFailure, type command } from '../../../../server/workers/process';
import { runStoppedCardRequest } from '../../../../server/delivery/stopped-card/reconcile';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { SessionBridge, type LiveSession } from '../../../../server/workers/session-bridge';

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
    const { store } = f.delivery;
    let reads = 0, reserved = true;
    f.delivery.execute = async (program, args, options) => {
        if (program === 'git' && args[0] === 'for-each-ref' && args[1].includes('worktreepath')) {
            const own = 'refs/heads/' + f.job.branch;
            return ++reads === 1 || !reserved ? own : own + '\nrefs/heads/codex/5-new-work';
        }
        return original(program, args, options);
    };
    await f.step();
    expect(f.job.detail).toContain('Another checkout is reserved for GH-5');
    expect(f.run).not.toHaveBeenCalled();
    const originalStop = { detail: f.job.detail, stop: structuredClone(f.job.stop) };
    const writes = f.state.mutations.length;
    await scheduleStoppedCards(store, f.delivery);
    expect(f.job.stoppedCard).toBeUndefined();
    expect(f.state.mutations).toHaveLength(writes);
    expect(f.state.comments).toEqual([]);

    reserved = false;
    f.state.cards[0].status = 'review';
    await scheduleStoppedCards(store, f.delivery);
    const request = store.state.coordination!.requests!.find(r => r.action === 'reconcile-stopped-card')!;
    request.status = 'working';
    const claim = store.claimWork({ kind: 'reconciliation', projectId: store.project.id, id: request.id }, 'fixture', request.action, 'delivery')!;
    await withAssignment(claim, 'delivery', () => runStoppedCardRequest(f.delivery, request));
    store.finishClaim(claim.id, 'completed');
    request.status = 'completed';
    store.save();
    expect(f.job).toMatchObject(originalStop);
    expect(f.job.stoppedCard?.phase).toBe('commented');
    expect(f.state.cards[0].status).toBe('block');
    expect(f.state.mutations.slice(writes).map(m => m.method)).toEqual(['GRAPHQL', 'POST']);
    expect(f.state.comments).toHaveLength(1);
    expect(f.state.comments[0].body).toContain('Another checkout was reserved for GH-5 when delivery stopped.');
    expect(f.state.comments[0].body).not.toContain('Another checkout is reserved');
    await scheduleStoppedCards(store, f.delivery);
    expect(request.status).toBe('completed');
    expect(f.state.mutations).toHaveLength(writes + 2);
});

test.each([false, true])('the final Git read is followed by a job-scoped session check, competing session=%s', async competing => {
    const f = planningFixture(), { store } = f.delivery, original = f.delivery.execute;
    const bridge = new SessionBridge(() => [store]);
    const own: LiveSession = { id: 'own', provider: 'office', status: 'active', cwd: store.project.repo,
        project: store.project.id, requestId: f.job.id, ticket: f.job.key, title: 'Current writer', branch: '', source: 'fixture' };
    bridge.current = { observedAt: new Date().toISOString(), expiresAt: new Date(Date.now() + 60_000).toISOString(),
        complete: true, sources: [], sessions: [own] };
    const forProject = vi.spyOn(bridge, 'forProject');
    let reads = 0, writes = 0;
    f.delivery.execute = async (program, args, options) => {
        if (program === 'git' && args[0] === 'for-each-ref' && args[1].includes('worktreepath')) {
            if (++reads === 2) {
                if (competing) bridge.current.sessions.push({ ...own, id: 'other', requestId: 'other-job' });
                f.delivery.sessionBridge = bridge;
                writes = f.state.mutations.length;
            }
            return 'refs/heads/' + f.job.branch;
        }
        return original(program, args, options);
    };
    expect(bridge.forProject(store, f.job.key, f.job.id).ownership.status).toBe('clear');
    forProject.mockClear();
    await f.step();
    expect(reads).toBe(2);
    expect(forProject).toHaveBeenCalledWith(store, f.job.key, f.job.id);
    if (competing) {
        expect(f.run).not.toHaveBeenCalled();
        expect(f.job.status).toBe('blocked');
        expect(f.job.detail).toContain('Another checkout is reserved for GH-5');
        expect(f.state.mutations).toHaveLength(writes);
    } else {
        expect(f.run).toHaveBeenCalledOnce();
    }
});

test.each(['before pickup claim', 'during pickup claim'])('a competing session %s preserves the returned refusal', async timing => {
    const x = refusalFixture();
    try {
        await x.perform();
        x.reopen();
        x.closed(x.proposed);
        const { job, store, delivery } = x, card = x.f.state.cards[0];
        card.status = 'ready';
        card.editedAt = '2026-11-01T12:00:00Z';
        expect((await x.poll()).error).toBe('');
        expect(job.status).toBe('queued');
        const step = job.refusalPickup!.step, originalRefusal = structuredClone(job.steps[step]);
        const effectId = 'harness:' + job.id + ':refusal-pickup:' + step + ':lane:' + card.id;
        const bridge = new SessionBridge(() => [store]);
        bridge.current = { observedAt: new Date().toISOString(), expiresAt: new Date(Date.now() + 60_000).toISOString(),
            complete: true, sources: [], sessions: [] };
        delivery.sessionBridge = bridge;
        const other: LiveSession = { id: 'other', provider: 'office', status: 'active', cwd: store.project.repo,
            project: store.project.id, requestId: 'other-job', ticket: job.key, title: 'Competing writer', branch: '', source: 'fixture' };
        const execute = delivery.execute;
        let move: ReturnType<typeof store.getEffect>, moveOwnerReads = 0;
        delivery.execute = async (program, args, options) => {
            const result = await execute(program, args, options);
            if (program === 'git' && args[0] === 'for-each-ref' && args[1].includes('worktreepath')) {
                move = store.getEffect(effectId);
                if (timing === 'before pickup claim') bridge.current.sessions.push(other);
            } else if (move && options?.input?.includes('assignees(first:100)')) {
                moveOwnerReads++;
                if (timing === 'during pickup claim') bridge.current.sessions.push(other);
            }
            return result;
        };
        expect(bridge.forProject(store, job.key, job.id).ownership.status).toBe('clear');
        const writes = x.f.state.mutations.length;
        await x.perform();
        expect(moveOwnerReads).toBe(timing === 'during pickup claim' ? 1 : 0);
        expect(move).toMatchObject({ status: 'verified', receipt: { item: card.id, option: 'progress' } });
        expect(store.getEffect(effectId)).toEqual(move);
        expect(x.run).toHaveBeenCalledTimes(1);
        expect(job).toMatchObject({ status: 'blocked', detail: expect.stringContaining('Another checkout is reserved for GH-5'),
            stop: { implementRefusalStep: step } });
        expect(job.refusalPickup).toBeUndefined();
        expect(job.steps[step]).toEqual(originalRefusal);

        bridge.current.sessions = [];
        expect(bridge.forProject(store, job.key, job.id).ownership.status).toBe('clear');
        await scheduleStoppedCards(store, delivery);
        expect(job.stoppedCard).toBeUndefined();
        expect(store.state.coordination?.requests?.some(request => request.action === 'reconcile-stopped-card')).toBeFalsy();
        expect(card.status).toBe('progress');
        expect(x.f.state.mutations).toHaveLength(writes + 1);
    } finally { x.upstream.close(); }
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
