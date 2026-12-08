import { historicalStop } from './historical-stop';
import { afterEach, expect, test, vi } from 'vitest';
import * as identity from '../../../../../server/office/release-identity';
import { assertBoundDraft } from '../../../../../server/delivery/recovery/unsent-draft/resume';
import { cleanupFakes } from '../../support/fake-github';
import { freshStageResult } from '../../support/fresh-stage-result';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });


test('the original historical job finishes its verified publication and receives a separate readiness verdict',async () => {
    const f = await historicalStop();
    const before = structuredClone(f.job.unsentDraftRecovery!.input);
    const disposition = await f.admit();
    expect(await f.admit()).toEqual(disposition);
    expect(f.job.unsentDraftRecovery!.input).toEqual(before);
    await f.step();
    expect(f.job.stage,f.job.detail).toBe('prepare-pr');
    await f.step();
    expect(f.job.stage,f.job.detail).toBe('lead-pr');
    const readiness = vi.spyOn(f.engine.agents,'run').mockImplementation(async role => {
        expect(role).toBe('lead');
        return { ...freshStageResult(f.job,f.job.head,'',true), evidence:[], outcome:'blocked',
            summary:'Sam requires updated PR verification.', blocker:'PR verification still cites the old head.' } as never;
    });
    await f.step();
    expect(readiness,f.job.detail).toHaveBeenCalledTimes(1);
    expect(f.job.steps.at(-1)).toMatchObject({stage:'lead-pr',result:{outcome:'blocked',commit:f.packet.head}});
    expect(f.job).toMatchObject({ status:'watching', stage:'lead-pr' });
    expect(f.writes()).toBe(1);
    expect(f.pushes()).toBe(1);
    expect(f.state.cards[0].status).toBe('review');
});

test('a rollback cannot resume the replacement grant under its original release hash', async () => {
    const f = await historicalStop();
    await f.admit();
    const saved = f.job.unsentDraftRecovery!;
    expect(saved.continuation?.previousHash).toBe(f.release().hash);
    expect(saved.loadedHash).toBe(f.replacement.hash);
    vi.mocked(identity.releaseIdentity).mockReturnValue(f.release());
    expect(() => assertBoundDraft(f.store, f.job)).toThrow('release');
    expect(f.pushes()).toBe(1);
    expect(f.writes()).toBe(0);
});

test.each(['candidate','target','human edit','duplicate intent','wrong failure'] as const)('does not admit a changed %s',async change => {
    const f = await historicalStop();
    if (change === 'candidate') f.state.remote[f.job.branch] = f.input.published;
    if (change === 'target') f.state.targetTip = f.input.previousTarget;
    if (change === 'human edit') f.state.cards[0].editedAt = '2026-12-01T00:00:00Z';
    if (change === 'duplicate intent') f.store.putEffect({...f.store.getEffect(f.packet.push)!,id:f.packet.push+':duplicate'});
    if (change === 'wrong failure') f.packet.failureAt = '2026-12-01T00:00:00Z';
    await expect(f.admit()).rejects.toThrow();
    expect(f.job.status).toBe('blocked');
    expect(f.pushes()).toBe(1);
    expect(f.writes()).toBe(0);
});

test.each(['target','PR base','field revision'] as const)('a %s moving during board preflight prevents the first write',async reason => {
    const f = await historicalStop();
    await f.admit();
    const id = 'harness:'+f.job.id+':draft:'+f.job.head+':in-review:lane:'+f.job.stoppedCard!.route!.item;
    let changed = false;
    await f.step(async (program,args,options) => {
        if (!changed && f.store.getEffect(id)?.status === 'prepared') {
            if (reason === 'target') f.state.targetTip = f.input.previousTarget;
            if (reason === 'PR base') f.state.prs[0].base.sha = f.input.previousTarget;
            if (reason === 'field revision') f.state.cards[0].editedAt = '2026-12-01T00:00:00Z';
            changed = true;
        }
        return f.execute(program,args,options);
    });
    expect(changed).toBe(true);
    expect(f.job.status).toBe('blocked');
    expect(f.writes()).toBe(0);
    expect(f.pushes()).toBe(1);
    await f.admit();
    expect(f.job.status).toBe('blocked');
});


test('a later human edit during the last PR read preserves the field and holds draft completion', async () => {
    const f = await historicalStop();
    await f.admit();
    const id = 'harness:'+f.job.id+':draft:'+f.job.head+':in-review:lane:'+f.job.stoppedCard!.route!.item;
    let edited = false;
    await f.step(async (program,args,options) => {
        const response = await f.execute(program,args,options);
        if (!edited && f.store.getEffect(id)?.status === 'verified' && program==='gh' && args.includes('repos/JFusco/cms-field-vocabulary/pulls/192')) {
            f.state.cards[0].status='block';
            f.state.cards[0].editedAt='2026-12-02T01:02:03Z';
            edited=true;
        }
        return response;
    });
    expect(edited).toBe(true);
    expect(f.job).toMatchObject({ status:'blocked',stage:'draft' });
    expect(f.job.unsentDraftRecovery?.completedAt).toBeUndefined();
    expect(f.state.cards[0]).toMatchObject({ status:'block',editedAt:'2026-12-02T01:02:03Z' });
    expect(f.pushes()).toBe(1);
    expect(f.writes()).toBe(1);
});

test.each(['replaced', 'retained', 'historical'] as const)('checks current owners after checking the published refs: %s', async scenario => {
    const f = await historicalStop();
    if (scenario !== 'historical') f.job.admittedAssignees = ['OwnerOne','OwnerTwo'];
    f.state.issue.assignees = [{login:'OwnerOne'}];
    let switched = false;
    const run = f.admit(async (program,args,options) => {
        const output = await f.execute(program,args,options);
        if (program === 'git' && args[0] === 'ls-remote') {
            switched = true;
            f.state.issue.assignees = scenario === 'historical' ? [] : [{login:scenario === 'replaced' ? 'Replacement' : 'OwnerTwo'}];
        }
        return output;
    });
    if (scenario === 'replaced') {
        await expect(run).rejects.toThrow('Issue no longer belongs');
        expect(f.job.status).toBe('blocked');
        expect(f.job.unsentDraftRecovery?.continuation).toBeUndefined();
    } else {
        await run;
        expect(f.job.status).toBe('resuming-draft');
    }
    expect(switched).toBe(true);
    expect(f.provider.filter(call => call.startsWith('git push '))).toHaveLength(1);
});
