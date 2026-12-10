import { afterEach, expect, test, vi } from 'vitest';
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
import { boundCheckFiles } from '../../../../server/workers/bound-checks';
import { ResultSchema } from '../../../../server/workers/stage-result-schema';
import { artifact } from '../../../../server/store/readback-evidence';
import { QuotaWriterProof } from '../../../../server/workers/quota/writer-proof';
import { proveBoundWriter } from '../../../../server/workers/bound-writer-proof';
import { currentBoundWorker } from '../../../../server/delivery/attempts/bound-result';
import { quotaWriterFixture } from './writer-evidence-fixture';
import { cleanupFakes } from '../../delivery/support/fake-github';

afterEach(() => { cleanupFakes(); vi.unstubAllEnvs(); });
test('an ordinary project can prove its original quota writer after the hold expires',async() => {
    const f=await quotaWriterFixture(), {store,worker,job,binding,result}=f;
    expect(f.observations.active('kind' in binding.route ? binding.route.observation.account : '',new Date(worker.endedAt))).toBeUndefined();
    const proof=await QuotaWriterProof.read(worker,f.observations);
    const provider={model:worker.requestedModel!,effort:worker.requestedEffort!,writerRouteSha256:worker.writerRouteSha256};
    const saved={result,checks:f.checks,provider:'codex',writerRouteSha256:worker.writerRouteSha256};
    expect(currentBoundWorker(f.delivery,job,new Set())).toBe(worker);
    expect(proveBoundWriter(store,job,worker,binding,provider,saved,proof)).toBe(binding);
    expect(() => proveBoundWriter(store,job,worker,binding,provider,saved,'accessibility')).toThrow();
    expect(proof.matches(store,job,worker,binding,{...result,summary:'different response'})).toBe(false);
    expect(() => proveBoundWriter(store,job,worker,{...binding,claim:'unrelated'},provider,saved,proof)).toThrow();
    store.db.prepare('DELETE FROM claude_quota_observations').run();
    expect(proof.matches(store,job,worker,binding,result)).toBe(false);
});

test.each(['blocked-pr-read', 'passed-pr-read'] as const)('quota writer proof with %s as its only PR evidence', async scenario => {
    const f = await quotaWriterFixture(scenario);
    const proof = await QuotaWriterProof.read(f.worker, f.observations);
    const provider = {model: f.worker.requestedModel!, effort: f.worker.requestedEffort!, writerRouteSha256: f.worker.writerRouteSha256};
    const saved = {result: f.result, checks: f.checks, provider: 'codex', writerRouteSha256: f.worker.writerRouteSha256};
    const verify = () => proveBoundWriter(f.store, f.job, f.worker, f.binding, provider, saved, proof);
    if (scenario === 'blocked-pr-read') {
        expect(f.job.head).toBe('');
        expect(f.result.prId).toBe(0);
        expect(f.binding.head).toBe(f.job.candidateBase);
        expect(f.result.commit).toBe(f.job.candidateBase);
        expect(f.result.evidence[0].commit).toBe(f.job.candidateBase);
        expect(f.checks.map(entry => entry.kind)).toEqual(['pr-read']);
        expect(verify()).toBe(f.binding);
    } else {
        expect(f.checks.map(entry => entry.kind)).toEqual(['checks', 'pr-read']);
        expect(verify).toThrow('no verified original writer binding');
    }
});

test('reads the original ordered check and proposal seals from an older native result', async () => {
    const f = await quotaWriterFixture('historical');
    const head = f.result.commit;
    const saved = {provider: 'codex', writerRouteSha256: f.worker.writerRouteSha256, result: ResultSchema.parse(f.result),
        checks: [{kind: 'checks', head, file: artifact(f.store, resolve(f.binding.outputs, 'checks.txt'))},
            {kind: 'pr', head, file: artifact(f.store, f.proposal)}]};
    expect(saved.result).toStrictEqual(f.result);
    expect(saved.result).not.toHaveProperty('resolution');
    const provider = {model: f.worker.requestedModel!, effort: f.worker.requestedEffort!, writerRouteSha256: f.worker.writerRouteSha256};
    const proof = await QuotaWriterProof.read(f.worker, f.observations);
    expect(proveBoundWriter(f.store, f.job, f.worker, f.binding, provider, saved, proof)).toBe(f.binding);
});

test('blocked implementations retain the proposal filename guard and seal reads only under the owned path', async () => {
    const f = await quotaWriterFixture('blocked-pr-read');
    const observation = f.result.evidence[0];
    const wrongProposal = resolve(f.binding.outputs, 'fix-pr.json');
    writeFileSync(wrongProposal, JSON.stringify({title: 'fix: candidate', body: 'Closes #11'}));
    const seal = (changes: Partial<typeof observation>) => boundCheckFiles(f.store, f.binding,
        {...f.result, evidence: [{...observation, ...changes}]});
    expect(() => seal({kind: 'pr', path: wrongProposal})).toThrow('The original worker PR proposal filename is required');
    for (const name of ['pr.json', 'PR.JSON']) {
        const path = resolve(f.binding.outputs, name);
        writeFileSync(path, '{"state":"MERGED","number":110}');
        expect(() => seal({path})).toThrow('Save the existing PR read separately');
    }
    const outside = resolve(f.root, 'other-worker.log');
    writeFileSync(outside, 'PR 110 MERGED');
    expect(() => seal({path: outside})).toThrow('owned file');
    expect(() => seal({kind: 'pr', path: resolve(f.binding.outputs, 'pr.json'), commit: '0'.repeat(40)})).toThrow('returned head');
    // A PR read keeps the head of the pull request it read.
    expect(seal({commit: '0'.repeat(40)}).map(entry => entry.head)).toEqual(['0'.repeat(40)]);
});
