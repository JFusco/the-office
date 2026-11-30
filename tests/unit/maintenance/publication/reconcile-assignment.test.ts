import { afterEach, expect, test } from 'vitest';
import { prepareProposal } from '../../../../server/maintenance/publication/prepare-proposal';
import { reconcileVersionedRun } from '../../../../server/maintenance/publication/reconcile-run';
import { runEffects } from '../../../../server/maintenance/publication/reconcile-publication';
import { StageYield } from '../../../../server/maintenance/stage-yield';
import { cleanupFakes } from './support/fake-maintenance-github';
import { proposalFixture } from './support/proposal-fixture';

afterEach(cleanupFakes);

async function lostAssignment() {
    const f = proposalFixture({}, true);
    f.store.state.coordination!.humanDefaultAssignee = 'OriginalHuman';
    const prepare = () => f.claimed(f.run, 'maintenance', () => prepareProposal(f.ctx()));
    await expect(prepare()).rejects.toBeInstanceOf(StageYield);
    f.state.faults['issue-assign'] = 'lost';
    await expect(prepare()).rejects.toThrow(/502/);
    expect(f.state.issues[0].assignees).toEqual([{ login: 'OriginalHuman' }]);
    f.reopen();
    f.store.recover();
    const run = f.store.state.maintenance!.runs[0], candidate = run.publication!.candidates[0];
    expect(run.status).toBe('interrupted');
    expect(candidate.issue).toMatchObject({ number: 100, nodeId: 'I_100' });
    const effect = runEffects(f.store, run.id).find(row => row.operation === 'github-issue-assign')!;
    expect(effect.status).toBe('uncertain');
    f.store.state.coordination!.humanDefaultAssignee = 'ChangedHuman';
    const readBack = (execute = f.ctx().execute) => f.claimed(run, 'reconciliation',
        () => reconcileVersionedRun(f.store, run, execute), 'maintenance-readback', `recovery:${run.id}`);
    return { f, run, candidate, effect, readBack };
}

test.each(['same', 'provider node', 'create writer', 'selected human', 'candidate node', 'candidate key', 'missing candidate'] as const)(
    'an interrupted assignment settles only for its original CMS candidate, issuer and observed human (%s)', async drift => {
        const { f, run, candidate, effect, readBack } = await lostAssignment();
        const [issue] = f.state.issues;
        if (drift === 'provider node') issue.node_id = 'I_replacement';
        if (drift === 'create writer') issue.user.login = 'OriginalHuman';
        if (drift === 'selected human') issue.assignees = [{ login: 'ChangedHuman' }];
        if (drift === 'candidate node') candidate.issue!.nodeId = 'I_other';
        if (drift === 'candidate key') candidate.key = 'cms-other';
        if (drift === 'missing candidate') run.publication!.candidates = [];
        const result = await readBack();
        if (drift === 'same') {
            expect(result?.status).toBe('reconciled');
            expect(f.store.getEffect(effect.id)).toMatchObject({ status: 'verified', receipt: { assignees: ['OriginalHuman'] } });
        } else {
            expect(result?.status).toBe('interrupted');
            expect(f.store.getEffect(effect.id)).toEqual(effect);
        }
        expect(f.state.writes).toEqual(['issue-create', 'issue-assign']);
    });

test('a recovery claim retired during its assignment read cannot settle or advance the saved run', async () => {
    const { f, run, effect, readBack } = await lostAssignment();
    const execute = f.ctx().execute;
    let released = false;
    await expect(readBack(async (program: string, args: string[], options: unknown) => {
        const response = await execute(program, args, options);
        if (program === 'gh' && args[1] === `repos/${f.repository}/issues/100`) {
            const claim = f.store.activeClaims().find(entry => entry.work.kind === 'reconciliation')!;
            f.store.finishClaim(claim.id, 'interrupted');
            released = true;
        }
        return response;
    })).rejects.toThrow(/claim/);
    expect(released).toBe(true);
    expect(f.store.getEffect(effect.id)).toEqual(effect);
    expect(run.status).toBe('interrupted');
    expect(f.state.writes).toEqual(['issue-create', 'issue-assign']);
});
