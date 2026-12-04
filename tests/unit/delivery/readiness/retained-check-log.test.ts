import { afterEach, expect, test } from 'vitest';
import { symlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { retainedCheckLog } from '../../../../server/delivery/readiness/retained-check-log';
import { cleanupFakes } from '../support/fake-github';
import { failedCheckFixture, head, repository } from './failed-check-fixture';

afterEach(cleanupFakes);

test('rejects foreign evidence identity and never follows a repair artifact symlink', () => {
    const { job, store, artifactRoot, quality, pr } = failedCheckFixture();
    const path = resolve(artifactRoot(job), 'ci-failure-office-1.json');
    const identity = { repository, pr: pr.number, head, checkId: quality.check.id, runId: quality.run.id, attempt: 1 };
    const repair = { id: 'office-1', head, base: pr.base.sha, branch: pr.head.ref, evidencePath: path, fingerprint: 'expected' };
    job.ciRepairs = [repair] as typeof job.ciRepairs;
    const read = () => retainedCheckLog(store, job, identity, quality.check, quality.run, pr);
    const foreign = resolve(artifactRoot(job), 'foreign.json');
    writeFileSync(foreign, '{}');
    symlinkSync(foreign, path);
    expect(read()).toBeUndefined();
    repair.evidencePath = foreign;
    expect(read()).toBeUndefined();
});
