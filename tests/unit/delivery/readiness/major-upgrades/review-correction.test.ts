import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { stoppedAt } from '../../../../../server/delivery/stopped-card/eligible';
import { majorCandidate } from '../../../../../server/delivery/readiness/major-upgrades/candidate';
import { selectionReturn } from '../../../../../server/delivery/readiness/major-upgrades/selection-return';
import { reviewCorrection } from '../../../../../server/delivery/readiness/major-upgrades/review-correction';
import { artifact, digest, rootArtifact } from '../../../../../server/store/readback-evidence';
import { continuationArtifacts, continuationWorkerProof } from '../../../../../server/delivery/recovery/implementation/continuation-evidence';
import { pairedStage } from '../../../../../server/delivery/readiness/major-upgrades/qa-process';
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

// Rebuild the stored digests independently of the verifier, before inserting the correction.
function historicalCorrection({ store, job, input, entry }: Awaited<ReturnType<typeof rejected>>) {
    const qa = job.steps.at(-1)!, { root, seal } = qa.major!;
    const log = store.state.workLog!;
    const worker = log.find(w => w.id === qa.workerId)!;
    const proof = continuationWorkerProof(store, job, worker, true, root);
    const files = [artifact(store, resolve(root, 'before.json')), artifact(store, resolve(root, 'after.json')),
        rootArtifact(root, resolve(root, 'supplemental.json'))];
    const rows = job.steps.flatMap(s => s.supplementalQA?.candidate === input.candidate ? [s.supplementalQA] : []);
    expect(rows.map(row => row.state)).toEqual(['failed', 'passed']);
    const runs = log.filter(w => w.claimId === rows[1].execution && w.stage.startsWith(pairedStage + '-'));
    expect(runs).toHaveLength(4);
    const history = digest([rows, runs.map(w => w.id)]);
    const expected = digest([input, worker.id, worker.claimId, proof.files, files, undefined, history]);
    expect(seal).toBe(expected);

    const reviewer = log.find(w => w.id === entry.workerId)!;
    const assignment = continuationArtifacts(store, reviewer.id, ['assignment.json'])[0].value;
    const review = continuationWorkerProof(store, job, reviewer, true, assignment.scope.worktree);
    return digest([expected, reviewer.id, reviewer.claimId, review.files]);
}

test.each(['pass', 'off', 'prior receipt', 'review', 'worker', 'another objection', 'failed correction'])(
    'only one supplemental correction backed by review and the original pair (%s)', async mode => {
        const f = await rejected(mode !== 'another objection'), { store, job, entry, input, live } = f;
        if (mode === 'off') {
            vi.stubEnv('OFFICE_MAJOR_SUPPLEMENTAL_QA', 'false');
            return expect(selectionReturn(store, job)).toBeUndefined();
        }
        const original = job.steps.at(-1)!.major!;
        const expectedSource = mode === 'pass' ? historicalCorrection(f) : undefined;
        const step = reviewCorrection(store, job, input, entry);
        if (mode === 'pass') expect(step.supplementalQA?.source).toBe(expectedSource);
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
