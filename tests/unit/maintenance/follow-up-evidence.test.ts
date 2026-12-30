import { afterEach, expect, test, vi } from 'vitest';
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { publicMaintenanceRun } from '../../../server/maintenance/public-maintenance';
import { originalFollowUp } from '../../../server/maintenance/follow-up-evidence';
import * as processes from '../../../server/workers/process';
import { cleanup, interrupted } from './follow-up-fixture';

afterEach(cleanup);

test('a rejected worker keeps the original sealed tool inventory independently of the missing stage report', async () => {
    const f = await interrupted();
    const run = f.current();
    expect(f.dispatch).toHaveBeenCalledTimes(1);
    expect(f.dispatch.mock.calls[0][2]?.input).toContain('Keep the normal provider approvals');
    expect(run).toMatchObject({ status: 'blocked', error: 'Error: Prompt rejected. Bearer [redacted]', stage: 'follow-up', steps: [] });
    expect(f.store.state.workLog![0]).toMatchObject({ status: 'failed', sessionId: f.session, failure: { dispatched: true } });
    expect(originalFollowUp(f.store, run).evidence).toEqual(run.followUpEvidence);
    expect(run.followUpEvidence).toMatchObject({ runId: run.id, claimId: f.claim.id, sessionId: f.session,
        workerId: f.store.state.workLog![0].id, repository: 'Synthetic/Example',
        nativeSha256: f.store.state.workLog![0].accounting!.sourceSha256, calls: [
            { callId: 'call-0', issue: 17, action: 'issue-comment', objectId: '1017' },
            { callId: 'call-1', issue: 18, action: 'issue-comment', objectId: '1018' },
            { callId: 'call-2', issue: 19, action: 'board-status', objectId: 'itemId' },
        ] });
    expect(JSON.stringify(run.followUpEvidence)).not.toMatch(/Evidence for issue|ghp_testsecret|tools.exec_command/);
    expect(publicMaintenanceRun(run)).not.toHaveProperty('followUpEvidence');
    const error = readFileSync(resolve(f.dir, 'error.json'), 'utf8');
    expect(error).toContain('Prompt rejected');
    expect(error).not.toContain('ghp_testsecret');
    f.reopen();
    expect(f.current().followUpEvidence).toEqual(run.followUpEvidence);
    expect(originalFollowUp(f.store, f.current()).evidence).toEqual(run.followUpEvidence);
    expect(f.execute).not.toHaveBeenCalled();
});

test.each(['worker', 'session', 'run', 'assignment', 'repository', 'native', 'log digest', 'saved call', 'aliased worker', 'rejection', 'live worker', 'late report', 'new draft'])(
    'different or incomplete %s evidence stays blocked without reading GitHub', async change => {
        const f = await interrupted([17]);
        const worker = f.store.state.workLog![0];
        if (change === 'worker') worker.id = 'foreign';
        if (change === 'session') worker.sessionId = 'foreign';
        if (change === 'run') f.current().error = 'different error';
        if (change === 'assignment') writeFileSync(resolve(f.dir, 'assignment-identity.json'), '{}');
        if (change === 'repository') f.store.project.repository = 'other/repo';
        if (change === 'native') appendFileSync(f.path, ' ');
        if (change === 'log digest') worker.accounting!.sourceSha256 = null;
        if (change === 'saved call') f.current().followUpEvidence!.calls[0].issue = 77;
        if (change === 'aliased worker') f.store.state.workLog!.push({ ...worker, id: 'alias' });
        if (change === 'rejection') writeFileSync(resolve(f.dir, 'error.json'), '{}');
        if (change === 'live worker') vi.mocked(processes.processGroupAlive).mockReturnValue(true);
        if (change === 'new draft') writeFileSync(resolve(f.dir, 'completed-output.json'), '{}');
        if (change === 'late report') writeFileSync(resolve(f.dir, 'result.json'), '{}');
        const result = await f.check();
        expect(result).toMatchObject({ status: 'blocked', steps: [], followUpReadback: { evidenceUnavailable: true, receipts: [] } });
        expect(f.dispatch).toHaveBeenCalledTimes(1);
        expect(f.execute).not.toHaveBeenCalled();
    });
