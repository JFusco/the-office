import { DatabaseSync } from 'node:sqlite';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { enqueueRequest, executeRequest } from '../../../../server/scheduling/requests';
import { recoverBoardPreflights } from '../../../../server/it/board-preflight-recovery';
import { recoverAttempt } from '../../../../server/it/recovery-attempt';
import type { ITContext } from '../../../../server/it/context';
import type { Coordinator } from '../../../../server/scheduling/coordination';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import type { Execute } from '../../../../server/delivery/board/project-graphql';
import type { HarnessRequest, StageResult, TicketJob, WorkTime } from '../../../../src/shared';
import { savedState } from '../../store/saved-state-fixture';
import { BASE, HEAD, cleanupFakes, fakeGitHub } from '../support/fake-github';

const dispatch = '2026-12-01T16:35:53.620Z';
const observed = '2026-12-01T16:35:55Z';
const recorded = '2026-12-01T16:35:57Z';
const stopped = '2026-12-01T16:36:06.059Z';
const writerHeads = ['c', 'd', 'e', 'a'].map(letter => letter.repeat(40));

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });

function historicalRuns(job: TicketJob) {
    const result = (commit: string, prId = 0): StageResult => ({
        outcome: 'passed', commit, branch: job.branch, worktree: job.worktree, prId,
        summary: 'Prior accepted work', blocker: '', findings: [], receipts: [], evidence: [],
        previewUrl: '', qaRunDir: '', paidRuns: 0,
    });
    job.steps.push({ stage: 'implement', result: result(writerHeads[0]) });
    const workers: WorkTime[] = [];
    for (const [i, input] of writerHeads.slice(0, -1).entries()) {
        const hour = 10 + i, at = `2026-11-30T${hour}:00:`;
        job.steps.push({ stage: 'update-base', result: result(writerHeads[i + 1]) },
            { stage: 'review', result: result(writerHeads[i + 1]) });
        (job.boardUpdates ??= []).push({ stage: 'update-base', head: input, project: 'project', item: 'issue-card',
            field: 'status', option: 'progress', target: 'In progress', at: `${at}00Z`, status: 'verified', detail: 'Verified history' });
        workers.push({ id: `former-writer-${i}`, claimId: `former-claim-${i}`, requestId: job.id, ticket: job.key, stage: 'github-update-base',
            role: 'developer', status: 'completed', provider: 'claude', startedAt: `${at}01Z`, endedAt: `${at}20Z` } as WorkTime);
    }
    const published = result(job.head, job.pr);
    published.evidence.push({ id: 'draft', kind: 'pr', commit: job.head, environment: 'Office harness', path: '',
        url: job.prUrl, summary: '', observedAt: '2026-11-30T13:00:00Z' });
    published.receipts.push({ id: 'draft-pr', action: 'github-pr-publish', target: job.prUrl, verified: true,
        uncertain: false, detail: `PR #${job.pr} head ${job.head} read back` });
    job.steps.push({ stage: 'draft', result: published }, { stage: 'prepare-pr', result: result(job.head, job.pr) });
    return workers;
}

