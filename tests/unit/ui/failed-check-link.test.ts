import { expect, test } from 'vitest';
import type { TicketJob } from '../../../src/shared';
import { failedCheckLink } from '../../../src/work/failed-check-link';

test('only a visible bound failed job on the current stopped head has an anchor', () => {
    const repository = 'JFusco/accessibility-standards', head = 'a'.repeat(40);
    const job = { head, pr: 90, status: 'blocked', stage: 'merge', failedCheckDiagnosis: { repository, pr: 90, head, runId: 11, checkId: 12,
        attempt: 1, visible: true } } as TicketJob;
    expect(failedCheckLink(job, repository)).toBe('https://github.com/JFusco/accessibility-standards/actions/runs/11/job/12');
    expect(failedCheckLink(job, 'JFusco/other')).toBeUndefined();
    expect(failedCheckLink({ ...job, head: 'b'.repeat(40) }, repository)).toBeUndefined();
    expect(failedCheckLink({ ...job, status: 'queued' }, repository)).toBeUndefined();
    expect(failedCheckLink({ ...job, failedCheckDiagnosis: undefined }, repository)).toBeUndefined();
    expect(failedCheckLink({ ...job, failedCheckDiagnosis: { ...job.failedCheckDiagnosis!, visible: false } }, repository)).toBeUndefined();
});
