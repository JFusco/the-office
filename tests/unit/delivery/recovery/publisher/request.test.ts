import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { cleanupFakes, fakeGitHub, BASE, CREATED, HEAD } from '../../support/fake-github';
import { laggingMerge } from '../../support/stale-publisher';
import { currentAssignment, withAssignment } from '../../../../../server/workers/assignment-context';
import { QuotaWait } from '../../../../../server/workers/quota/routing';
import { executeRequest } from '../../../../../server/scheduling/requests';
import type { Coordinator } from '../../../../../server/scheduling/coordination';
import { TEST_MERGE_MISMATCH } from '../../../../../server/delivery/readiness/publisher-target';
import { refreshConflicted } from '../../../../../server/delivery/repairs/refresh-conflicted';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { settledBasePreflightWrite } from '../../../../../server/delivery/attempts/base-preflight-board';
import { moveLane } from '../../../../../server/delivery/board/move-lane';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import * as context from '../../../../../server/delivery/recovery/validation/validation-provider-context';
import * as refs from '../../../../../server/delivery/publication/marker-publication';
import * as local from '../../../../../server/delivery/recovery/publisher/checkout';
import { enqueuePublisher, resumePublisher } from '../../../../../server/delivery/recovery/publisher/request';
import { publisherChecks, publisherDispatch, publisherLane, publisherPush, publisherResult } from '../../../../../server/delivery/recovery/publisher/verify';
import { acceptConflictRepair, nextJobStage } from '../../../../../server/delivery/pipeline/approach';
import type { EffectIntent } from '../../../../../src/shared';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

function stopped(source = 'review') {
    const { candidate, store, delivery, engine, state } = fakeGitHub();
    const repository = store.project.repository, prUrl = 'https://github.com/' + repository + '/pull/200';
    const job = candidate({ pr: 200, prUrl, existingPR: false, stage: 'lead-pr', status: 'blocked', repairReason: 'conflicts',
        detail: 'Error: ' + TEST_MERGE_MISMATCH, stop: { kind: 'unclassified', at: '2026-11-23T19:47:48Z' } });
    const issueCard = state.cards[0];
    const route = { project: 'project', field: 'status', item: issueCard.id, source, block: 'block' };
    Object.assign(job, { stoppedCard: { id: 'episode', stop: stoppedAt(job), stage: job.stage, route, phase: 'commented', repository } });
    const effect = (overrides: Partial<EffectIntent>) => {
        const intent: EffectIntent = { id: 'other-effect', work: { projectId: store.project.id, kind: 'delivery', id: 'other-work' },
            attemptId: 'other-attempt', operation: 'observe', target: 'other-target', authorization: 'office-harness',
            payload: {}, expectedState: {}, status: 'prepared', createdAt: CREATED, dispatchedAt: '', verifiedAt: '',
            receipt: null, error: '', elapsedMs: null, ...overrides };
        store.putEffect(intent);
        return intent;
    };
    const savedMove = (kind: 'block' | 'return', verified = true) => {
        const option = kind === 'block' ? route.block : route.source;
        const key = `stopped-card:episode:${kind}`, editedAt = kind === 'block' ? CREATED : '2026-11-01T12:00:00Z';
        Object.assign(issueCard, { status: option, editedAt });
        if (!verified) return;
        effect({ id: `harness:${job.id}:${key}`, work: { projectId: store.project.id, kind: 'delivery', id: job.id },
            attemptId: job.id, target: `${route.project}:${route.item}`, operation: 'github-project-status',
            payload: { project: route.project, item: route.item, field: route.field, option }, expectedState: { key },
            status: 'verified', dispatchedAt: editedAt, verifiedAt: editedAt,
            receipt: { item: route.item, option, revision: JSON.stringify([`value-${route.item}`, editedAt]) } });
    };
    savedMove('block');
    store.state.coordination!.merges = { enabled: true, authorizedAt: '2026-11-01T00:00:00Z' };
    const result = (commit: string) => ({ commit, outcome: 'passed', summary: 'checked', evidence: [{ kind: 'checks', commit }],
        findings: [], receipts: [], branch: job.branch, worktree: job.worktree, prId: job.pr, paidRuns: 0 } as any);
    for (const head of [BASE, 'b'.repeat(40), HEAD]) job.steps.push({ stage: 'update-base', result: result(head) });
    const pr = { number: job.pr, html_url: prUrl, state: 'open', draft: false, user: { id: 1, type: 'User' }, body: 'Closes #5',
        head: { sha: HEAD, ref: job.branch, repo: { full_name: repository } }, base: { ref: 'main', sha: BASE, repo: { full_name: repository } },
        updated_at: '2026-11-24T20:07:00Z' };
    state.prs.push(pr);
    const live = laggingMerge(delivery, pr);
    const approval = { job: job.id, episode: 'episode', pr: job.pr, target: live.branch.sha, testMerge: live.testMerge.sha, approved: true };
    const restore = vi.fn(async () => {});
    const checkout = vi.spyOn(local, 'publisherCheckout').mockResolvedValue({ absent: false, restore }).mockResolvedValueOnce({ absent: true, restore });
    const remote = vi.spyOn(refs, 'remoteRefs').mockResolvedValue({ candidate: HEAD, target: approval.target });
    vi.spyOn(context, 'readGitHubValidationIssue').mockResolvedValue({ issue: { title: 'task' }, comments: [] } as any);
    const ownership = { status: 'clear' };
    Object.assign(delivery, { sessionBridge: { refresh: async () => {}, forProject: (_: unknown, key: string) =>
        ({ fresh: true, complete: true, project: store.project.id, key, ownership }) } });
    const enqueue = () => enqueuePublisher(store, job.key, HEAD, approval);
    const start = () => {
        const request = enqueue();
        const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: request.id }, 'reader', request.action)!;
        request.status = 'working';
        const run = () => withAssignment(claim, 'delivery', () => resumePublisher(delivery, request));
        return { request, run, finish: () => store.finishClaim(claim.id, 'completed') };
    };
    const release = (verified = true) => { savedMove('return', verified); job.stoppedCard!.phase = 'released'; };
    const resume = async (released = true) => {
        const { request, run, finish } = start();
        try { await run(); } finally { finish(); }
        if (released) release();
        return request;
    };
    const lane = (operation = publisherLane(delivery, job)) => moveLane(store, delivery.execute, job, 'In progress', () => {}, job.pr, operation);
    const merged = 'e'.repeat(40);
    const writerResult = () => {
        const prior = delivery.execute;
        delivery.execute = async (bin, args, opts) => args[0] === 'rev-list' ? [merged, HEAD, approval.target].join(' ') : prior(bin, args, opts);
        state.local.head = merged;
        return result(merged);
    };
    return { job, store, delivery, engine, state, issueCard, route, live, pr, restore, approval, ownership, checkout,
        remote, start, enqueue, resume, effect, release, lane, merged, writerResult };
}