async function fixture() {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(dispatch));
    const f = fakeGitHub(5, { onDisk: true });
    let { store, engine } = f;
    store.state.coordination!.enabled = true;
    const initial = f.candidate({ stage: 'update-base', status: 'queued', pr: 156, existingPR: false, repairReason: 'conflicts',
        prUrl: `https://github.com/${store.project.repository}/pull/156`, repairCycle: {
            phase: 'verify', attempts: 3, owner: 'developer', findingAttempts: { F1: 3 }, pendingFindingIds: [],
            sourceStage: 'review', sourceHead: writerHeads[2],
        } });
    const prior = historicalRuns(initial);
    store.state.workLog!.push(...prior);
    const [issue] = f.state.cards, pr = { id: 'pr-card', kind: 'PullRequest', number: 156, status: 'review', editedAt: '2026-11-30T13:00:00Z' };
    issue.status = 'review';
    f.state.cards.push(pr);
    f.state.prs.push({ number: 156, html_url: initial.prUrl, state: 'open', body: 'Closes #5', draft: false, mergeable: false,
        head: { sha: HEAD, ref: initial.branch, repo: { full_name: store.project.repository } },
        base: { ref: 'main', sha: BASE, repo: { full_name: store.project.repository } }, merged_at: null });
    let failedOnce = false, lose = true, owner = 'clear';
    const changes = [{ __typename: 'ProjectV2ItemStatusChangedEvent', id: 'original-status-event', project: { id: 'project' },
        actor: { login: 'JFusco' }, previousStatus: 'In review', status: 'In progress', wasAutomated: false, createdAt: recorded }];
    const refresh = vi.fn(async () => ({})), sessionBridge = { refresh, forProject: () => ({
        project: store.project.id, key: initial.key, complete: true, fresh: true, ownership: { status: owner }
    }) };
    let afterRead = (_query: string, _target: string) => {};
    const commands: Execute = async (program, args, options) => {
        const gql = program === 'gh' && args[1] === 'graphql' ? JSON.parse(options!.input!) : {};
        const query: string = gql.query || '';
        if (query.includes('timelineItems')) {
            const field = query.includes('pullRequest(number:') ? 'pullRequest' : 'issue';
            const res = JSON.stringify({ data: { viewer: { login: 'JFusco' }, repository: { nameWithOwner: store.project.repository,
                [field]: { number: gql.variables.number, timelineItems: { nodes: changes, pageInfo: { hasNextPage: false } } },
            } } });
            afterRead(query, '');
            return res;
        }
        const result = await f.execute(program, args, options);
        if (lose && !failedOnce && query.startsWith('mutation') && gql.variables.item === issue.id) {
            failedOnce = true;
            issue.editedAt = observed;
            vi.setSystemTime(new Date(stopped));
            throw new Error('HTTP 499 after provider applied board write');
        }
        afterRead(query, gql.variables?.item || args[1] || '');
        return result;
    };
    const coordinator = { execute: commands, sessionBridge } as unknown as Coordinator;
    const work = vi.fn(async (_role: string, _task: string): Promise<StageResult> => { throw new Error('Synthetic writer stop'); });
    const job = () => store.state.coordination!.jobs!.find(job => job.id === initial.id)!;
    const delivery = () => new GitHubDelivery(store, engine, commands, coordinator.sessionBridge);
    const runStage = async () => {
        const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: initial.id }, 'schedule', 'update-base')!;
        await withAssignment(claim, 'delivery', () => delivery().step(job()));
        store.finishClaim(claim.id, 'completed');
    };
    engine.agents.run = work as typeof engine.agents.run;
    await runStage();
    expect(job()).toMatchObject({ status: 'blocked', stop: { kind: 'uncertain-effect', at: stopped },
        detail: expect.stringContaining('HTTP 499') });
    expect(issue.status).toBe('progress');
    expect(work).not.toHaveBeenCalled();
    expect(f.state.mutations).toHaveLength(1);
    lose = false;
    function reopen() {
        ({ store, engine } = f.reopen());
        engine.agents.run = work as typeof engine.agents.run;
    }
    const observe = async () => {
        const it = store.state.it ??= { checkedAt: '', nextCheckAt: '', status: 'monitoring', reports: [], recoveries: {}, services: [] };
        const context = { store, state: store.state, engine, it, current: new Set(), coordinator,
            offices: { sessions: sessionBridge }, now: new Date(), actions: [], followUps: [],
            activationBudget: () => undefined,
            recover: (...args: Parameters<ITContext['recover']>) => recoverAttempt(context, ...args),
        } as unknown as ITContext;
        await recoverBoardPreflights(context);
        store.save();
    };
    const request = () => store.state.coordination!.requests!.at(-1)!;
    const execute = async (intent: HarnessRequest = request()) => {
        const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: intent.id }, 'schedule', intent.action)!;
        await withAssignment(claim, 'delivery', () => executeRequest(store, engine, coordinator, intent));
        store.finishClaim(claim.id, 'completed');
    };
    const advanceTarget = () => { f.state.targetTip = 'f'.repeat(40); f.state.prs[0].base.sha = f.state.targetTip; };
    return { f, job, request, get store() { return store; }, issue, pr, changes, prior, work, reopen, execute, observe, runStage, advanceTarget,
        owner: (value: string) => { owner = value; }, afterRead: (fn: typeof afterRead) => { afterRead = fn; }, refresh };
}

