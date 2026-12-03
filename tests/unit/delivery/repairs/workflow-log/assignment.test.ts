import { expect, test } from 'vitest';
import { currentAssignment, withAssignment } from '../../../../../server/workers/assignment-context';
import { digest } from '../../../../../server/store/readback-evidence';
import { inspectWorkflowLog } from '../../../../../server/delivery/repairs/workflow-log/inspect';
import { logFixture } from './fixture';

test('first normal PM diagnosis consumes the exact failed attempt once and records who supplied its excerpts', async () => {
    const f = logFixture();
    await expect(f.recover()).rejects.toThrow('fixture diagnosis');
    expect(f.gets).toEqual(['repos/JFusco/brain/actions/runs/20/attempts/1/logs']);
    expect(f.prompts).toHaveLength(1); expect(f.prompts[0]).toContain('Unique failed-step line from ZIP');
    expect(f.prompts[0]).toContain('Do not fetch workflow logs again');
    expect(f.job.ciDiagnosticAssignment).toMatchObject({ at:f.job.ciRecoveryAttemptAt, disposition:'excerpts', reason:'failure-excerpts' });
    await expect(f.recover()).rejects.toThrow('fixture diagnosis');
    expect(f.prompts[1]).toContain('READ-BACK ONLY'); expect(f.gets).toHaveLength(1);
});

test.each(['ambiguous-failure','missing-run-identity','changed-attempt'] as const)('normal diagnosis reports %s without an archive request', async reason => {
    const f = logFixture();
    if (reason === 'ambiguous-failure') f.runs.push({ ...f.run, id:21 });
    if (reason === 'missing-run-identity') delete (f.run as any).run_attempt;
    if (reason === 'changed-attempt') f.events.inventory = n => { if(n === 2) f.run.run_attempt = 2; };
    await expect(f.recover()).rejects.toThrow('fixture diagnosis');
    expect(f.prompts[0]).toContain(reason); expect(f.job.ciDiagnosticAssignment?.disposition).toBe('gap');
    expect(f.gets).toEqual([]);
});

test.each([1, 2])('an unclassifiable row in inventory %i prevents an archive request', async inventory => {
    const f = logFixture();
    const unclassified = { ...f.run, id: 21 };
    Reflect.deleteProperty(unclassified, 'event');
    f.events.inventory = n => { if (n === inventory) f.runs.push(unclassified); };
    await expect(f.recover()).rejects.toThrow(inventory === 1 ? 'coverage is incomplete' : 'fixture diagnosis');
    expect(f.gets).toEqual([]);
    if (inventory === 1) {
        expect(f.prompts).toEqual([]);
        expect(f.job.ciDiagnosticInput).toBeUndefined();
    } else {
        expect(f.job.ciDiagnosticInput).toMatchObject({ state: 'selection-gap', reason: 'incomplete-inventory' });
        expect(f.prompts[0]).toContain('incomplete-inventory');
    }
});

test.each(['pause','replaced claim','competing marker','later failure'])('a mid-GET %s cannot dispatch or claim PM work on the suspended assignment', async change => {
    const f = logFixture();
    f.events.afterGet = () => {
        if (change === 'competing marker') f.job.ciRecoveryAttemptAt = 'another-owner';
        else if (change === 'replaced claim') {
            f.store.finishClaim(currentAssignment()!.claim.id,'completed');
            f.store.claimWork({projectId:f.store.project.id,kind:'delivery',id:f.job.id},'other owner','ci-recovery','delivery');
        } else f.store.state.paused = true;
    };
    await expect(f.recover()).rejects.toThrow();
    expect(f.prompts).toEqual([]); expect(f.job.ciRecoveryAttemptAt).toBe(change === 'competing marker' ? 'another-owner' : undefined);
    expect(f.job.ciDiagnosticAssignment).toBeUndefined();
    const input = inspectWorkflowLog(f.store,f.job);
    if (change === 'competing marker') expect(input.reason).toBe('incomplete-reservation');
    else expect(input.bytes).toEqual(f.archive);
    if (change === 'pause' || change === 'later failure') {
        f.store.state.paused = false; if (change === 'later failure') f.run.run_attempt = 2;
        await expect(f.recover()).rejects.toThrow('fixture diagnosis');
        expect(f.job.ciDiagnosticAssignment?.reason).toBe(change === 'pause' ? 'failure-excerpts' : 'stale-attempt');
        expect(f.prompts[0].includes('Unique failed-step line from ZIP')).toBe(change === 'pause');
        expect(f.gets).toHaveLength(1);
    }
});

