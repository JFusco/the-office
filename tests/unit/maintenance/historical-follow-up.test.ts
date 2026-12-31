import { afterEach, expect, test } from 'vitest';
import { appendFileSync, unlinkSync } from 'node:fs';
import { cleanup, interrupted } from './follow-up-fixture';
import { currentOutbox } from '../../../server/conversations/current-outbox';
import { historicalReader, nextHistoricalFollowUp } from '../../../server/maintenance/historical-follow-up';
import { enqueueRequest, executeRequest } from '../../../server/scheduling/requests';
import { withAssignment } from '../../../server/workers/assignment-context';

afterEach(cleanup);

test.each(['verified', 'missing archive', 'unsettled', 'changed stage', 'tampered', 'worker effect', 'prior read', 'interrupted'])('check superseded work once without replaying a worker (%s)', async mode => {
    const f = await interrupted([17]), { store } = f, run = f.current();
    store.state.coordination!.enabled = true;
    expect(nextHistoricalFollowUp(store)).toBeUndefined();
    store.state.maintenance!.runs.push({ ...run, id: 'later', status: 'completed', stage: 'complete',
        requestedAt: new Date(Date.parse(run.requestedAt) + 86400000).toISOString() });
    if (mode === 'prior read') { await f.check(); f.execute.mockClear(); }
    if (mode === 'worker effect') store.db.prepare("INSERT INTO effects VALUES('worker','test','uncertain',?)")
        .run(JSON.stringify({ attemptId: run.followUpEvidence!.workerId }));
    if (mode === 'missing archive' || mode === 'worker effect') { delete run.followUpEvidence; unlinkSync(f.path); }
    if (mode === 'tampered') { delete run.followUpEvidence; appendFileSync(f.path, '{}\n'); }
    if (mode === 'interrupted') {
        const prior = enqueueRequest(store, 'reconcile-maintenance', run.id, historicalReader);
        prior.status = 'interrupted';
        expect(nextHistoricalFollowUp(store)).toBeUndefined();
        prior.requestedAt = '2020-01-01T00:00:00Z';
    }
    if (mode === 'unsettled') store.db.prepare("INSERT INTO effects VALUES('pending','test','uncertain',?)").run(JSON.stringify({ attemptId: run.id }));
    expect(nextHistoricalFollowUp(store)).toBe(run);
    const request = enqueueRequest(store, 'reconcile-maintenance', run.id, historicalReader);
    expect(nextHistoricalFollowUp(store)).toBeUndefined();
    if (mode === 'changed stage') run.stage = 'issue-handoff';
    const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: request.id }, 'owner', request.action)!;
    await withAssignment(claim, 'delivery', () => executeRequest(store, {} as never, { execute: f.execute } as never, request));
    store.finishClaim(claim.id, 'completed');
    expect(request.status, request.detail).toBe('completed');
    expect(f.dispatch).toHaveBeenCalledTimes(1);
    expect(f.execute).toHaveBeenCalledTimes(['verified', 'unsettled', 'interrupted'].includes(mode) ? 1 : 0);
    f.reopen();
    expect(nextHistoricalFollowUp(f.store)).toBeUndefined();
    if (mode !== 'changed stage') {
        expect(f.current().status).toBe('blocked');
        const action = currentOutbox(f.store).find(row => row.id === 'maintenance:' + run.id);
        expect(action?.status).toBe(['unsettled', 'tampered', 'worker effect'].includes(mode) ? 'open' : 'watching');
        if (mode === 'missing archive') expect(action?.detail).toContain('No changes can be confirmed');
    }
});