function parkPR(f: ReturnType<typeof stopped>, record: 'move' | 'observation' | 'inventory' = 'move', field = f.route.field) {
    const { job, store } = f;
    const item = 'pr-card', option = 'block', target = { project: f.route.project, field, item, option };
    const card = { id: item, kind: 'PullRequest', number: job.pr, status: option, editedAt: CREATED };
    f.state.cards.push(card);
    const updates = job.boardUpdates ??= [];
    const boardStart = updates.length;
    const row = { ...target, stage: job.stage, head: job.head, at: CREATED, target: 'Block', status: 'verified' as const,
        detail: record === 'observation' ? 'Block already verified.' : 'Block verified by read-back.' };
    if (record !== 'inventory') updates.push(row);
    const register = (overrides?: Partial<EffectIntent>, steps = job.steps.length) => {
        const key = `park:${job.id}:${steps}:lane:${item}`;
        return f.effect({ id: `harness:${job.id}:${key}`, expectedState: { key }, operation: 'github-project-status',
            target: `${target.project}:${item}`, work: { kind: 'delivery', id: job.id, projectId: store.project.id }, attemptId: job.id,
            payload: { ...target, head: job.head }, receipt: { item, option },
            status: 'verified', dispatchedAt: CREATED, verifiedAt: CREATED, ...overrides });
    };
    if (record !== 'move') {
        (job.releasedParks ??= []).push({ stage: 'lead-pr', reason: 'Metadata review', at: CREATED, published: true,
            pickupReturn: true, releasedAt: '2026-11-01T12:00:00Z', releaseReason: 'Issue card returned to pickup',
            metadata: { step: job.steps.length - 1, resultSha256: '', inputSha256: '', boardStart, observed: [],
                pr: { number: job.pr, url: job.prUrl, branch: job.branch, head: job.head, contentSha256: '' },
                route: { project: target.project, field, issue: f.route.item, prs: [item], assignee: 'owner',
                    pickup: { name: 'Ready', option: 'ready' }, block: { id: option, name: 'Block' }, review: { id: 'review', name: 'In review' } },
                verified: { items: [f.route.item, item], at: CREATED } } });
    }
    return { card, row, updates, register };
}

