import { dirname, basename, resolve } from 'node:path';
import { mkdirSync, renameSync } from 'node:fs';
import { codexHome } from '../../../server/telemetry/codex-rollout-file';
import { afterEach, expect, test } from 'vitest';
import { appendFileSync, unlinkSync } from 'node:fs';
import { cleanup, comment, interrupted } from './follow-up-fixture';
import { currentOutbox } from '../../../server/conversations/current-outbox';
import { historicalReader, nextHistoricalFollowUp } from '../../../server/maintenance/historical-follow-up';
import { enqueueRequest, executeRequest } from '../../../server/scheduling/requests';
import { withAssignment } from '../../../server/workers/assignment-context';

afterEach(cleanup);

const conflictingRead = ['lost receipt', 'wrong project', 'wrong issue', 'wrong comment', 'wrong board issue', 'wrong action'];

test.each(['verified', 'missing archive', 'unsettled', 'changed stage', 'tampered', 'worker effect', 'prior read',
    'interrupted', 'archived', 'bad directory', ...conflictingRead])('check superseded work once without replaying a worker (%s)', async mode => {
    const priorRead = mode === 'prior read' || conflictingRead.includes(mode);
    const f = await interrupted(priorRead ? [17, 'board'] : [17]), { store } = f, run = f.current();
    store.state.coordination!.enabled = true;
    expect(nextHistoricalFollowUp(store)).toBeUndefined();
    store.state.maintenance!.runs.push({ ...run, id: 'later', status: 'completed', stage: 'complete',
        requestedAt: new Date(Date.parse(run.requestedAt) + 86400000).toISOString() });
    if (priorRead) {
        await f.check(); f.execute.mockClear();
        const receipts = run.followUpReadback!.receipts;
        expect(receipts.map(r => r.verified && !r.uncertain)).toEqual([true, true]);
        if (mode === 'lost receipt') run.followUpReadback!.receipts = [];
        if (mode === 'wrong project') run.followUpEvidence!.projectId = 'unrelated';
        if (mode === 'wrong issue') run.followUpEvidence!.calls[0].issue = 18;
        if (mode === 'wrong comment') receipts[0].target = comment(17, f.stamp).html_url.replace('1017', '1018');
        if (mode === 'wrong board issue') receipts[1].target = comment(18, f.stamp).issue_url.replace('api.github.com/repos', 'github.com');
        if (mode === 'wrong action') receipts[0].action = 'Board status on #17 (In review)';
    }
    if (mode === 'archived' || mode === 'bad directory') {
        delete run.followUpEvidence;
        const dir = resolve(codexHome(), 'archived_sessions');
        mkdirSync(dir, { recursive: true });
        renameSync(f.path, resolve(dir, basename(f.path)));
        if (mode === 'bad directory') {
            unlinkSync(resolve(dir, basename(f.path)));
            renameSync(dirname(f.path), dirname(f.path) + '-moved');
            appendFileSync(dirname(f.path), 'invalid');
        }
    }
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
        expect(action?.status).toBe(['unsettled', 'tampered', 'worker effect', 'archived', 'bad directory', ...conflictingRead].includes(mode) ? 'open' : 'watching');
        if (mode === 'missing archive') expect(action?.detail).toContain('No changes can be confirmed');
    }
});