test('the original later move settles once across restart, then the ordinary claim reaches one writer', async () => {
    const x = await fixture();
    const original = structuredClone(x.job());
    await x.observe();
    const id = x.request().id;
    expect(x.request().boardPreflightId).toMatch(/^board-preflight:/);
    x.reopen();
    await x.observe();
    expect(x.request().id).toBe(id);

    // Observe the durable transaction before executeRequest saves anything after the handler.
    const transition = x.store.transition.bind(x.store);
    x.store.transition = (kind, detail, apply, role, ticket) => {
        const result = transition(kind, detail, apply, role, ticket);
        if (kind === 'board-preflight-reconciled') {
            const db = new DatabaseSync(resolve(x.f.root, 'office.sqlite'), { readOnly: true });
            try {
                const saved = savedState({ db });
                expect(saved.coordination!.requests!.find(request => request.id === id)?.status).toBe('completed');
                expect(saved.coordination!.jobs!.find(job => job.id === original.id)?.status).toBe('queued');
            } finally { db.close(); }
        }
        return result;
    };
    await x.execute();
    expect(x.request().status).toBe('completed');
    expect(x.job()).toMatchObject({ status: 'queued', id: original.id, head: original.head, pr: original.pr,
        stage: original.stage, repairCycle: original.repairCycle, steps: original.steps });
    expect(x.job().boardUpdates!.slice(0, -1)).toEqual(original.boardUpdates!.slice(0, -1));
    expect(x.job().baseBoardPreflight).toMatchObject({ event: 'original-status-event', target: BASE, head: HEAD, requestId: id });
    expect(x.f.state.mutations).toHaveLength(1);
    expect(x.work).not.toHaveBeenCalled();

    x.reopen();
    await x.observe();
    await x.execute();
    expect(x.store.state.events.filter(event => event.kind === 'board-preflight-reconciled')).toHaveLength(1);
    expect(x.store.state.coordination!.requests).toHaveLength(1);
    await x.runStage();
    expect(x.work).toHaveBeenCalledExactlyOnceWith('developer', expect.any(String), expect.anything(),
        expect.objectContaining({ stage: 'github-update-base', requestId: original.id, cwd: original.worktree }));
    expect(x.f.state.mutations).toHaveLength(2);
    expect(JSON.parse(x.f.state.mutations[1].args[0])).toMatchObject({ item: 'pr-card', option: 'progress' });
    expect(x.job().repairCycle).toEqual(original.repairCycle);
    expect(x.job().steps).toEqual(original.steps);
});

test.each([
    ['changed source', /candidate head changed/, (x: Awaited<ReturnType<typeof fixture>>) => { x.f.state.prs[0].head.sha = BASE; }],
    ['changed local head', /candidate changed/, (x: Awaited<ReturnType<typeof fixture>>) => { x.f.state.local.head = BASE; }],
    ['dirty checkout', /is dirty/, (x: Awaited<ReturnType<typeof fixture>>) => { x.f.state.local.dirty = true; }],
    ['disagreeing target', /target head/, (x: Awaited<ReturnType<typeof fixture>>) => { x.f.state.targetTip = 'f'.repeat(40); }],
    ['human lane', /human or unknown lane/, (x: Awaited<ReturnType<typeof fixture>>) => { x.issue.status = 'block'; }],
    ['later return', /revision changed/, (x: Awaited<ReturnType<typeof fixture>>) => { x.issue.editedAt = '2026-12-01T16:40:00Z'; }],
    ['same-second return', /history does not corroborate/, (x: Awaited<ReturnType<typeof fixture>>) => {
        x.changes.push({ ...x.changes[0], id: 'second-in-same-provider-second' });
    }],
    ['workflow automation', /history does not corroborate/, (x: Awaited<ReturnType<typeof fixture>>) => { x.changes[0].wasAutomated = true; }],
    ['ownership loss', /ownership/, (x: Awaited<ReturnType<typeof fixture>>) => { x.owner('owned'); }],
    ['removed board card', /card coverage/, (x: Awaited<ReturnType<typeof fixture>>) => { x.f.state.cards.shift(); }],
    ['uncertain writer', /writer may already have started/, (x: Awaited<ReturnType<typeof fixture>>) => {
        x.store.state.workLog!.push({ ...x.prior[0], id: 'current-writer', status: 'interrupted', startedAt: stopped, endedAt: stopped });
    }],
    ['misleading prior result', /not bound to a completed historical candidate/, (x: Awaited<ReturnType<typeof fixture>>) => {
        x.job().steps[1].workerId = x.prior[1].id;
        x.job().steps[1].result.prId = x.job().pr;
    }],
    ['refused result on its input head', /not bound to a completed historical candidate/, (x: Awaited<ReturnType<typeof fixture>>) => {
        x.job().steps[1].result.commit = writerHeads[0];
        x.job().steps[2].result.commit = writerHeads[0];
    }],
    ['replacement attempt', /attempt changed/, (x: Awaited<ReturnType<typeof fixture>>) => {
        x.job().boardUpdates!.at(-1)!.at = '2026-12-01T16:35:54.000Z';
    }],
] as const)('%s keeps the original job stopped and sends no mutation', async (_case, reason, change) => {
    const x = await fixture();
    await x.observe();
    change(x);
    const before = structuredClone(x.job());
    await x.execute();
    expect(x.request()).toMatchObject({ status: 'blocked', detail: expect.stringMatching(reason) });
    expect(x.job()).toEqual(before);
    expect(x.f.state.mutations).toHaveLength(1);
    expect(x.work).not.toHaveBeenCalled();
});