type StatusValue = { id: string; optionId: string; updatedAt: string; field: { id: string } };

function overridePRStatus(f: ReturnType<typeof stopped>, item: string, edit: (values: StatusValue[]) => StatusValue[]) {
    const prior = f.delivery.execute;
    f.delivery.execute = async (bin, args, opts) => {
        const output = await prior(bin, args, opts);
        if (bin !== 'gh' || !opts?.input || !args.includes('graphql')) return output;
        const { query, variables } = JSON.parse(opts.input.toString());
        if (variables.item !== item || !query.includes('fieldValues(first') || query.startsWith('mutation')) return output;
        const response = JSON.parse(output);
        const values = response.data.node.fieldValues;
        values.nodes = edit(values.nodes);
        return JSON.stringify(response);
    };
}

test('one approved recovery, original history, no automatic fourth update, single writer and fresh checks', async () => {
    const f = stopped(), { store, job, delivery } = f;
    expect(refreshConflicted(store, job, f.pr, true, true)).toBe(false);
    const { request, run, finish } = f.start();
    const steps = structuredClone(job.steps);
    await run();
    expect(job.steps).toEqual(steps);
    expect(job.stage).toBe('update-base');
    expect(f.enqueue()).toBe(request);
    await expect(run()).rejects.toThrow('Original operator approval and active claim required');
    expect(f.restore).toHaveBeenCalledOnce();
    finish();
    const { merged } = f;
    await claimedDelivery(store, job, async () => {
        await expect(publisherDispatch(delivery, job)).rejects.toThrow('The stopped card or its original return changed');
        f.release();
        const dispatch = await publisherDispatch(delivery, job);
        await f.lane();
        const claim = currentAssignment()!.claim.id;
        const move = settledBasePreflightWrite(store, job, claim, f.route.item)!;
        expect(move).toMatchObject({ option: 'progress', revision: JSON.stringify([`value-${f.route.item}`, f.issueCard.editedAt]) });
        expect(store.getEffect(move.effect)?.status).toBe('verified');
        expect(f.state.mutations).toHaveLength(1);
        await dispatch();
        await expect(dispatch()).rejects.toThrow('Publisher recovery no longer owns this single writer');
        const result = f.writerResult();
        job.steps.push({ stage: 'update-base', result });
        f.live.branch.sha = BASE;
        await expect(publisherResult(delivery, job, result, f.approval.target)).rejects.toThrow('Original publisher, test parents or stopped card changed');
        f.live.branch.sha = f.approval.target;
        const competing = Error('Cannot prove the sole published checkout, index and registration');
        f.checkout.mockRejectedValueOnce(competing);
        await expect(publisherResult(delivery, job, result, f.approval.target)).rejects.toThrow(competing.message);
        expect(request.publisherBase!.accepted).toBeUndefined();
        const approve = await publisherResult(delivery, job, result, f.approval.target);
        expect(f.checkout).toHaveBeenLastCalledWith(store.project, { ...job, head: merged }, delivery.execute, HEAD);
        approve();
        await expect(publisherDispatch(delivery, job)).rejects.toThrow('Publisher recovery no longer owns this single writer');
        acceptConflictRepair(job, result, true, merged);
        delete job.baseRefreshResume;
        job.head = merged;
    });
    expect(nextJobStage(job)).toBe('review');
    expect(() => publisherChecks(store, job)).toThrow();
    const result = job.steps.at(-1)!.result;
    job.steps.push({ stage: 'review', result: { ...result, approach: job.approach } });
    expect(nextJobStage(job)).toBe('validate');
    expect(() => publisherChecks(store, job)).toThrow();
    job.steps.push({ stage: 'validate', result });
    expect(publisherChecks(store, job)).toBe(f.approval.target);
    f.remote.mockResolvedValueOnce({ candidate: BASE, target: f.approval.target });
    await expect(publisherPush(store, job, delivery.execute)).rejects.toThrow('The approved publisher head or target moved before push');
    f.checkout.mockRejectedValueOnce(Error('Cannot prove the sole published checkout, index and registration'));
    await expect(publisherPush(store, job, delivery.execute)).rejects.toThrow('Cannot prove the sole published checkout');
    expect(f.checkout).toHaveBeenLastCalledWith(store.project, job, delivery.execute, HEAD);
    await expect(publisherPush(store, job, delivery.execute)).resolves.toBeUndefined();
    job.head = BASE;
    expect(() => publisherChecks(store, job)).toThrow();
});
test.each(['approval', 'budget', 'head', 'episode'])('refuses changed %s', kind => {
    const f = stopped();
    if (kind === 'approval') f.approval.approved = false;
    if (kind === 'budget') f.job.steps.pop();
    if (kind === 'head') f.job.head = BASE;
    if (kind === 'episode') f.approval.episode = 'other';
    expect(f.enqueue).toThrow();
});
test.each(['owner', 'parent', 'hold', 'card', 'bot', 'target'])('blocks %s movement', async kind => {
    const f = stopped(), { run } = f.start();
    if (kind === 'owner') f.ownership.status = 'busy';
    if (kind === 'parent') f.live.testMerge.parents[1].sha = BASE;
    if (kind === 'hold') f.store.state.paused = true;
    if (kind === 'card') f.job.stoppedCard!.humanMoved = true;
    if (kind === 'bot') f.pr.user.type = 'Bot';
    if (kind === 'target') f.restore.mockImplementation(async () => { f.live.branch.sha = HEAD; });
    await expect(run()).rejects.toThrow();
    expect(f.job.status).toBe('blocked');
    expect(f.restore).toHaveBeenCalledTimes(kind === 'target' ? 1 : 0);
});

