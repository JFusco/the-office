import { afterEach, expect, test, vi } from 'vitest';
import { existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanupFakes } from '../support/fake-github';
import { failedCheckFixture, head, pnpmLog } from './failed-check-fixture';
import { currentMergeChecks } from '../../../../server/delivery/readiness/github-check-selection';
import { CurrentChecksFailed } from '../../../../server/delivery/readiness/current-checks-failed';
import { diagnoseFailedCheck } from '../../../../server/delivery/readiness/failed-check-diagnosis';
import { QuotaHeld } from '../../../../server/github/quota-hold';
import { CommandFailure } from '../../../../server/workers/process';

afterEach(cleanupFakes);
afterEach(() => vi.restoreAllMocks());

export async function selectedFailure(f: ReturnType<typeof failedCheckFixture>) {
    const result = await currentMergeChecks(f.delivery, f.job, f.pr).catch(error => error);
    expect(result).toBeInstanceOf(CurrentChecksFailed);
    result.automation = { bot: 'pin-courier', pr: f.pr, adoption: '' };
    return result as CurrentChecksFailed;
}

test('selects exact Quality, preserves raw commitlint runs and reads package evidence once', async () => {
    const f = failedCheckFixture(), failure = await selectedFailure(f);
    expect(failure.selection.raw.check_runs.map((entry: any) => entry.id)).toEqual([144588985863, 144589000000, 144589791422]);
    expect(failure.selection.effective.map(entry => entry.id)).toEqual([144588985863, 144589791422]);
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual([]);
    const out = await diagnoseFailedCheck(f.delivery, f.job, failure);
    expect(out.detail).toContain('Current-head checks failed: quality, commitlint.');
    expect(out.detail).toContain('ui-design-brain@1.18.10');
    expect(out.detail).toContain('Dec 4, 2026 at 3:45:31 PM EST');
    expect(out.diagnosis?.packageAge).toEqual({ packageVersion: 'ui-design-brain@1.18.10', publishedAt: '2026-12-03T20:45:31.000Z',
        cutoffAt: '2026-12-02T20:49:55.922Z', eligibleAt: '2026-12-04T20:45:31.000Z' });
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual(f.supplemental);
    expect(f.scratch.length).toBe(4);
    expect(f.scratch.every(path => !existsSync(path))).toBe(true);
    f.job.failedCheckDiagnosis = out.diagnosis;
    f.calls.length = 0;
    expect(await diagnoseFailedCheck(f.delivery, f.job, failure)).toEqual(out);
    expect(f.calls).toEqual(f.supplemental.slice(0, 2));
    expect(f.state.mutations).toEqual([]);
});

test.each(['expired', 'oversized', 'unrelated log'])('returns the bound check without an age from %s output', async kind => {
    const f = failedCheckFixture(), failure = await selectedFailure(f);
    f.routes.set(f.logPath, (opts: { stdoutLimit: number; stdoutPath: string; readOnly: boolean; timeout: number }) => {
        expect(opts).toMatchObject({ readOnly: true, timeout: 15000, stdoutLimit: 4 * 1024 * 1024 });
        if (kind === 'expired') throw new Error('HTTP 410');
        if (kind === 'oversized') {
            writeFileSync(opts.stdoutPath, 'partial response');
            throw new CommandFailure('bounded read exceeded size', 'transient-read', true);
        }
        return 'Unrelated build output';
    });
    const outcome = await diagnoseFailedCheck(f.delivery, f.job, failure);
    expect(outcome).toMatchObject({ detail: 'Current-head checks failed: quality, commitlint.', diagnosis: { checkId: f.quality.check.id, visible: true } });
    expect(outcome.diagnosis?.packageAge).toBeUndefined();
    expect(f.scratch.every(path => !existsSync(path))).toBe(true);
});

test.each([['log', 2], ['contents', 3]])('a quota hold in the %s read reaches the observer as the original signal', async (_kind, index) => {
    const f = failedCheckFixture(), failure = await selectedFailure(f);
    const held = new QuotaHeld({ until: '2026-12-03T21:00:00Z' });
    f.routes.set(f.supplemental[index], () => { throw held; });
    await expect(diagnoseFailedCheck(f.delivery, f.job, failure)).rejects.toBe(held);
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual(f.supplemental.slice(0, index + 1));
    expect(f.job.failedCheckDiagnosis).toBeUndefined();
});

test.each(['01.18.10', '1.18.10-rc..1'])('keeps the bound check without policy reads for invalid version %s', async version => {
    const f = failedCheckFixture(), failure = await selectedFailure(f);
    f.routes.set(f.logPath, pnpmLog.replace('1.18.10', version));
    const outcome = await diagnoseFailedCheck(f.delivery, f.job, failure);
    expect(outcome).toMatchObject({ detail: 'Current-head checks failed: quality, commitlint.', diagnosis: { checkId: f.quality.check.id, visible: true } });
    expect(outcome.diagnosis?.packageAge).toBeUndefined();
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual(f.supplemental.slice(0, 3));
});

test('a matching retained CI repair artifact avoids the supplemental log request', async () => {
    const f = failedCheckFixture(), failure = await selectedFailure(f);
    const path = resolve(f.artifactRoot(f.job), 'ci-failure-repair-1.json');
    f.job.ciRepairs = [{ id: 'repair-1', head, branch: f.pr.head.ref, base: f.pr.base.sha, fingerprint: 'retained-fingerprint',
        evidencePath: path, phase: 'done' }] as typeof f.job.ciRepairs;
    writeFileSync(path, JSON.stringify({ fingerprint: 'retained-fingerprint', pr: f.pr, selection: failure.selection,
        runs: [f.quality.run], logs: [{ checkId: f.quality.check.id, text: pnpmLog }] }));
    expect((await diagnoseFailedCheck(f.delivery, f.job, failure)).diagnosis?.packageAge?.eligibleAt).toBe('2026-12-04T20:45:31.000Z');
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual(f.supplemental.filter(path => path !== f.logPath));
});
