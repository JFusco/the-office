import { afterEach, expect, test } from 'vitest';
import { bindFailedCheck, qualityRunId } from '../../../../server/delivery/readiness/failed-check-execution';
import { cleanupFakes } from '../support/fake-github';
import { failedCheckFixture, head, repository } from './failed-check-fixture';
afterEach(cleanupFakes);

test('rejects a foreign check URL, a stale attempt and an unrelated PR', () => {
    const { quality: { check, native, run }, pr } = failedCheckFixture();
    const expected = { repository, head, pr: pr.number, checkId: check.id, runId: run.id };
    expect(qualityRunId(check, repository)).toBe(run.id);
    expect(qualityRunId({ ...check, started_at: { toString: null } }, repository)).toBeUndefined();
    expect(qualityRunId({ ...check, details_url: check.details_url.replace(repository, 'other/repo') }, repository)).toBeUndefined();
    expect(bindFailedCheck(check, native, run, pr, expected)?.install?.number).toBe(9);
    expect(bindFailedCheck(check, native, { ...run, run_attempt: 2 }, pr, expected)).toBeUndefined();
    expect(bindFailedCheck(check, native, run, { ...pr, id: 123 }, expected)).toBeUndefined();
    expect(bindFailedCheck(check, { ...native, steps: [...native.steps, ...native.steps] }, run, pr, expected)?.install).toBeUndefined();
});
