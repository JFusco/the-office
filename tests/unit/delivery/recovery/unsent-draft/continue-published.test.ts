import { afterEach, expect, test, vi } from 'vitest';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import * as identity from '../../../../../server/office/release-identity';
import { continuePublishedDraft } from '../../../../../server/delivery/recovery/unsent-draft/continue-published';
import { assertBoundDraft } from '../../../../../server/delivery/recovery/unsent-draft/resume';
import { draftLaneReceipt } from '../../../../../server/delivery/recovery/unsent-draft/facts';
import { cleanupFakes } from '../../support/fake-github';
import { reviewedDraft } from '../stale-draft/reviewed-draft-fixture';
import { freshStageResult } from '../stale-draft/test-result';
import type { Execute } from '../../../../../server/delivery/publication/original-git';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

/** Persist the old mismatch after GitHub receives the one push. Then serve the corrective release. */
async function historicalStop() {
    const f = await reviewedDraft('progress', { onDisk: true });
    await f.stage(); await f.stage();
    const id = f.job.id, head = f.job.head;
    const stopAfterPush: Execute = async (program, args, options) => {
        const result = await f.execute(program, args, options);
        if (program === 'git' && args[0] === 'push') f.state.prs[0].base.sha = '0'.repeat(40);
        return result;
    };
    const original = new GitHubDelivery(f.store, f.engine, stopAfterPush);
    await claimedDelivery(f.store, f.job, () => original.step(f.job), false);
    expect(f.job).toMatchObject({ stage:'draft', status:'blocked', detail:'Error: The authorized PR or target changed during publication' });
    f.state.prs[0].base.sha = f.input.target;
    const reopened = f.reopen();
    const job = reopened.delivery.jobs.find(j => j.id === id)!;
    const saved = job.unsentDraftRecovery!, push = saved.push!;
    expect(reopened.store.getEffect(push.id)).toMatchObject({status:'verified',receipt:{ head }});
    const release = { ...f.release(), commit:'8'.repeat(40), hash:'b'.repeat(64) };
    vi.mocked(identity.releaseIdentity).mockImplementation(({ loadedHash }) => loadedHash === release.hash
        ? release : { status:'unknown',reason:'fixture loaded hash mismatch' });
    const packet = { job:id, stop:saved.card.id, failureAt:saved.failure!.at, claim:push.claim, push:push.id, head,
        target:f.input.target, pr:job.pr, revision:draftLaneReceipt(reopened.store,job,true).revision, fromRelease:f.input.release, release:release.commit };
    const admit = (execute: Execute = f.execute) => continuePublishedDraft(reopened.store, job.key, packet, execute, () => release);
    const step = (execute: Execute = f.execute) => claimedDelivery(reopened.store, job, () => new GitHubDelivery(reopened.store,reopened.engine,execute).step(job), false);
    const pushes = () => f.provider.filter(c => c.startsWith('git push ')).length;
    const writes = () => f.state.mutations.filter(m => m.method === 'GRAPHQL' && JSON.parse(m.args[0]).mutation?.includes(':in-review:lane:')).length;
    return { ...f, ...reopened, job, packet, admit, step, pushes, writes, replacement:release };
}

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