test('the same explicit approval requeues a refused request after its claim retires', async () => {
    const f = stopped(), { store, engine, delivery, job } = f;
    vi.spyOn(GitHubDelivery.prototype, 'api').mockImplementation(path => delivery.api(path));
    const coordinator = { execute: delivery.execute, sessionBridge: delivery.sessionBridge } as Coordinator;
    const request = f.enqueue();
    const run = (retire: boolean) => {
        const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: request.id }, 'reader', request.action)!;
        return withAssignment(claim, 'delivery', async () => {
            try {
                await executeRequest(store, engine, coordinator, request);
                if (!retire) expect(f.enqueue).toThrow('The original publisher request claim is still active');
            } finally { store.finishClaim(claim.id, 'completed'); }
        });
    };
    f.ownership.status = 'busy';
    await run(false);
    expect(request).toMatchObject({ status: 'blocked', detail: expect.stringContaining('fresh, clear ownership'), stop: expect.anything() });
    expect(request.publisherBase!.decision).toBeUndefined();
    f.ownership.status = 'clear';
    expect(f.enqueue()).toBe(request);
    expect(request.status).toBe('queued');
    expect(request.stop).toBeUndefined();
    await run(true);
    expect(job.stage).toBe('update-base');
    expect(f.enqueue()).toBe(request);
    expect(request.status).toBe('completed');
    await expect(resumePublisher(delivery, request)).rejects.toThrow('Original operator approval and active claim required');
});

test.each(['no PR card', 'original PR card', 'replaced PR card', 'removed PR card'])('replays an ownership wait with %s', async scenario => {
    const f = stopped(), { store, job, delivery, engine } = f;
    const park = scenario === 'no PR card' ? undefined : parkPR(f);
    park?.register();
    const request = await f.resume();
    const worker = vi.spyOn(engine.agents, 'run').mockImplementation(async () => { throw Error('test terminated after worker dispatch'); });
    const before = delivery.sessionBridge!.refresh.bind(delivery.sessionBridge);
    vi.spyOn(delivery.sessionBridge!, 'refresh').mockImplementation(async () => {
        if (f.state.mutations.length) f.ownership.status = 'busy';
        return before();
    });
    await claimedDelivery(store, job, () => delivery.step(job), false);
    expect(job).toMatchObject({ status: 'queued', stoppedCard: { id: 'episode', phase: 'released' } });
    expect(request.publisherBase).toMatchObject({ laneClaim: expect.any(String) });
    expect(request.publisherBase!.writerClaim).toBeUndefined();
    expect(worker).not.toHaveBeenCalled();
    const mutations = park ? 2 : 1;
    expect(f.state.mutations).toHaveLength(mutations);
    if (park) expect(park.card.status).toBe('progress');
    vi.mocked(delivery.sessionBridge!.refresh).mockRestore();
    f.ownership.status = 'clear';
    if (park && scenario === 'replaced PR card') Object.assign(park.card, { id: 'replacement', status: 'ready' });
    if (park && scenario === 'removed PR card') f.state.cards.splice(f.state.cards.indexOf(park.card), 1);
    await claimedDelivery(store, job, () => delivery.step(job), false);
    if (scenario === 'replaced PR card' || scenario === 'removed PR card') {
        expect(job.detail).toMatch(/board membership changed/);
        expect(worker).not.toHaveBeenCalled();
        expect(request.publisherBase!.writerClaim).toBeUndefined();
    } else {
        expect(worker).toHaveBeenCalledOnce();
        expect(request.publisherBase!.writerClaim).not.toBe(request.publisherBase!.laneClaim);
    }
    expect(f.state.mutations).toHaveLength(mutations);
});

