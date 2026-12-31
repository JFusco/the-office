import { CommandFailure } from '../../../../../server/workers/process';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { majorCandidate } from '../../../../../server/delivery/readiness/major-upgrades/candidate';
import { selectionReturn } from '../../../../../server/delivery/readiness/major-upgrades/selection-return';
import { reviewCorrection } from '../../../../../server/delivery/readiness/major-upgrades/review-correction';
import { baselineReturn } from '../../../../../server/delivery/readiness/major-upgrades/correction-baseline';
import { supplementalTask } from '../../../../../server/delivery/readiness/major-upgrades/supplemental-assignment';
import { supplementalFixture } from './fixture';

afterEach(cleanupFakes);

test.each(['pass', 'twice', 'off', 'changed', 'receipt', 'review', 'after', 'bad proposal'])(
    'only a proven failed review baseline grants one test repair (%s)', async mode => {
        const f = await supplementalFixture(), { job, store, live, delivery } = f;
        const execute = delivery.execute;
        const fail = () => {
            let n = 0;
            delivery.execute = async (p, args, opts) => {
                if (args.includes('--test') && ++n === (mode === 'after' ? 2 : 1))
                    throw Object.assign(new CommandFailure('failed', 'uncertain-effect', true), { nativeExitCode: 1 });
                return execute(p, args, opts);
            };
        };
        if (mode === 'pass') { fail(); await f.step(); delivery.execute = execute; }
        await f.step();
        live.refuse = true;
        live.verdict.findings = [{ id: 'regression-coverage', status: 'open', expected: 'Exercise the consumer' }] as never;
        await f.step();
        const card = () => {
            job.updatedAt = store.clock.now().toISOString();
            job.stoppedCard = { phase: 'released', id: 'stopped', reason: job.detail, stop: stoppedAt(job),
                stage: job.stage, repository: store.project.repository };
        };
        card();
        const input = await majorCandidate(delivery, job, f.pr);
        const review: (typeof job.steps)[number] = reviewCorrection(store, job, input, selectionReturn(store, job)!);
        job.steps.push(review);
        job.stage = 'validate';
        job.status = 'queued';
        live.refuse = false;
        live.verdict.findings = [];
        if (mode === 'bad proposal') live.proposalText = '';
        fail();
        await f.step();
        card();
        expect(job.status).toBe('blocked');
        if (mode === 'off') vi.stubEnv('OFFICE_MAJOR_SUPPLEMENTAL_QA', 'false');
        if (mode === 'changed') job.head = 'f'.repeat(40);
        if (mode === 'receipt') writeFileSync(resolve(review.supplementalQA!.root!, 'diagnostics/before-test.json'), '{}');
        if (mode === 'review') review.result.findings[0].expected = 'changed';
        const next = baselineReturn(store, job);
        if (!['pass', 'twice'].includes(mode)) return expect(next).toBeUndefined();
        expect(next?.input, job.detail).toEqual(input);
        expect(supplementalTask(next!.step.supplementalQA, next!.step.result)).toContain('final repair');
        job.steps.push(next!.step);
        job.status = 'queued';
        if (mode === 'twice') fail();
        else delivery.execute = execute;
        await expect(f.gate(true)).rejects.toThrow(/stale/);
        await f.step();
        if (mode === 'twice') {
            card();
            expect(job.status).toBe('blocked');
            return expect(baselineReturn(store, job)).toBeUndefined();
        }
        expect(live.tasks.at(-1)).toContain('Exercise the consumer');
        expect(job.stage).toBe('lead-pr');
        await f.step();
        expect(await f.gate(true)).toBe(false);
        writeFileSync(resolve(review.supplementalQA!.root!, 'diagnostics/before-test.json'), '{}');
        await expect(f.gate(true)).rejects.toThrow();
    });
