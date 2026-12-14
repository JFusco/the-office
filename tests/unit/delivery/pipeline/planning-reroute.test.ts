import { expect, test } from 'vitest';
import type { Finding, TicketJob, WorkApproach } from '../../../../src/shared';
import { planningFindings, planningRejection, PlanningRefusal, REROUTE_FINDINGS } from '../../../../server/delivery/pipeline/planning-reroute';
import { stopReason } from '../../../../server/delivery/pipeline/stop-reason';

const at = '2026-12-02T00:00:00.000Z';
function stopped(): TicketJob {
    const approach: WorkApproach = { plan: 'reviewed', review: 'full', validation: 'browser', checks: ['browser'], reason: 'Broad change' };
    return { id: 'job', key: 'GH-10', requestedAt: at, stage: 'implement', status: 'blocked', head: '', pr: 0, branch: 'codex/proposal',
        prUrl: '', worktree: '', steps: [], stop: { kind: 'unclassified', at }, detail: 'Error: Resolve new findings before changing the route',
        approach, decisions: [{ role: 'developer', stage: 'implement', approach, at }] };
}

test('a legacy refusal identifies the case, never the lost findings or fault', () => {
    const job = stopped();
    expect(planningRejection(job)).toBe('unknown');
    expect(planningRejection({ ...job, detail: job.detail + ' ' })).toBeUndefined();
    expect(planningRejection({ ...job, status: 'queued' })).toBeUndefined();
    expect(planningRejection({ ...job, stage: 'review' })).toBeUndefined();
    expect(planningRejection({ ...job, decisions: [] })).toBeUndefined();
    expect(planningRejection({ ...job, stop: { kind: 'uncertain-effect', at } })).toBeUndefined();
    expect(planningRejection({ ...job, approach: { ...job.approach!, reason: 'Changed' } })).toBeUndefined();
});

test('only typed evidence can prove all-advisory vetoes or a worker contract error', () => {
    const job = stopped();
    const note: Finding = { id: 'private', summary: 'private', expected: 'private', actual: 'private', status: 'open', advisory: true, attempts: 0 };
    const diagnose = (findings: Finding[], prework = true) => {
        const refusal = new PlanningRefusal(planningFindings(findings, prework));
        expect(refusal.message).toBe(REROUTE_FINDINGS);
        job.stop = stopReason(refusal, false, new Date(at));
        expect(JSON.stringify(job.stop)).not.toContain('private');
        return planningRejection(job);
    };
    expect(diagnose([note, { ...note, status: 'verified' }])).toBe('harness');
    expect(diagnose([{ ...note, advisory: false }])).toBe('worker');
    expect(diagnose([note], false)).toBe('unknown');
    expect(diagnose([{ ...note, advisory: undefined }])).toBe('unknown');
    expect(diagnose([{ ...note, status: 'fixed' }])).toBe('unknown');
    expect(diagnose([])).toBe('unknown');
    job.stop!.planningReroute!.advisory = -1;
    expect(planningRejection(job)).toBe('unknown');
    expect(stopReason(new Error(REROUTE_FINDINGS), false, new Date(at))).toEqual({ kind: 'unclassified', at });
});
