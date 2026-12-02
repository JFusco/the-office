import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { auditFixture, empty, later, link, merge, providerRun, refreshJob, repo, runId, zipWithName } from './fixture';
import type { EffectIntent } from '../../../../../src/shared';

const runPath = 'actions/runs/' + runId;
const archivePath = runPath + '/attempts/1/logs';
const attempt = (number: number) => runPath + '/attempts/' + number;
const jobs = (number: number, page = 1) => attempt(number) + '/jobs?per_page=100&page=' + page;

test('the exact stopped job retains cancellation and uncertainty while a rerun inspects a different checkout', async () => {
    const f = auditFixture();
    f.reopen();
    const before = structuredClone(f.job), workers = structuredClone(f.store.state.workLog), board = structuredClone(f.store.state.github?.board);
    const archived = await f.audit();
    expect(archived).toMatchObject({ historicalPr: { value: { kind: 'linked-pr' } }, mergedPr: { value: { number: 37, merge } },
        subject: { job: f.request.job, key: 'GH-39', stopAt: f.request.stopAt }, originalEffect: 'uncertain',
        original: { value: { number: 1, conclusion: 'cancelled', eventSha: merge, checkout: { reason: 'graphify-job-unavailable' },
            witnesses: [{ callId: 'call_28ce2f40d013455cbde704dfa3469f89' }] } },
        comparison: { value: { number: 2, conclusion: 'success', eventSha: merge, checkout: { value: { commit: later } } } },
        providerArchive: { value: { count: 0 } }, cache: { disposition: 'historical-cli-or-cache-root-unconfirmed' } });
    expect(f.job).toEqual({ ...before, workflowRecoveryAudits: [archived] });
    expect(f.store.state.workLog).toEqual(workers);
    expect(f.store.state.github?.board).toEqual(board);
    expect(board?.items[0].status).toBe('Done');
    expect(f.store.activeClaims()).toEqual([]);
    expect(f.calls.map(call => call.args[5]?.slice(('repos/' + repo + '/').length) || '--version')).toEqual([
        '--version', 'pulls/37', runPath, attempt(1), attempt(2),
        'contents/.github/workflows/graphify-refresh.yml?ref=' + merge, jobs(2), 'actions/jobs/' + refreshJob.id + '/logs', jobs(1), archivePath,
    ]);
});

test('unchanged repeated and concurrent audits return the same receipt after restart; new evidence appends', async () => {
    const f = auditFixture();
    const [first, duplicate] = await Promise.all([f.audit(), f.audit()]);
    expect(duplicate).toEqual(first);
    f.reopen();
    expect(await f.audit()).toEqual(first);
    delete f.provider[archivePath];
    const changed = await f.audit();
    expect(changed.id).not.toBe(first.id);
    expect(changed.providerArchive).toEqual({ reason: 'provider-read-unavailable' });
    expect(f.job.workflowRecoveryAudits).toEqual([first, changed]);
});

test.each([{ error: true }, { noOutput: true }, { returnedAttempt: 2 }])('an unproven original pair cannot borrow comparison attempt evidence: %j', async options => {
    const f = auditFixture();
    f.writeNative(options);
    const audit = await f.audit();
    expect(audit.original).toEqual({ reason: options.returnedAttempt ? 'attempt-linkage-mismatch' : 'attempt-linkage-unavailable' });
    expect(audit.comparison).toMatchObject({ value: { number: 2, checkout: { value: { commit: later } } } });
    expect(f.calls.some(call => call.args[5]?.endsWith('/attempts/1/logs'))).toBe(false);
});