test.each(['before launch', 'with a recorded process'])('handles a quota wait %s without repeating the board move', async scenario => {
    const f = stopped(), { store, job, delivery, engine } = f;
    const request = await f.resume();
    const at = store.clock.now().toISOString();
    const wait = new QuotaWait({ worker: 'prior-worker', account: 'test', project: store.project.id, replaySafe: true,
        at, until: at, basis: 'provider', window: 'seven_day' }, 'Waiting for test quota');
    const worker = vi.spyOn(engine.agents, 'run').mockImplementationOnce(async () => {
        const claimId = currentAssignment()!.claim.id;
        expect(request.publisherBase!.writerClaim).toBe(claimId);
        if (scenario === 'with a recorded process') {
            store.beginWork({ id: 'test-worker', claimId, processId: 1, role: 'developer', task: 'Test process', ticket: job.key,
                stage: 'github-update-base', requestId: job.id, sessionId: '', provider: 'claude', model: '', effort: '',
                status: 'running', startedAt: at, lastHeartbeatAt: at, endedAt: '', elapsedMs: 0, queuedMs: 0, inputTokens: null,
                outputTokens: null, durationUncertain: false, reportedAt: '',
                failure: { category: 'provider-limit', dispatched: false, detail: wait.message } });
            store.finishWork('test-worker', 'failed', 0);
        }
        throw wait;
    }).mockImplementation(async () => { throw Error('test terminated after worker dispatch'); });
    await claimedDelivery(store, job, () => delivery.step(job), false);
    if (scenario === 'with a recorded process') {
        expect(job.status).toBe('blocked');
        expect(request.publisherBase!.writerClaim).toBe(request.publisherBase!.laneClaim);
        expect(worker).toHaveBeenCalledOnce();
        expect(f.state.mutations).toHaveLength(1);
        return;
    }
    expect(job).toMatchObject({ status: 'queued', stoppedCard: { id: 'episode' }, accountQuotaWait: { stage: 'update-base' } });
    expect(request.publisherBase!.writerClaim).toBeUndefined();
    const laneClaim = request.publisherBase!.laneClaim!;
    expect(settledBasePreflightWrite(store, job, laneClaim, f.route.item)).toBeDefined();
    await claimedDelivery(store, job, () => delivery.step(job), false);
    expect(worker).toHaveBeenCalledTimes(2);
    expect(request.publisherBase!.writerClaim).toEqual(expect.any(String));
    expect(request.publisherBase!.writerClaim).not.toBe(laneClaim);
    expect(f.state.mutations).toHaveLength(1);
});

test.each(['replacement', 'duplicate', 'project', 'field', 'prepared', 'uncertain'])('refuses a %s before any board write', async change => {
    const f = stopped(), { store, job, delivery } = f;
    const request = await f.resume();
    await claimedDelivery(store, job, async () => {
        await publisherDispatch(delivery, job);
        const lane = publisherLane(delivery, job);
        if (change === 'replacement') f.issueCard.id = 'replacement';
        if (change === 'duplicate') f.state.cards.push({ ...f.issueCard, id: 'duplicate' });
        if (change === 'project' || change === 'field') {
            const prior = delivery.execute;
            delivery.execute = async (bin, args, opts) => {
                const output = await prior(bin, args, opts);
                if (bin !== 'gh' || !opts?.input?.toString().includes('fields(first')) return output;
                const fields = JSON.parse(output);
                const board = fields.data.user.projectV2;
                if (change === 'project') board.id = 'different-project';
                else board.fields.nodes[0].id = 'different-field';
                return JSON.stringify(fields);
            };
        }
        const outstanding = change === 'prepared' || change === 'uncertain';
        if (outstanding) f.effect({ operation: 'github-project-status', target: `${f.route.project}:${f.route.item}`,
            payload: { field: f.route.field }, status: change });
        await expect(f.lane(lane)).rejects.toThrow(outstanding ? 'An earlier write to this card needs read-back' :
            'The original publisher issue card, project or Status field changed');
        expect(f.state.mutations).toHaveLength(0);
        expect(request.publisherBase!.writerClaim).toBeUndefined();
    });
});

