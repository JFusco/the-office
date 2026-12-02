import { DatabaseSync } from 'node:sqlite';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { enqueueRequest } from '../../../../server/scheduling/requests';
import { savedState } from '../../store/saved-state-fixture';
import { BASE, HEAD, cleanupFakes } from '../support/fake-github';
import { laterBoardPreflight as fixture, stopped, writerHeads } from '../support/later-board-preflight';

afterEach(() => { vi.useRealTimers(); cleanupFakes(); });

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
