import { unlinkSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { selectionReturn } from '../../../../../server/delivery/readiness/major-upgrades/selection-return';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture } from './fixture';

afterEach(cleanupFakes);

function mark(f: ReturnType<typeof majorFixture>) {
    const { job, store } = f;
    job.status = 'blocked';
    job.updatedAt = store.clock.now().toISOString();
    job.stoppedCard = { id: 'blocked', phase: 'commented', stage: job.stage, stop: stoppedAt(job),
        repository: store.project.repository, reason: job.detail };
    return () => selectionReturn(store, job);
}

test.each(['valid', 'missing receipt', 'different stop', 'another claim', 'real regression', 'another finding', 'wrong commit'])(
    'a premature request for review gets one fresh selection (%s)', async scenario => {
        const f = majorFixture(), { job, store, live } = f;
        await f.gate();
        live.refuse = true;
        const findings = [{ id: scenario === 'real regression' ? 'regression' : 'independent-review', status: 'open' }];
        if (scenario === 'another finding') findings.push({ id: 'defect', status: 'open' });
        live.verdict.findings = findings as never;
        if (scenario === 'wrong commit') live.verdict.commit = '1'.repeat(40);
        await f.step();
        const read = mark(f);
        const last = store.state.workLog!.at(-1)!;
        if (scenario === 'missing receipt') unlinkSync(resolve(store.dataRoot, 'sessions', last.id, 'execution-completion.json'));
        if (scenario === 'different stop') job.detail = 'operator hold';
        if (scenario === 'another claim') store.state.workLog!.push({ ...last, id: 'later', claimId: 'later' });
        if (scenario !== 'valid') return expect(read()).toBeUndefined();
        const step = read()!;
        expect(step.stage).toBe('major-selection-gap');
        expect(step.result.outcome).toBe('blocked');
        job.steps.push(step);
        expect(read()).toBeUndefined();
        await expect(f.gate(true)).rejects.toThrow(/stale/);
    });

test.each(['invalid path', 'extra evidence', 'different error', 'dispatched'])('reproduce the original parser refusal (%s)', async scenario => {
    const f = majorFixture(rows => {
        if (scenario === 'extra evidence') rows.push({ ...rows[0], id: 'pr' });
        else rows[0].path = 'scripts/run.js';
    });
    await f.gate();
    const error = await f.step().catch(e => e);
    expect(error).toBeInstanceOf(Error);
    f.job.detail = scenario === 'different error' ? 'failed test' : String(error);
    f.job.stop = { kind: 'unclassified', at: f.store.clock.now().toISOString() };
    const read = mark(f);
    const workers = f.store.state.workLog!;
    if (scenario === 'dispatched') workers.push({ ...workers.at(-1)!, stage: 'harness-major-checks-before-install' });
    expect(!!read()).toBe(['invalid path', 'extra evidence'].includes(scenario));
});

test('a coverage-only review sends the specific gap back to QA and requires a new pair and new review', async () => {
    const f = majorFixture(), { live, job } = f;
    await f.gate();
    await f.step();
    live.refuse = true;
    live.verdict.findings = [{ id: 'hook-regression-coverage', status: 'open', expected: 'Exercise the affected hook' }] as never;
    await f.step();
    const read = mark(f);
    const step = read()!;
    expect(step.stage).toBe('major-review-gap');
    job.steps.push(step);
    expect(read()).toBeUndefined();
    live.refuse = false;
    live.verdict.findings = [];
    await expect(f.gate(true)).rejects.toThrow(/stale/);
    await f.gate();
    expect(job.stage).toBe('validate');
    await f.step();
    expect(live.tasks.at(-1)).toContain('Exercise the affected hook');
    expect(job.stage).toBe('lead-pr');
    await expect(f.gate(true)).rejects.toThrow(/stale/);
    await f.step();
    expect(await f.gate(true)).toBe(false);
    expect(job.steps.map(s => s.stage)).toEqual(['major-checks', 'major-review-gap', 'major-checks', 'major-review']);
});