test.each(['unchanged', 'revision', 'missing return', 'different source'])('checks the %s return when there is no issue-card write', async scenario => {
    const f = stopped(scenario === 'different source' ? 'review' : 'progress'), { store, job, delivery } = f;
    await f.resume(false);
    f.release(scenario !== 'missing return');
    await claimedDelivery(store, job, async () => {
        if (scenario === 'missing return') {
            await expect(publisherDispatch(delivery, job)).rejects.toThrow('A verified original lane receipt is required');
            return;
        }
        const dispatch = await publisherDispatch(delivery, job);
        if (scenario === 'revision') f.issueCard.editedAt = '2026-11-01T12:01:00Z';
        if (scenario !== 'unchanged') {
            await expect(dispatch()).rejects.toThrow('The original issue left its verified base-update lane');
            return;
        }
        await f.lane();
        await dispatch();
        const result = f.writerResult();
        job.steps.push({ stage: 'update-base', result });
        const approve = await publisherResult(delivery, job, result, f.approval.target);
        approve();
        expect(settledBasePreflightWrite(store, job, currentAssignment()!.claim.id, f.route.item)).toBeUndefined();
    });
    expect(f.state.mutations).toHaveLength(0);
});

test.each(['head', 'PR key'])('checks the original %s Effect alias at dispatch and result', async alias => {
    const f = stopped(), { store, job, delivery } = f;
    const request = await f.resume();
    await claimedDelivery(store, job, async () => {
        const dispatch = await publisherDispatch(delivery, job);
        await f.lane();
        const effect = f.effect({ target: alias === 'head' ? HEAD : `GH-${job.pr}` });
        await expect(dispatch()).rejects.toThrow('All wiki continuation subject writes must be settled');
        expect(request.publisherBase!.writerClaim).toBeUndefined();
        store.putEffect({ ...effect, status: 'verified' });
        f.live.branch.sha = BASE;
        await expect(dispatch()).rejects.toThrow('Original publisher, test parents or stopped card changed');
        f.live.branch.sha = f.approval.target;
        await dispatch();
        const result = f.writerResult();
        job.steps.push({ stage: 'update-base', result });
        store.putEffect({ ...effect, status: 'uncertain' });
        await expect(publisherResult(delivery, job, result, f.approval.target)).rejects.toThrow('All wiki continuation subject writes must be settled');
        expect(request.publisherBase!.accepted).toBeUndefined();
        store.putEffect({ ...effect, status: 'verified' });
        (await publisherResult(delivery, job, result, f.approval.target))();
        expect(request.publisherBase!.accepted).toBe(result.commit);
    });
});

test.each(['unchanged', 'moved back', 'replaced', 'cleared'])('preserves the parked PR revision (%s)', async scenario => {
    const f = stopped(), { job, store, delivery } = f;
    const { card, register } = parkPR(f);
    register();
    job.steps.push({ stage: 'lead-pr', result: { ...job.steps.at(-1)!.result } });
    await f.resume();
    await claimedDelivery(store, job, async () => {
        await publisherDispatch(delivery, job);
        if (scenario === 'moved back') card.editedAt = '2026-12-30T20:00:00Z';
        if (scenario === 'replaced') card.id = 'other';
        if (scenario === 'cleared') overridePRStatus(f, card.id, () => []);
        if (scenario === 'unchanged') {
            await f.lane();
            expect(card.status).toBe('progress');
        } else {
            await expect(f.lane()).rejects.toThrow(/PR card/);
            expect(f.state.mutations).toHaveLength(0);
        }
    });
});

