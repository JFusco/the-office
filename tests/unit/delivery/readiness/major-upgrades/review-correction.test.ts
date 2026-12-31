import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { majorCandidate } from '../../../../../server/delivery/readiness/major-upgrades/candidate';
import { selectionReturn } from '../../../../../server/delivery/readiness/major-upgrades/selection-return';
import { reviewCorrection } from '../../../../../server/delivery/readiness/major-upgrades/review-correction';
import { supplementalFixture } from './fixture';

afterEach(cleanupFakes);

async function rejected(two: boolean) {
    const f = await supplementalFixture(), { job, store, live, delivery } = f;
    if (two) {
        const execute = delivery.execute;
        delivery.execute = async (p, args, options) =>
            args.includes('--test') ? 'not ok 1 - incorrect expectations' : execute(p, args, options);
        await f.step();
        delivery.execute = execute;
    }
    await f.step();
    expect(job.stage).toBe('lead-pr');
    live.refuse = true;
    live.verdict.findings = [{ id: 'regression-coverage', status: 'open', expected: 'Test actual consumer behavior' }] as never;
    await f.step();
    job.updatedAt = store.clock.now().toISOString();
    job.stoppedCard = { phase: 'released', id: 'gap', reason: job.detail, stop: stoppedAt(job), stage: job.stage, repository: store.project.repository };
    const input = await majorCandidate(delivery, job, f.pr);
    const entry = selectionReturn(store, job)!;
    expect(entry.stage).toBe('major-review-gap');
    return { ...f, entry, input };
}

test.each(['pass', 'off', 'prior receipt', 'review', 'worker', 'another objection', 'failed correction'])(
    'only one supplemental correction backed by review and the original pair (%s)', async mode => {
        const f = await rejected(mode !== 'another objection'), { store, job, entry, input, live } = f;
        if (mode === 'off') {
            vi.stubEnv('OFFICE_MAJOR_SUPPLEMENTAL_QA', 'false');
            return expect(selectionReturn(store, job)).toBeUndefined();
        }
        const original = job.steps.at(-1)!.major!;
        const step = reviewCorrection(store, job, input, entry);
        job.steps.push(step);
        job.stage = 'validate';
        job.status = 'queued';
        if (mode === 'prior receipt') writeFileSync(resolve(original.root, 'after.json'), '{}');
        if (mode === 'review') step.result.findings[0].expected = 'different scope';
        if (mode === 'worker') step.workerId = 'substituted';
        live.refuse = false;
        live.verdict.findings = [];
        if (['review', 'prior receipt', 'worker'].includes(mode)) {
            await expect(f.step()).rejects.toThrow();
            return;
        }
        if (mode === 'failed correction') live.proposalText = '';
        await expect(f.gate(true)).rejects.toThrow(/stale/);
        await f.step();
        expect(live.tasks.at(-1)).toContain('Test actual consumer behavior');
        if (mode === 'failed correction') return expect(job.status).toBe('blocked');
        expect(job.stage).toBe('lead-pr');
        await expect(f.gate(true)).rejects.toThrow(/stale/);
        if (mode === 'another objection') {
            live.refuse = true;
            live.verdict.findings = entry.result.findings;
            await f.step();
            job.updatedAt = store.clock.now().toISOString();
            job.stoppedCard!.stop = stoppedAt(job);
            expect(job.status).toBe('blocked');
            return expect(selectionReturn(store, job)).toBeUndefined();
        }
        await f.step();
        expect(await f.gate(true)).toBe(false);
        expect(job.steps.filter(s => s.supplementalQA).map(s => s.supplementalQA!.state)).toEqual(['failed', 'passed', 'passed']);
        writeFileSync(resolve(original.root, 'before.json'), '{}');
        await expect(f.gate(true)).rejects.toThrow();
    });
