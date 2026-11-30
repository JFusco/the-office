import { afterEach, expect, test } from 'vitest';
import { prepareProposal } from '../../../../server/maintenance/publication/prepare-proposal';
import { reconcileVersionedRun } from '../../../../server/maintenance/publication/reconcile-run';
import { runEffects } from '../../../../server/maintenance/publication/reconcile-publication';
import { StageYield } from '../../../../server/maintenance/stage-yield';
import type { MaintenanceRun } from '../../../../src/shared';
import { cleanupFakes } from './support/fake-maintenance-github';
import { proposalFixture } from './support/proposal-fixture';

afterEach(cleanupFakes);
type Fixture = ReturnType<typeof proposalFixture>;

function prepare(f: Fixture, run: MaintenanceRun, context = f.ctx(undefined, run)) {
    return f.claimed(run, 'maintenance', () => prepareProposal(context));
}

async function successor(f: Fixture) {
    const run: MaintenanceRun = { id: 'next', requestedAt: '', startedAt: '', endedAt: '', status: 'working', weekly: true, stage: 'proposal', error: '', steps: [] };
    f.store.state.maintenance!.runs.push(run);
    await expect(prepare(f, run)).rejects.toBeInstanceOf(StageYield);
    return run;
}

/** Crash at the saved issue or inside the separately prepared assignment's first provider preflight. */
async function interrupted(boundary: 'created' | 'prepared') {
    const f = proposalFixture({}, true), old = f.run;
    f.store.state.coordination!.humanDefaultAssignee = 'OriginalHuman';
    await expect(prepare(f, old)).rejects.toBeInstanceOf(StageYield);
    function crash() {
        f.state.crashed = true;
        f.store.close();
        throw new Error('fixture process stopped');
    }
    const ctx = f.ctx(), save = f.store.save.bind(f.store), execute = ctx.execute;
    f.store.save = () => {
        save();
        if (boundary === 'created' && old.publication!.candidates[0].issue) crash();
    };
    ctx.execute = async (program: string, args: string[], opts?: object) => {
        if (boundary === 'prepared' && program === 'gh' && runEffects(f.store, old.id).some(row => row.operation === 'github-issue-assign' && row.status === 'prepared')) crash();
        return execute(program, args, opts);
    };
    await expect(prepare(f, old, ctx)).rejects.toThrow();
    expect(f.state.crashed).toBe(true);
    f.reopenAfterCrash();
    // Inspect the DB as it was left. No fixture generates a prepared or verified predecessor for this case.
    const effects = runEffects(f.store, old.id);
    expect(effects.find(effect => effect.operation === 'github-issue-create')).toMatchObject({
        status: 'verified', payload: { assignee: 'OriginalHuman', assignAfterCreate: true }, receipt: { number: 100, nodeId: 'I_100' },
    });
    const pending = effects.find(effect => effect.operation === 'github-issue-assign');
    if (boundary === 'prepared') expect(pending).toMatchObject({ status: 'prepared', dispatchedAt: '' });
    else expect(pending).toBeUndefined();
    expect(f.state.writes).toEqual(['issue-create']);
    f.store.state.coordination!.humanDefaultAssignee = 'ChangedHuman';
    return { f, pending };
}

async function reconcileOriginal(f: Fixture) {
    f.store.recover();
    const old = f.store.state.maintenance!.runs.find(run => run.id === f.run.id)!;
    expect(old.status).toBe('interrupted');
    const settled = await f.claimed(old, 'reconciliation', () => reconcileVersionedRun(f.store, old, f.ctx().execute), 'maintenance-readback', `recovery:${old.id}`);
    expect(settled?.status).toBe('reconciled');
    expect(f.state.writes).toEqual(['issue-create']);
}

test.each(['created', 'prepared'] as const)('a qualified successor of a %s predecessor uses the original create and selected human once', async boundary => {
    const { f, pending } = await interrupted(boundary);
    await reconcileOriginal(f);
    const [issue] = f.state.issues;
    issue.title += ' (clarified)';
    issue.body = 'Edited by a maintainer after the original receipt was retained.';
    const next = await successor(f);
    await expect(prepare(f, next)).resolves.toMatchObject({ kind: 'ready', issue: { number: 100, adopted: true } });
    expect(f.state.assignmentPosts).toEqual([{ number: 100, assignees: ['OriginalHuman'] }]);
    const assignments = runEffects(f.store, next.id).filter(row => row.operation === 'github-issue-assign');
    expect(assignments).toHaveLength(1);
    expect(assignments[0]).toMatchObject({ status: 'verified', attemptId: next.id, work: { kind: 'maintenance', id: next.id } });
    if (pending) expect(f.store.getEffect(pending.id)).toMatchObject({ status: 'rejected', dispatchedAt: '', work: { id: f.run.id } });
    await prepare(f, next);
    expect(f.state.writes).toEqual(['issue-create', 'issue-assign']);
});

test('a successor cannot retire a prepared assignment while its original maintenance claim is still running', async () => {
    const { f, pending } = await interrupted('prepared');
    expect(f.store.activeClaims().some(claim => claim.work.id === f.run.id)).toBe(true);
    const next = await successor(f);
    await expect(prepare(f, next)).rejects.toThrow();
    expect(f.store.getEffect(pending!.id)).toMatchObject({ status: 'prepared', dispatchedAt: '' });
    expect(next.publication?.candidates[0].candidate).toBeUndefined();
    expect(f.state.writes).toEqual(['issue-create']);
});