test('wrong requested identity is rejected or recorded as unavailable without attributing the provider run', async () => {
    const f = auditFixture();
    await expect(f.audit({ job: '774ab09c-2c86-4a6e-a719-4f0e2680d8be' })).rejects.toThrow('Exact original');
    await expect(f.audit({ stopAt: '2026-11-30T04:08:52.370Z' })).rejects.toThrow('Exact original');
    expect(f.calls).toHaveLength(0);
    f.provider[runPath] = { ...providerRun(2), repository: { full_name: 'Other/elsewhere' } };
    const wrong = await f.audit();
    expect(wrong.run).toEqual({ reason: 'run-identity-mismatch' });
    expect(wrong.original).toEqual({ reason: 'run-identity-mismatch' });
});

test.each(['reference', 'key', 'projectId', 'jobId', 'kind'] as const)('a wrong restored %s does not establish the original issue-to-PR link', async field => {
    const f = auditFixture();
    Object.assign(f.job.admission!, { [field]: field === 'reference' ? link.replace(/37$/, '38') : 'wrong' });
    f.reopen();
    const audit = await f.audit();
    expect(audit.historicalPr).toEqual({ reason: 'pr-link-unavailable' });
    expect(audit.mergedPr).toMatchObject({ value: { number: 37, merge } });
    expect(audit.original).toEqual({ reason: 'pr-link-unavailable' });
});

function draftEffect(f: ReturnType<typeof auditFixture>) {
    const url = 'https://github.com/' + repo + '/issues/39', marker = 'Office delivery ' + f.job.id, key = 'draft-link-comment:37';
    const effect: EffectIntent = {
        id: 'harness:' + f.job.id + ':' + key, work: { projectId: f.store.project.id, id: f.job.id, kind: 'delivery' },
        attemptId: f.job.id, operation: 'github-issue-comment', authorization: 'office-harness', target: url,
        payload: { issue: 39, pr: 37, marker, body: marker + ': Draft PR ' + link + ' is linked to this issue. Sam will check PR readiness; maintainer merge and release gates still apply.', author: 'fixture-user' },
        expectedState: { key }, status: 'verified', createdAt: f.job.requestedAt, dispatchedAt: f.job.requestedAt,
        verifiedAt: f.job.requestedAt, receipt: { id: 77, url: url + '#issuecomment-77' }, error: '', elapsedMs: 0,
    };
    f.job.existingPR = false;
    return effect;
}
test('a draft-link Effect uses the saved payload PR and ordinary verified comment receipt', async () => {
    const f = auditFixture();
    const effect = draftEffect(f);
    f.store.putEffect(effect);
    const proof = await f.audit();
    expect(proof.historicalPr).toMatchObject({ value: { kind: 'draft-link-effect', id: effect.id } });
    expect(proof.original).toMatchObject({ value: { number: 1 } });
    expect(f.store.getEffect(effect.id)).toEqual(effect);
});
test.each(['key', 'pr', 'comment', 'uncertain', 'provider'] as const)('invalid draft linkage or PR evidence stays unavailable (%s)', async mode => {
    const f = auditFixture(), effect = draftEffect(f);
    if (mode === 'key') effect.expectedState = { key: 'draft-link-comment:38' };
    if (mode === 'pr') Object.assign(effect.payload as object, { pr: 38 });
    if (mode === 'comment') effect.receipt = { id: 77, url: link + '#issuecomment-77' };
    if (mode === 'uncertain') effect.status = 'uncertain';
    if (mode === 'provider') Object.assign(f.provider['pulls/37'] as object, { merge_commit_sha: later });
    f.store.putEffect(effect);
    const proof = await f.audit();
    expect(proof.original).toEqual({ reason: mode === 'provider' ? 'pr-identity-mismatch' : 'pr-link-unavailable' });
    expect(f.store.getEffect(effect.id)).toEqual(effect);
});

