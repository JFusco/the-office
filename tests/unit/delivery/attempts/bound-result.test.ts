import { afterEach, expect, test } from 'vitest';
import type { TicketJob, WorkTime } from '../../../../src/shared';
import { currentBoundWorker, readBoundRecovery } from '../../../../server/delivery/attempts/bound-result';
import { digest } from '../../../../server/store/readback-evidence';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { freshStageResult } from '../support/fresh-stage-result';

afterEach(cleanupFakes);

const SEALED = 'The original bound update step requires its sealed worker';

function fixture(project?: string) {
    const f = fakeGitHub(5), job = f.candidate({ stage: 'update-base', pr: 12, status: 'blocked' });
    if (project) Object.assign(f.store.project, { id: project });
    const result = freshStageResult(job, job.head, '', false);
    const worker = (provider: 'claude' | 'codex', extra: Partial<WorkTime> = {}) => {
        const work = { id: crypto.randomUUID(), requestId: job.id, ticket: job.key, role: 'developer', stage: 'github-update-base',
            provider, status: 'completed', ...extra } as WorkTime;
        (f.store.state.workLog ??= []).push(work);
        return work;
    };
    const step = (extra: Partial<TicketJob['steps'][number]> = {}): TicketJob['steps'][number] => ({ stage: 'update-base', result, ...extra });
    return { ...f, job, result, worker, step };
}

test('an unsealed base update whose latest writer is ordinary needs no bound read-back', async () => {
    const f = fixture();
    f.worker('codex'); f.worker('claude');
    await expect(readBoundRecovery(f.delivery, f.job, f.step())).resolves.toBeUndefined();
});

test('the accessibility project still refuses an unsealed base update that any Codex writer ran', async () => {
    const f = fixture('accessibility-standards');
    f.worker('codex'); f.worker('claude');
    await expect(readBoundRecovery(f.delivery, f.job, f.step())).rejects.toThrow(SEALED);
});

test('the accessibility project passes an unsealed base update that only ordinary writers ran', async () => {
    const f = fixture('accessibility-standards');
    f.worker('claude');
    await expect(readBoundRecovery(f.delivery, f.job, f.step())).resolves.toBeUndefined();
});

test.each([undefined, 'accessibility-standards'])('a base update a Codex or quota writer ran last requires its sealed worker (project %s)', async project => {
    for (const latest of [{ provider: 'codex' as const }, { provider: 'codex' as const, quotaWriter: true as const }]) {
        const f = fixture(project);
        f.worker('claude'); f.worker(latest.provider, latest);
        await expect(readBoundRecovery(f.delivery, f.job, f.step())).rejects.toThrow(SEALED);
    }
});

test('a step and its worker must carry the same seal, quota flag and result digest', async () => {
    const f = fixture(), seal = 'a'.repeat(64);
    const writer = f.worker('codex', { quotaWriter: true, writerRouteSha256: seal });
    const sealed = { workerId: writer.id, quotaWriter: true as const, boundWriterSha256: seal, nativeResultSha256: digest(f.result) };
    for (const changed of [{ boundWriterSha256: 'b'.repeat(64) }, { quotaWriter: undefined }, { nativeResultSha256: 'c'.repeat(64) }, { workerId: crypto.randomUUID() }])
        await expect(readBoundRecovery(f.delivery, f.job, f.step({ ...sealed, ...changed }))).rejects.toThrow(SEALED);
    // A matching seal passes this gate and reaches the quota proof, which this fixture gives no observation store.
    await expect(readBoundRecovery(f.delivery, f.job, f.step(sealed))).rejects.toThrow('Quota observation store unavailable for writer read-back');
});

test('a quota-marked step with no seal and no Codex writer left in the log stays an ordinary recovery', async () => {
    const f = fixture();
    f.worker('claude');
    await expect(readBoundRecovery(f.delivery, f.job, f.step({ quotaWriter: true }))).resolves.toBeUndefined();
});

test('only a new Codex or sealed worker on the job stage is read back as bound, and it must be the only new worker', () => {
    const f = fixture();
    const earlier = f.worker('codex');
    const previous = new Set([earlier.id]);
    expect(currentBoundWorker(f.delivery, f.job, previous)).toBeUndefined();
    f.worker('claude');
    expect(currentBoundWorker(f.delivery, f.job, previous)).toBeUndefined();
    f.worker('codex', { stage: 'github-implement' });
    expect(currentBoundWorker(f.delivery, f.job, previous)).toBeUndefined();
    const sealed = f.worker('claude', { writerRouteSha256: 'a'.repeat(64) });
    expect(() => currentBoundWorker(f.delivery, f.job, previous)).toThrow('The original bound worker must be unique');
    f.store.state.workLog = [earlier, sealed];
    expect(currentBoundWorker(f.delivery, f.job, previous)).toBe(sealed);
    f.job.stage = 'review';
    expect(currentBoundWorker(f.delivery, f.job, previous)).toBeUndefined();
});