test('a replacement claim can consume the reservation without the suspended capture changing its assignment', async () => {
    const f = logFixture();
    let replacementMarker: string | undefined;
    f.events.afterGet = async () => {
        f.store.finishClaim(currentAssignment()!.claim.id, 'completed');
        const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: f.job.id },
            'replacement owner', 'ci-recovery', 'delivery')!;
        try {
            await expect(withAssignment(claim, 'delivery', () => f.delivery.recoverMergeCI(f.job))).rejects.toThrow('fixture diagnosis');
            replacementMarker = f.job.ciRecoveryAttemptAt;
            expect(f.job.ciDiagnosticAssignment).toMatchObject({ claim: claim.id, disposition: 'gap', reason: 'incomplete-reservation' });
        } finally { f.store.finishClaim(claim.id, 'completed'); }
    };
    await expect(f.recover()).rejects.toThrow('reservation changed');
    const reserved = f.job.ciDiagnosticInput;
    if (reserved?.state !== 'reserved') throw new Error('Replacement assignment lost its reservation');
    expect(replacementMarker).toBeTruthy();
    expect(f.job.ciRecoveryAttemptAt).toBe(replacementMarker);
    expect(f.job.ciDiagnosticAssignment?.inputSha256).toBe(digest(reserved));
    expect(f.receipt(reserved.owner).disposition).toBe('office-write');
    expect(f.gets).toHaveLength(1);
    expect(f.prompts).toHaveLength(1);
});

test.each(['running', 'passed'])('a refreshed %s inventory returns to watching after scanner handling', async state => {
    const f = logFixture();
    f.events.inventory = n => {
        if (n !== 2) return;
        if (state === 'running') Object.assign(f.run, { run_attempt: 2, status: 'in_progress', conclusion: null });
        else f.run.conclusion = 'success';
    };
    await f.recover();
    expect(f.job.status).toBe('watching');
    expect(f.job.ciRecoveryAttemptAt).toBeUndefined();
    expect(f.job.ciDiagnosticInput).toBeUndefined();
    expect(f.prompts).toEqual([]);
    expect(f.gets).toEqual([]);
});

test.each(['running','passed','follow-up'])('%s recovery carries on without reserving input or assigning a PM', async state => {
    const f = logFixture();
    if (state === 'follow-up') f.job.ciFollowupKey = 'GH-888';
    if (state === 'passed') f.run.conclusion = 'success';
    if (state === 'running') f.run.status = 'queued';
    await f.recover();
    expect(f.gets).toEqual([]); expect(f.prompts).toEqual([]); expect(f.job.ciDiagnosticInput).toBeUndefined();
});

test('an overlapping legacy marker preserves the owning assignee and forces a read-only PM', async () => {
    const f = logFixture();
    f.job.candidateRecovery = { head:f.job.head, findingIds:[], summary:'legacy ownership fixture' };
    f.delivery.verifyPR = async () => {
        f.job.ciRecoveryAssignee = 'original-owner';
        f.job.ciRecoveryAttemptAt = '2026-12-02T01:00:00Z';
        f.store.save();
        return f.pr;
    };
    await expect(f.recover()).rejects.toThrow('fixture diagnosis');
    expect(f.readOnly).toEqual([true]); expect(f.prompts[0]).toContain('READ-BACK ONLY');
    expect(f.job).toMatchObject({ciRecoveryAssignee:'original-owner',ciRecoveryAttemptAt:'2026-12-02T01:00:00Z'});
    expect(f.job.ciDiagnosticInput).toBeUndefined(); expect(f.gets).toEqual([]);
});

test('legacy verification stops when another owner replaces the stored job', async () => {
    const f = logFixture();
    f.job.candidateRecovery = { head: f.job.head, findingIds: [], summary: 'legacy ownership fixture' };
    const replacement = { ...f.job, ciRecoveryAssignee: 'replacement-owner', ciRecoveryAttemptAt: '2026-12-02T01:00:00Z' };
    f.delivery.verifyPR = async () => {
        f.delivery.jobs[0] = replacement;
        f.store.save();
        return f.pr;
    };
    await f.recover();
    expect(f.delivery.jobs[0]).toBe(replacement);
    expect(replacement).toMatchObject({ ciRecoveryAssignee: 'replacement-owner', ciRecoveryAttemptAt: '2026-12-02T01:00:00Z' });
    expect(f.job.ciRecoveryAttemptAt).toBeUndefined();
    expect(f.prompts).toEqual([]);
    expect(f.gets).toEqual([]);
});