test.each(['missing-local-cache', 'verified-empty', 'verified-nonempty', 'invalid-zip', 'cache-byte-mismatch',
    'historical-cli-or-cache-root-unconfirmed', 'cache-timing-mismatch', 'provider-archive-unavailable', 'ambiguous-attempt-cache-key',
    'attempt-inventory-unavailable'] as const)('preserves the original effect for %s', async expected => {
    const f = auditFixture();
    f.writeNative({ cache: true, ...(expected === 'historical-cli-or-cache-root-unconfirmed' ? { root: '/wrong-root' } : {}) });
    const local = expected === 'verified-nonempty' || expected === 'cache-byte-mismatch' ? zipWithName('refresh.txt') :
        expected === 'invalid-zip' ? Buffer.concat([Buffer.from('junk'), empty]) : empty;
    if (expected === 'verified-nonempty' || expected === 'invalid-zip') f.provider[archivePath] = local;
    if (expected === 'provider-archive-unavailable') delete f.provider[archivePath];
    if (expected === 'ambiguous-attempt-cache-key') {
        const latest = { ...providerRun(2), run_started_at: providerRun(1).run_started_at };
        f.provider[runPath] = latest;
        f.provider[attempt(2)] = latest;
    }
    if (expected === 'attempt-inventory-unavailable') delete f.provider[attempt(2)];
    if (expected === 'cache-timing-mismatch') {
        f.work.endedAt = new Date(Date.now() - 1000).toISOString();
    }
    if (expected !== 'missing-local-cache') writeFileSync(f.archivePath, local);
    const proof = await f.audit();
    expect(proof.cache.disposition).toBe(expected);
    expect(proof.originalEffect).toBe('uncertain');
    expect(f.job.ciRecoveryNoWriteProof).toBeUndefined();
    if (existsSync(f.archivePath)) expect(readFileSync(f.archivePath)).toEqual(local);
});

test('an incomplete or duplicate job inventory cannot provide checkout evidence', async () => {
    const f = auditFixture();
    f.provider[jobs(2)] = { total_count: 2, jobs: [refreshJob] };
    expect((await f.audit()).comparison).toMatchObject({ value: { checkout: { reason: 'job-inventory-incomplete' } } });
    f.provider[jobs(2)] = { total_count: 2, jobs: [refreshJob, refreshJob] };
    expect((await f.audit()).comparison).toMatchObject({ value: { checkout: { reason: 'job-identity-mismatch' } } });
    f.provider[jobs(2)] = { total_count: 1, jobs: [refreshJob] };
    delete f.provider['actions/jobs/' + refreshJob.id + '/logs'];
    expect((await f.audit()).comparison).toMatchObject({ value: { checkout: { reason: 'provider-read-unavailable' } } });
});

test.each(['stop', 'native', 'cache'] as const)('changed %s aborts the append', async mode => {
    const f = auditFixture();
    f.writeNative({ cache: true });
    writeFileSync(f.archivePath, empty);
    let baseReads = 0;
    f.intercept(path => {
        if (path !== runPath || ++baseReads !== 2) return;
        if (mode === 'stop') f.job.stop!.at = '2026-12-01T10:00:00Z';
        if (mode === 'native') writeFileSync(f.nativePath, readFileSync(f.nativePath, 'utf8') + '\n');
        if (mode === 'cache') writeFileSync(f.archivePath, zipWithName('later.txt'));
    });
    await expect(f.audit()).rejects.toThrow(/changed|Exact original stopped/);
    expect(f.job.workflowRecoveryAudits).toBeUndefined();
});

test('a retained job locator binds only the attempt with that exact job', async () => {
    const f = auditFixture(), id = 141614000009;
    f.retainTarget('https://github.com/' + repo + '/actions/runs/' + runId + '/job/' + id);
    f.provider[jobs(1)] = { total_count: 1, jobs: [{ ...refreshJob, id, name: 'cancelled before Graphify', run_attempt: 1, steps: [] }] };
    expect((await f.audit()).original).toMatchObject({ value: { number: 1, jobWitnesses: [{ job: id, attempt: 1 }] } });
    f.provider[jobs(1)] = { total_count: 0, jobs: [] };
    f.provider[jobs(2)] = { total_count: 1, jobs: [{ ...refreshJob, id }] };
    expect((await f.audit()).original).toEqual({ reason: 'attempt-linkage-mismatch' });
});
