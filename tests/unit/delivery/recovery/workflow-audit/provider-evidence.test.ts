import { expect, test } from 'vitest';
import { attemptTimestamp, bindRun } from '../../../../../server/delivery/recovery/workflow-audit/provider-evidence';
import { merge, providerRun, repo, runId } from './fixture';

test('cache timestamp uses the retained attempt start and falls back only to created_at when missing', () => {
    const run = bindRun(providerRun(1), { repository: repo, merge, target: 'main', run: runId })!;
    expect(attemptTimestamp(run)).toBe(1796009588);
    expect(attemptTimestamp({ ...run, run_started_at: undefined })).toBe(1796009588);
    expect(attemptTimestamp({ ...run, run_started_at: '0001-01-01T00:00:00Z' })).toBe(1796009588);
    expect(attemptTimestamp({ ...run, run_started_at: 'unknown' })).toBeUndefined();
});
