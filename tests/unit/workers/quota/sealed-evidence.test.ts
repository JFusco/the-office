import { afterEach, expect, test, vi } from 'vitest';
import { linkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { artifact, digest } from '../../../../server/store/readback-evidence';
import { boundCheckFiles } from '../../../../server/workers/bound-checks';
import { proveBoundWriter } from '../../../../server/workers/bound-writer-proof';
import { QuotaWriterProof } from '../../../../server/workers/quota/writer-proof';
import { quotaProposal } from '../../../../server/delivery/publication/quota-proposal';
import { cleanupFakes } from '../../delivery/support/fake-github';
import { quotaWriterFixture } from './writer-evidence-fixture';

afterEach(() => { cleanupFakes(); vi.unstubAllEnvs(); });

const earlier = 'a'.repeat(40);

test('a PR read is sealed at its own head and an earlier check is left out', async () => {
    const f = await quotaWriterFixture('earlier-reads');
    const head = f.result.commit, read = resolve(f.binding.outputs, 'existing-pr.json');
    expect(f.result.evidence.map(e => [e.kind, e.commit === head])).toEqual([['checks', true], ['pr', true], ['pr-read', false], ['checks', false]]);
    expect(f.checks).toEqual([
        {kind: 'checks', head, file: artifact(f.store, resolve(f.binding.outputs, 'checks.txt'))},
        {kind: 'pr', head, file: artifact(f.store, f.proposal)},
        {kind: 'pr-read', head: earlier, file: artifact(f.store, read)},
    ]);
});

test('the writer proof and the publication proposal re-derive the same seal', async () => {
    const f = await quotaWriterFixture('earlier-reads');
    const proof = await QuotaWriterProof.read(f.worker, f.observations);
    const provider = {model: f.worker.requestedModel!, effort: f.worker.requestedEffort!, writerRouteSha256: f.worker.writerRouteSha256};
    const saved = {result: f.result, checks: f.checks, provider: 'codex', writerRouteSha256: f.worker.writerRouteSha256};
    expect(proveBoundWriter(f.store, f.job, f.worker, f.binding, provider, saved, proof)).toBe(f.binding);
    // A seal that still carried the earlier check no longer matches.
    const stale = [...f.checks, {kind: 'checks', head: earlier, file: artifact(f.store, resolve(f.binding.outputs, 'earlier-checks.txt'))}];
    expect(() => proveBoundWriter(f.store, f.job, f.worker, f.binding, provider, {...saved, checks: stale}, proof)).toThrow('exact-head check output changed');
    f.job.head = f.result.commit;
    f.job.steps.push({stage: 'implement', result: f.result, workerId: f.worker.id, quotaWriter: true, boundWriterSha256: f.worker.writerRouteSha256,
        nativeResultSha256: digest(f.result), writerProposalSha256: artifact(f.store, f.proposal).sha256});
    expect(JSON.parse(quotaProposal(f.store, f.job, f.root)!)).toEqual({title: 'fix: quota fixture', body: 'Closes #11'});
    // Publication compares the whole seal, so a changed PR read refuses the proposal too.
    writeFileSync(resolve(f.binding.outputs, 'existing-pr.json'), '{}');
    expect(() => quotaProposal(f.store, f.job, f.root)).toThrow('check outputs changed');
});

test('a sealed PR read still needs a full returned head', async () => {
    const f = await quotaWriterFixture('blocked-pr-read');
    const read = {...f.result.evidence[0], commit: earlier};
    for (const commit of ['', 'a'.repeat(39), 'A'.repeat(40)])
        expect(() => boundCheckFiles(f.store, f.binding, {...f.result, commit, evidence: [read]})).toThrow('owned file');
    expect(boundCheckFiles(f.store, f.binding, {...f.result, evidence: [read]}).map(e => e.head)).toEqual([earlier]);
});

test('a passed result whose checks are all at earlier commits is still refused', async () => {
    const f = await quotaWriterFixture('earlier-reads');
    const evidence = f.result.evidence.map(e => e.kind === 'checks' ? {...e, commit: earlier} : e);
    expect(() => boundCheckFiles(f.store, f.binding, {...f.result, evidence})).toThrow('exact-head check output');
    expect(boundCheckFiles(f.store, f.binding, {...f.result, outcome: 'blocked', evidence}).map(e => e.kind)).toEqual(['pr', 'pr-read']);
});

test('a PR read at another head keeps every ownership refusal', async () => {
    const f = await quotaWriterFixture('earlier-reads');
    const read = f.result.evidence.find(e => e.kind === 'pr-read')!;
    const seal = (changes: Partial<typeof read>) => boundCheckFiles(f.store, f.binding,
        {...f.result, evidence: f.result.evidence.map(e => e === read ? {...read, ...changes} : e)});
    const outside = resolve(f.root, 'other-worker.json');
    writeFileSync(outside, '{}');
    expect(() => seal({path: outside})).toThrow('owned file');
    expect(() => seal({path: f.binding.outputs})).toThrow('owned file');
    expect(() => seal({commit: 'a'.repeat(39)})).toThrow('owned file');
    expect(() => seal({commit: 'A'.repeat(40)})).toThrow('owned file');
    expect(() => seal({commit: ''})).toThrow('owned file');
    expect(() => seal({path: f.proposal})).toThrow('Save the existing PR read separately');
    linkSync(read.path, resolve(f.binding.outputs, 'linked-pr.json'));
    expect(() => seal({})).toThrow('owned file');
});

test('a PR proposal stays tied to the returned head', async () => {
    const f = await quotaWriterFixture('earlier-reads');
    const evidence = f.result.evidence.map(e => e.kind === 'pr' ? {...e, commit: earlier} : e);
    expect(() => boundCheckFiles(f.store, f.binding, {...f.result, evidence})).toThrow('returned head');
});