test.each(['author', 'node', 'duplicate receipt', 'missing verified create', 'overlapping intent'] as const)('a successor cannot use a create with changed or ambiguous ownership (%s)', async drift => {
    const { f } = await interrupted('created');
    await reconcileOriginal(f);
    const [issue] = f.state.issues;
    if (drift === 'author') issue.user.login = 'OriginalHuman';
    if (drift === 'node') issue.node_id = 'I_replacement';
    const create = runEffects(f.store, f.run.id).find(row => row.operation === 'github-issue-create')!;
    if (drift === 'missing verified create') f.store.putEffect({ ...create, status: 'rejected' });
    if (drift === 'duplicate receipt') {
        const id = 'other';
        f.store.putEffect({ ...create, id: create.id.replace(f.run.id, id), work: { ...create.work, id }, attemptId: id });
    }
    if (drift === 'overlapping intent') {
        const id = 'assign-unowned:' + f.repository + ':' + issue.number;
        f.store.putEffect({ ...create, id, operation: 'github-issue-assign', work: { projectId: f.project.id, kind: 'issue', id: String(issue.number) },
            attemptId: id, target: issue.html_url, status: 'uncertain', payload: { assignees: ['IntakeHuman'] }, expectedState: { assignees: [] }, receipt: null, verifiedAt: '' });
    }
    const next = await successor(f);
    await expect(prepare(f, next)).rejects.toThrow();
    expect(next.publication!.candidates[0].candidate).toBeUndefined();
    expect(f.state.writes).toEqual(['issue-create']);
});

test.each([
    ['two humans', [{ login: 'Alice' }, { login: 'Bob' }], true],
    ['a human and bot', [{ login: 'Bob' }, { login: 'app[bot]' }], true],
    ['only a bot', [{ login: 'app[bot]' }], false],
    ['incomplete owner', [{ type: 'User' }], false],
] as const)('a resumed create preserves the provider owner rows (%s)', async (_name, assignees, ready) => {
    const { f } = await interrupted('created');
    await reconcileOriginal(f);
    f.state.issues[0].assignees = [...assignees];
    const next = await successor(f), result = prepare(f, next);
    if (ready) await expect(result).resolves.toMatchObject({ kind: 'ready' });
    else {
        await expect(result).rejects.toThrow();
        expect(next.publication!.candidates[0].candidate).toBeUndefined();
    }
    expect(f.state.issues[0].assignees).toEqual(assignees);
    expect(f.state.writes).toEqual(['issue-create']);
});

test('a verified assignment withdrawn before candidate preparation stays withdrawn on the successor', async () => {
    const f = proposalFixture({}, true);
    await expect(prepare(f, f.run)).rejects.toBeInstanceOf(StageYield);
    const ctx = f.ctx(), execute = ctx.execute;
    ctx.execute = async (program: string, args: string[], opts?: object) => {
        if (runEffects(f.store, f.run.id).some(row => row.operation === 'github-issue-assign' && row.status === 'verified')) {
            f.state.crashed = true;
            f.store.close();
            throw new Error('fixture process stopped after assignment verification');
        }
        return execute(program, args, opts);
    };
    await expect(prepare(f, f.run, ctx)).rejects.toThrow();
    expect(f.state.crashed).toBe(true);
    f.reopenAfterCrash();
    f.store.recover();
    const old = f.store.state.maintenance!.runs[0];
    expect(await f.claimed(old, 'reconciliation', () => reconcileVersionedRun(f.store, old, f.ctx().execute), 'maintenance-readback', `recovery:${old.id}`)).toMatchObject({ status: 'reconciled' });
    f.state.issues[0].assignees = [];
    f.store.state.coordination!.humanDefaultAssignee = 'ChangedHuman';
    const next = await successor(f);
    await expect(prepare(f, next)).rejects.toThrow(/previously assigned/);
    expect(next.publication!.candidates[0].candidate).toBeUndefined();
    expect(f.state.writes).toEqual(['issue-create', 'issue-assign']);
    expect(f.state.issues[0].assignees).toEqual([]);
});

test.each(['lost claim', 'competing delivery'] as const)('interleaving %s during assignment preflight authorizes no provider write', async change => {
    const f = proposalFixture();
    await expect(prepare(f, f.run)).rejects.toBeInstanceOf(StageYield);
    const ctx = f.ctx(), execute = ctx.execute;
    let changed = false;
    ctx.execute = async (program: string, args: string[], opts?: object) => {
        const response = await execute(program, args, opts);
        if (!changed && program === 'gh' && runEffects(f.store, f.run.id).some(row => row.operation === 'github-issue-assign' && row.status === 'prepared')) {
            changed = true;
            if (change === 'lost claim') f.store.finishClaim(f.store.activeClaims()[0].id, 'interrupted');
            else (f.store.state.coordination!.jobs ??= []).push({ id: 'delivery', key: 'GH-100', status: 'working', stage: 'implement' } as any);
        }
        return response;
    };
    await expect(prepare(f, f.run, ctx)).rejects.toThrow();
    expect(changed).toBe(true);
    expect(f.run.publication!.candidates[0].candidate).toBeUndefined();
    expect(f.state.writes).toEqual(['issue-create']);
});