test.each(['edited', 'missing Effect', 'multiple Effects'])('refuses an %s park before spending approval', async scenario => {
    const f = stopped(), { card, register } = parkPR(f);
    if (scenario !== 'missing Effect') register();
    if (scenario === 'edited') Object.assign(card, { status: 'ready', editedAt: '2026-12-30T20:00:00Z' });
    if (scenario === 'multiple Effects') register({}, f.job.steps.length + 1);
    const request = f.enqueue();
    await expect(f.resume()).rejects.toThrow(scenario === 'edited' ? /PR card changed/ : /Verified PR park required/);
    expect(f.job).toMatchObject({ stage: 'lead-pr', status: 'blocked' });
    expect(request.publisherBase!.decision).toBeUndefined();
    expect(f.restore).not.toHaveBeenCalled();
    expect(f.state.mutations).toHaveLength(0);
});

test.each(['observation', 'inventory'] as const)('requires an attributable move for a park %s', async record => {
    const f = stopped(), { card } = parkPR(f, record);
    card.status = 'ready';
    await expect(f.resume()).rejects.toThrow(/Verified PR park required/);
    expect(f.state.mutations).toHaveLength(0);
});

test.each(['same-option observation', 'superseding transition'])('admits a PR card after a %s', async scenario => {
    const f = stopped(), { job, store, delivery } = f;
    const { card, row, updates, register } = parkPR(f, scenario === 'same-option observation' ? 'move' : 'inventory');
    if (scenario === 'same-option observation') {
        register();
        updates.push({ ...row, detail: 'Block already verified.' });
    } else {
        card.status = 'review';
        updates.push({ ...row, option: card.status, target: 'In review', at: '2026-11-01T12:00:00Z', detail: 'In review verified by read-back.' });
    }
    await f.resume();
    await claimedDelivery(store, job, async () => {
        await publisherDispatch(delivery, job);
        await f.lane();
        expect(card.status).toBe('progress');
    });
});

test.each(['reversed window', 'ordered window', 'exact mismatch'])('uses the applicable park revision proof (%s)', async scenario => {
    const f = stopped(), { job, store, delivery } = f;
    const { card, register } = parkPR(f);
    register({
        dispatchedAt: CREATED.replace('Z', scenario === 'reversed window' ? '.900Z' : '.100Z'),
        verifiedAt: CREATED.replace('Z', scenario === 'reversed window' ? '.100Z' : '.900Z'),
        ...(scenario === 'exact mismatch' && { receipt: {
            item: card.id, option: card.status, revision: JSON.stringify(['prior-value', CREATED]),
        } }),
    });
    if (scenario !== 'ordered window') {
        await expect(f.resume()).rejects.toThrow(/PR card changed/);
        expect(f.state.mutations).toHaveLength(0);
        return;
    }
    await f.resume();
    await claimedDelivery(store, job, async () => {
        await publisherDispatch(delivery, job);
        await f.lane();
        expect(card.status).toBe('progress');
    });
});

test('refuses a park receipt for a former Status field', async () => {
    const f = stopped();
    const { card, register } = parkPR(f, 'move', 'old-status');
    register({ receipt: { item: card.id, option: 'block', revision: JSON.stringify(['old-value', CREATED]) } });
    card.status = 'ready';
    overridePRStatus(f, card.id, values => [...values,
        { id: 'old-value', field: { id: 'old-status' }, optionId: 'block', updatedAt: CREATED }]);
    await expect(f.resume()).rejects.toThrow(/Verified PR park required.*Status field/);
    expect(f.state.mutations).toHaveLength(0);
});

test.each(['prepared', 'uncertain', 'during preflight'] as const)('refuses a competing PR Status intent (%s)', async scenario => {
    const f = stopped('progress'), { job, store, delivery } = f;
    const { card, register } = parkPR(f);
    register();
    await f.resume();
    await claimedDelivery(store, job, async () => {
        await publisherDispatch(delivery, job);
        const lane = publisherLane(delivery, job);
        const compete = (status: 'prepared' | 'uncertain') => f.effect({ operation: 'github-project-status',
            target: `${f.route.project}:${card.id}`, payload: { field: f.route.field }, status });
        if (scenario === 'during preflight') {
            const guard = lane.beforeCardWrite!;
            lane.beforeCardWrite = async (item, id) => { compete('prepared'); await guard(item, id); };
        } else compete(scenario);
        await expect(f.lane(lane)).rejects.toThrow('An earlier write to this card needs read-back');
        expect(f.state.mutations).toHaveLength(0);
    });
});
