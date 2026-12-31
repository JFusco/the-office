import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { majorCandidate } from '../../../../../server/delivery/readiness/major-upgrades/candidate';
import * as reader from '../../../../../server/delivery/readiness/major-upgrades/literal-proposal';
import { literalReservation, literalReturn } from '../../../../../server/delivery/readiness/major-upgrades/literal-return';
import { supplementalFixture } from './fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['pass', 'manual', 'off', 'changed', 'receipt', 'repeat', 'candidate', 'invalid path', 'metadata', 'worker'])(
    'recover the original unused literal response once (%s)', async mode => {
        const f = await supplementalFixture(true, undefined, body => {
            const file = body.files[0];
            const name = mode === 'invalid path' ? '../probe.test.cjs' : file.name;
            const header = JSON.stringify({ ...body, ...(mode === 'metadata' ? { run: 'bad' } : {}), files: [{ name, text: '' }] });
            return header.slice(0, -4) + file.text + '"}]}';
        });
        const { store, job, live, delivery } = f;
        live.proposalText = '';
        await f.step();
        live.proposalText = 'const a = "literal";\nconsole.log(a);';
        const old = vi.spyOn(reader, 'proposalBody').mockImplementation(raw => JSON.parse(raw));
        await f.step();
        old.mockRestore();
        expect(job.status, job.detail).toBe('blocked');
        job.updatedAt = store.clock.now().toISOString();
        job.stoppedCard = { phase: 'released', id: 'stopped', reason: job.detail, stop: stoppedAt(job),
            stage: job.stage, repository: store.project.repository };
        const input = await majorCandidate(delivery, job, f.pr);
        const prior = job.steps.at(-2)!.supplementalQA!;
        if (mode === 'off') vi.stubEnv('OFFICE_MAJOR_SUPPLEMENTAL_QA', 'false');
        if (mode === 'manual') job.detail = 'Operator review required';
        if (mode === 'changed') job.steps.at(-1)!.result.summary += ' changed';
        if (mode === 'receipt') writeFileSync(resolve(prior.root!, 'supplemental.json'), '{}');
        if (mode === 'worker') prior.worker = 'missing';
        if (mode === 'repeat') job.steps.unshift(literalReturn(store, job)!);
        const step = literalReturn(store, job);
        if (!['pass', 'candidate'].includes(mode)) return expect(step).toBeUndefined();
        expect(step?.stage, job.detail).toBe('major-literal-return');
        if (mode === 'candidate')
            return expect(() => literalReservation(store, job, { ...input, candidate: 'changed' })).toThrow();
        const attempt = literalReservation(store, job, input), original = attempt.worker;
        const count = live.tasks.length;
        attempt.state = 'running';
        job.steps.push(step!);
        job.status = 'queued';
        await f.step();
        expect(live.tasks).toHaveLength(count);
        expect(job.stage, job.detail).toBe('lead-pr');
        expect(attempt).toMatchObject({ state: 'passed', worker: original, number: 2 });
        await f.step();
        expect(await f.gate(true)).toBe(false);
        writeFileSync(resolve(attempt.root!, 'supplemental.json'), '{}');
        await expect(f.gate(true)).rejects.toThrow();
    });