test('both target reads may establish a new recovery baseline for an old stop', async () => {
    const x = await fixture();
    x.advanceTarget();
    await x.observe();
    await x.execute();
    expect(x.job().baseBoardPreflight?.target).toBe(x.f.state.targetTip);
    expect(x.job().status).toBe('queued');
});

test.each(['entry', 'saved source', 'sibling preflight', 'final dispatch', 'current writer', 'ownership'] as const)('%s drift stops the resumed delivery before its next write or writer', async phase => {
    const x = await fixture();
    await x.observe();
    await x.execute();
    expect(x.request().status).toBe('completed');
    if (phase === 'entry') x.advanceTarget();
    if (phase === 'saved source') x.job().head = BASE;
    if (phase === 'ownership') x.owner('owned');
    if (phase === 'current writer') {
        x.store.state.workLog!.push({ ...x.prior[0], id: 'current-writer', status: 'completed', startedAt: stopped, endedAt: stopped });
    }
    if (phase === 'sibling preflight') x.afterRead((query, item) => {
        if (query.includes('fieldValues') && !query.includes('updatedAt') && item === 'pr-card')
            x.issue.editedAt = '2026-12-01T16:40:00Z';
    });
    if (phase === 'final dispatch') x.afterRead(query => {
        if (query.includes('timelineItems') && x.f.state.mutations.length === 2) x.advanceTarget();
    });
    const settle = x.job().boardUpdates!.at(-1)!;
    await x.runStage();
    expect(x.job().status).toBe('blocked');
    expect(x.work).not.toHaveBeenCalled();
    expect(settle.status).toBe('verified');
    expect(x.f.state.mutations).toHaveLength(phase === 'final dispatch' ? 2 : 1);
    if (phase === 'ownership') expect(x.job().detail).toContain('ownership');
    if (phase === 'final dispatch') expect(x.job().detail).toContain('target head changed');
});

test('the writer is told the exact target, and an advanced target refuses its result without retiring the proof', async () => {
    const x = await fixture();
    await x.observe();
    await x.execute();
    const original = structuredClone(x.job());
    const commit = '6'.repeat(40);
    const path = resolve(x.f.artifactRoot(x.job()), 'updated-checks.log');
    writeFileSync(path, 'candidate checks passed');
    x.work.mockImplementation(async () => {
        x.advanceTarget();
        x.f.state.local.head = commit;
        return { ...original.steps.at(-1)!.result, commit, outcome: 'passed',
            evidence: [{ kind: 'checks', id: 'candidate-checks', commit, path, environment: 'fixture',
                summary: 'candidate checks passed', url: '', observedAt: stopped }] };
    });
    await x.runStage();
    expect(x.work.mock.calls[0][1]).toContain(`verify the fetched target is exactly ${BASE}`);
    expect(x.job()).toMatchObject({ status: 'blocked', head: HEAD, detail: expect.stringContaining('target head changed during the writer') });
    expect(x.job().steps.at(-1)).toMatchObject({ stage: 'update-base', result: { outcome: 'passed', commit } });
    expect(x.job().baseBoardPreflight?.acceptedHead).toBeUndefined();
    const request = enqueueRequest(x.store, 'reconcile-base-update', original.key, 'unrelated-saved-work-id');
    await x.execute(request);
    expect(request).toMatchObject({ status: 'blocked', detail: expect.stringContaining('exact target reconciliation') });
    expect(x.job()).toMatchObject({ status: 'blocked', head: HEAD, stage: 'update-base' });
    expect(x.f.state.mutations).toHaveLength(2);
    x.job().status = 'queued';
    await x.runStage();
    expect(x.job().status).toBe('blocked');
    expect(x.work).toHaveBeenCalledTimes(1);
});

