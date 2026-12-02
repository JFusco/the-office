import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { fixedPrewriter } from '../../../../../server/delivery/closeout/covered-alert/prewriter';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { providerFixture } from './provider-fixture';
afterEach(cleanupFakes);
test.each([true, false])('settles an active first-writer handoff with a known fixed timestamp %s', async (known) => {
    const f = providerFixture(),
        { job, record, delivery, store } = f;
    store.state.workLog = [];
    store.db.prepare('DELETE FROM work_claims WHERE id=?').run(f.work.claimId!);
    Object.assign(job, {
        status: 'queued',
        worktree: '',
        branch: '',
        head: '',
        candidateBase: '',
        stop: undefined,
        dependabotWriterObservation: {
            state: 'fixed',
            projectId: store.project.id,
            repository: store.project.repository,
            jobId: job.id,
            issue: record.issue,
            trackingId: record.id,
            alert: record.alert,
            observedAt: '2026-11-02T00:00:00Z',
            fixedAt: known ? f.alert.fixed_at : null
        },
        dependabotWriterWait: { fixedHandoff: true }
    });
    store.state.outbox = currentOutbox(store).filter((row) => row.id !== 'ticket-job:' + job.id);
    expect(fixedPrewriter(delivery, job, record)?.state).toBe('fixed');
    delete (job as any).dependabotWriterWait;
    expect(fixedPrewriter(delivery, job, record)).toBeUndefined();
    await f.poll();
    expect(f.writes).toEqual([]);
    Object.assign(job, { dependabotWriterWait: { fixedHandoff: true } });
    await f.poll();
    expect(record.covered?.retired?.fixedAt).toBe(f.alert.fixed_at);
    expect(record.covered?.worker).toBe('');
});
