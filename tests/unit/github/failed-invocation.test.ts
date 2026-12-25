import { afterEach, expect, test } from 'vitest';
import { captureDeliveryFailures, failedInvocation } from '../../../server/github/failed-invocation';
import { GitHubCalls } from '../../../server/github/github-calls';
import { noteDeliveryStop } from '../../../server/delivery/attempts/stop-evidence';
import { reconcileReadRetries } from '../../../server/scheduling/read-retries';
import { boardDraft, STOPPED, transientDraft } from '../delivery/attempts/retry-fixture';
import { cleanupFakes, fakeGitHub, HEAD } from '../delivery/support/fake-github';

afterEach(cleanupFakes);
const diagnostic = 'gh exited 1: gh: HTTP 499 private detail';

async function fail(error: Error, readOnly = true, spawn = true) {
    const calls = new GitHubCalls(async (_program, _args, options = {}) => {
        if (spawn) {
            options.onSpawn?.(7);
            options.onOutput?.('stdout', 'HTTP/2 499 Failed\r\n\r\nprivate body');
        }
        throw error;
    }, '', Date.now);
    await expect(calls.run('gh', ['api', '-i', '-H', 'private token', 'repos/private/project/' + (readOnly ? 'pulls/9' : 'issues/8/comments')],
        { readOnly })).rejects.toBe(error);
}

test('only the original failing invocation supplies redacted evidence, even for identical concurrent diagnostics', async () => {
    const { f, job } = transientDraft(fakeGitHub(5, { onDisk: true }), { pr: 9 });
    const read = new Error(diagnostic), write = new Error(diagnostic);
    await captureDeliveryFailures(job, async () => {
        await Promise.all([fail(read), fail(write, false)]);
        const other = failedInvocation(job, write);
        expect(other).toMatchObject({ declaredReadOnly: false, family: 'issue-comments', providerDispatch: 'unknown' });
        noteDeliveryStop(f.store, job, read, new Date(STOPPED));
        const evidence = job.stop?.githubFailure;
        expect(evidence).toEqual({ invocation: expect.any(String), failedAt: expect.any(String), job: job.id, head: HEAD, stage: 'draft', pr: 9,
            family: 'pull', process: 'spawned', declaredReadOnly: true, firstHeaderStatus: 499, providerDispatch: 'unknown' });
        expect(evidence?.invocation).not.toBe(other?.invocation);
        expect(JSON.stringify([evidence, other])).not.toContain('private');
    });
    expect(failedInvocation(job, read)).toBeUndefined();
    reconcileReadRetries(f.store, new Date(STOPPED));
    f.store.save();
    const saved = f.reopen().delivery.jobs.at(-1)!;
    expect(saved.stop?.githubFailure).toEqual(job.stop?.githubFailure);
    expect(saved.retry?.history[0].githubFailure).toEqual(job.stop?.githubFailure);
});

test('no binding from model text, another error, a stale candidate, a different capture or a reused error', async () => {
    const { job } = transientDraft(), error = new Error(diagnostic);
    await captureDeliveryFailures(job, async () => {
        await fail(error);
        expect(failedInvocation(job, diagnostic)).toBeUndefined();
        expect(failedInvocation(job, new Error(diagnostic, { cause: error }))).toBeUndefined();
        expect(failedInvocation({ ...job }, error)).toBeUndefined();
        await captureDeliveryFailures(job, async () => expect(failedInvocation(job, error)).toBeUndefined());
        job.head = 'b'.repeat(40);
        expect(failedInvocation(job, error)).toBeUndefined();
        job.head = HEAD;
        expect(failedInvocation(job, error)).toBeDefined();
        await fail(error, false);
        expect(failedInvocation(job, error)).toBeUndefined();
    });
});

test('no spawn evidence or header leaves dispatch unknown and an uncertain write held', async () => {
    const { job, f } = boardDraft(), error = new Error(diagnostic);
    await captureDeliveryFailures(job, async () => {
        await fail(error, false, false);
        noteDeliveryStop(f.store, job, error, new Date(STOPPED));
        expect(job.stop).toMatchObject({ kind: 'uncertain-effect', githubFailure: {
            declaredReadOnly: false, process: 'unobserved', providerDispatch: 'unknown',
        } });
        expect(job.stop?.githubFailure).not.toHaveProperty('firstHeaderStatus');
        expect(job.boardUpdates?.at(-1)?.status).toBe('uncertain');
        expect(job.retry).toBeUndefined();
    });
});