test.each(['checks', 'pr'] as const)('the recovered result moves the accepted candidate only with saved checks, evidence=%s', async kind => {
    const x = await fixture();
    await x.observe();
    await x.execute();
    const original = structuredClone(x.job()), commit = '6'.repeat(40);
    const path = resolve(x.f.artifactRoot(x.job()), 'returned-evidence.log');
    writeFileSync(path, 'saved candidate evidence');
    x.work.mockImplementation(async () => {
        x.f.state.local.head = commit;
        return { ...original.steps.at(-1)!.result, commit, outcome: 'passed',
            evidence: [{ kind, id: 'candidate-evidence', commit, path, environment: 'fixture',
                summary: 'saved candidate evidence', url: '', observedAt: stopped }] };
    });
    await x.runStage();
    x.reopen();
    expect(x.job().steps.at(-1)).toMatchObject({ stage: 'update-base', result: { outcome: 'passed', commit } });
    if (kind === 'checks') {
        expect(x.job()).toMatchObject({ status: 'queued', head: commit, stage: 'draft', baseBoardPreflight: { acceptedHead: commit } });
    } else {
        expect(x.job()).toMatchObject({ status: 'blocked', head: HEAD, stage: 'update-base',
            detail: expect.stringContaining('needs saved current-head checks') });
        expect(x.job().baseBoardPreflight?.acceptedHead).toBeUndefined();
        x.job().status = 'queued';
        await x.runStage();
        expect(x.work).toHaveBeenCalledTimes(1);
    }
});

test('a human move during the sibling Effect’s final preflight keeps the card in Block', async () => {
    const x = await fixture();
    await x.observe();
    await x.execute();
    x.afterRead(query => {
        if (query.includes('timelineItems') && x.store.db.prepare("SELECT 1 FROM effects WHERE status='prepared'").get()) {
            x.pr.status = 'block';
            x.pr.editedAt = '2026-12-01T16:40:00Z';
        }
    });
    await x.runStage();
    expect(x.pr.status).toBe('block');
    expect(x.job()).toMatchObject({ status: 'blocked', detail: expect.stringContaining('sibling card Status revision changed') });
    expect(x.f.state.mutations).toHaveLength(1);
    expect(x.work).not.toHaveBeenCalled();
    expect(x.store.db.prepare("SELECT status FROM effects").get()).toMatchObject({ status: 'rejected' });
});

test.each([false, true])('a sibling Effect with a saved mutation response reconciles by exact revision after restart, drift=%s', async drift => {
    const x = await fixture();
    await x.observe();
    await x.execute();
    let refused = false;
    x.afterRead((query, item) => {
        if (!refused && x.f.state.mutations.length === 2 && item === 'pr-card' && query.includes('updatedAt') && !query.startsWith('mutation')) {
            refused = true;
            throw new Error('Lost sibling verification read');
        }
    });
    await x.runStage();
    expect(x.job().status).toBe('blocked');
    expect(x.job().boardUpdates!.at(-1)).toMatchObject({ item: 'pr-card', status: 'uncertain', uncertainEffect: expect.any(String) });
    expect(x.f.state.mutations).toHaveLength(2);
    expect(x.work).not.toHaveBeenCalled();
    if (drift) x.pr.editedAt = '2026-12-01T16:40:00Z';
    x.reopen();
    await x.observe();
    await x.execute();
    expect(x.f.state.mutations).toHaveLength(2);
    if (drift) {
        expect(x.request()).toMatchObject({ status: 'blocked', detail: expect.stringContaining('revision or target changed') });
        expect(x.job().status).toBe('blocked');
        expect(x.work).not.toHaveBeenCalled();
    } else {
        expect(x.request().status).toBe('completed');
        expect(x.job().boardUpdates!.at(-1)).toMatchObject({ item: 'pr-card', status: 'verified' });
        await x.runStage();
        expect(x.work).toHaveBeenCalledTimes(1);
        expect(x.f.state.mutations).toHaveLength(2);
    }
});

test('an exact-head historical request without an attempt binding cannot settle a later stop', async () => {
    const x = await fixture();
    const request = enqueueRequest(x.store, 'reconcile-base-update', x.job().key, HEAD);
    delete request.boardPreflightId;
    await x.execute(request);
    expect(request).toMatchObject({ status: 'blocked', detail: expect.stringContaining('exact request binding') });
    expect(x.job().status).toBe('blocked');
    expect(x.f.state.mutations).toHaveLength(1);
});
