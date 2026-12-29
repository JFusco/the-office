import { afterEach, expect, test } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { majorNext } from '../../../../../server/delivery/readiness/major-upgrades/evidence';
import { continuationWorkerProof } from '../../../../../server/delivery/recovery/implementation/continuation-evidence';
import { artifact, digest, sha } from '../../../../../server/store/readback-evidence';
import { cleanupFakes } from '../../support/fake-github';
import { majorFixture, writeNativeReport } from './fixture';
afterEach(cleanupFakes);

test.each([false, true])('a historical seal still needs independent review (extra supplemental evidence: %s)', async extra => {
    const f = majorFixture();
    await f.gate(); await f.step();
    const step = f.job.steps[0], major = step.major!, { root, candidate } = major;
    const input = { candidate, base: f.live.base, after: f.pr.merge_commit_sha, head: f.job.head };
    const worker = f.store.state.workLog!.find(w => w.id === step.workerId)!;
    if (extra) {
        const session = resolve(f.store.dataRoot, 'sessions', worker.id);
        const resultPath = resolve(session, 'result.json');
        const completionPath = resolve(session, 'execution-completion.json');
        const native = JSON.parse(readFileSync(resultPath, 'utf8'));
        const completion = JSON.parse(readFileSync(completionPath, 'utf8'));
        const item = { ...step.result.evidence[0], id: 'supplemental', summary: 'Ordinary historical evidence' };
        step.result.evidence.push(item);
        native.result.evidence.push(item);
        const saved = JSON.stringify(native);
        writeFileSync(resultPath, saved);
        writeFileSync(completionPath, JSON.stringify({ ...completion, resultSha256: sha(saved) }));
    }
    const proof = continuationWorkerProof(f.store, f.job, worker, true, root);
    const files = ['before', 'after'].map(side => {
        const path = resolve(root, side + '.json');
        const { sha, cases, exit, output } = JSON.parse(readFileSync(path, 'utf8'));
        writeFileSync(path, JSON.stringify({ sha, cases, command: ['--test', '--test-reporter=tap', 'usage.test.ts'], exit, output }));
        return artifact(f.store, path);
    });
    // Recreate the old format independently. The new reader must neither reseal it nor grant it a review.
    const oldSeal = digest([input, worker.id, worker.claimId, proof.files, files, undefined]);
    major.seal = oldSeal;
    expect(majorNext(f.store, f.job, input)).toBe('lead-pr');
    await expect(f.gate(true)).rejects.toThrow('stale');
    await f.step();
    expect(await f.gate(true)).toBe(false);
    expect(major.seal).toBe(oldSeal);
});

test.each(['candidate', 'runner', 'side', 'case', 'hash', 'mixed', 'version', 'command', 'transcript'])('altering the %s stops a reviewed candidate at preflight', async field => {
    const f = majorFixture();
    await f.gate(); await f.step(); await f.step();
    const file = resolve(f.job.steps[0].major!.root, 'after.json');
    const data = JSON.parse(readFileSync(file, 'utf8'));
    expect(data).toMatchObject({ version: 2, candidate: f.job.steps[0].major!.candidate, runner: 'node', head: f.job.head,
        inputs: [{ file: 'usage.test.ts', sha256: sha('test code') }], side: 'after', sha: f.pr.merge_commit_sha,
        observed: [{ title: 'supports usage', line: 1 }, { title: 'rejects invalid', line: 2 }] });
    if (field === 'candidate') data.candidate = 'changed';
    if (field === 'runner') data.runner = 'vitest';
    if (field === 'side') data.side = 'before';
    if (field === 'case') data.observed[0].file = 'wrong.test.ts';
    if (field === 'hash') data.inputs[0].sha256 = sha('changed');
    if (field === 'mixed') delete data.version;
    if (field === 'version') data.version = 999;
    if (field === 'command') data.command.push('--only');
    if (field === 'transcript') data.output += 'changed';
    writeFileSync(file, JSON.stringify(data));
    await expect(f.gate(true)).rejects.toThrow();
});

test.each([
    ['node', 'line'], ['node', 'column'], ['node', 'nesting'],
    ['vitest', 'ancestorTitles'], ['vitest-node', 'ancestorTitles'],
] as const)('%s refuses a change in %s before recording the QA step', async (runner, field) => {
    const f = majorFixture(), execute = f.delivery.execute;
    f.live.runner = runner;
    f.delivery.execute = async (program, args, options) => {
        if (program !== '/usr/bin/sandbox-exec') return execute(program, args, options);
        const cwd = options!.cwd!, after = cwd.endsWith('/after');
        if (field !== 'ancestorTitles' && after && args.includes('--test')) {
            const output = await execute(program, args, { ...options, onOutput: () => {} });
            const records = JSON.parse(readFileSync(resolve(cwd, '.test-home/paired-results.json'), 'utf8'));
            records[1].data[field]++;
            writeNativeReport(options!, JSON.stringify(records));
            return output;
        }
        if (field === 'ancestorTitles' && args.includes('--reporter=tap')) {
            const assertionResults = ['supports usage', 'rejects invalid'].map((title, index) => ({
                title, ancestorTitles: [after && index === 1 ? 'other suite' : 'suite'], status: 'passed', duration: 0,
            }));
            writeNativeReport(options!, JSON.stringify({
                success: true, numFailedTestSuites: 0, numFailedTests: 0, numTotalTests: 2, numPassedTests: 2,
                testResults: [{ name: resolve(cwd, 'usage.test.ts'), status: 'passed', assertionResults }],
            }));
            return 'ok 1 - supports usage\nok 2 - rejects invalid';
        }
        return execute(program, args, options);
    };
    await f.gate();
    await expect(f.step()).rejects.toThrow('Paired regression case metadata changed between revisions');
    expect(f.job.steps).toHaveLength(0);
});

test.each(['source', 'install', 'test'])('changed test bytes at %s cannot supply a receipt', async timing => {
    const f = majorFixture(), execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        const output = await execute(program, args, options);
        if (timing === 'source' && program === '/usr/bin/tar' && args.at(-1) === 'after')
            writeFileSync(resolve(options!.cwd!, 'after/usage.test.ts'), 'changed');
        if (program === '/usr/bin/sandbox-exec' && args.includes(timing === 'install' ? 'install' : '--test'))
            writeFileSync(resolve(options!.cwd!, 'usage.test.ts'), 'changed');
        return output;
    };
    await f.gate();
    await expect(f.step()).rejects.toThrow('Regression inputs changed');
    expect(f.job.steps).toHaveLength(0);
});

test('printing invented passing TAP and JSON without a native report supplies no evidence', async () => {
    const f = majorFixture(), execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => args.includes('--test') ?
        'ok 1 - supports usage\nok 2 - rejects invalid\n{"success":true}' : execute(program, args, options);
    await f.gate();
    await expect(f.step()).rejects.toMatchObject({ evidence: { step: 'test', outcome: 'incomplete' } });
    expect(f.job.steps).toHaveLength(0);
});
