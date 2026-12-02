import { afterEach, expect, test, vi } from 'vitest';
import { existsSync } from 'node:fs';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { cleanupFakes, fakeGitHub } from '../../support/fake-github';
import { protectedAlertOriginal } from '../../../../../server/delivery/closeout/covered-alert/protect-original';
import * as writers from '../../../../../server/delivery/closeout/covered-alert/original-writer';
import { observeCoveredAlert } from '../../../../../server/delivery/closeout/covered-alert/observe';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { park } from '../../../../../server/delivery/parking/park';
import { resumeParked } from '../../../../../server/delivery/parking/resume';
import { returnCardToPickup } from '../../../../../server/delivery/parking/return-to-pickup';
import { retireBacklogged } from '../../../../../server/delivery/parking/retire-backlogged';
import { stoppedWriter, writerRestartCandidate } from '../../../../../server/delivery/attempts/restart-writer';
import type { AssignedIssue } from '../../../../../src/shared';
import { nativeFixture } from './native-fixture';
import { providerFixture } from './provider-fixture';
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

const pickup = { enabled: true, status: 'Ready' };
const assignment = (key: string, pickupStatus: string) => ({ key, pickupStatus }) as AssignedIssue;

test('a normal published park protects an accepted duplicate before binding, while an ordinary park resumes', async () => {
    const f = nativeFixture(114, undefined, true, true);
    const read = writers.originalWriterPull;
    vi.spyOn(writers, 'originalWriterPull').mockImplementation((store, job, worker, roots = f.roots) => read(store, job, worker, roots));
    const ordinary = fakeGitHub(), control = ordinary.candidate();
    const result = f.job.steps[0].result;
    delete f.job.stop;
    f.job.status = 'working';
    f.state.cards[0].status = ordinary.state.cards[0].status = 'progress';
    f.delivery.jobs.push({ ...control, key: 'GH-112', pr: f.pr, prUrl: 'https://github.com/' + f.store.project.repository + '/pull/' + f.pr });
    await withAssignment(f.claim, 'delivery', () => park(f.delivery, f.job, result));
    f.store.finishClaim(f.claim.id, 'completed');
    await claimedDelivery(ordinary.store, control, () => park(ordinary.delivery, control, result));
    expect(f.job.parked).toMatchObject({ published: true, stage: 'implement' });
    expect(f.job.stop).toBeUndefined();
    expect(f.record.covered).toBeUndefined();

    const resume = (x: typeof ordinary, key: string) =>
        resumeParked(x.store, x.delivery.jobs, [assignment(key, 'Ready')], pickup, new Map(), x.store.clock.now());
    expect(resume(f, f.job.key)).toEqual([]);
    expect(f.job.status).toBe('blocked');
    expect(resume(ordinary, control.key)).toEqual([control.key]);
    expect(control.status).toBe('queued');
});

test.each(['changed session', 'missing worker', 'additional worker', 'ambiguous records'])('a persisted binding survives %s', async (change) => {
    const f = providerFixture();
    await expect(f.poll()).rejects.toThrow(/assessment/);
    f.assess();
    if (change === 'changed session') f.work.sessionId = 'other';
    if (change === 'missing worker') f.store.state.workLog = [];
    if (change === 'additional worker') f.store.state.workLog!.push({ ...f.work, id: 'other' });
    if (change === 'ambiguous records') {
        f.store.state.coordination!.alertIssues!.push({ ...f.record, alert: 70, id: 'dependabot-alert-70', covered: undefined });
        f.job.parked = { published: true, stage: f.job.stage, at: f.job.stop!.at, reason: 'wait' };
    }
    f.store.save();
    const { store, delivery } = f.reopen();
    delivery.execute = f.execute;
    const job = delivery.jobs.find((j) => j.id === f.job.id)!;
    const record = store.state.coordination!.alertIssues![0];
    const stores = () => new Map([[store.project.id, store]]);
    expect(protectedAlertOriginal(store, job)).toBe(true);
    const park = job.parked ??= { published: true, stage: job.stage, at: job.stop!.at, reason: 'wait' };
    expect(resumeParked(store, delivery.jobs, [assignment(job.key, 'Ready')], pickup, stores(), store.clock.now())).toEqual([]);
    expect(job.parked).toBe(park);
    expect(job.status).toBe('blocked');
    const run = vi.fn(async () => { throw new Error('Unexpected provider call'); });
    await expect(returnCardToPickup(store, run, job, 'Ready', { slug: 'release', label: 'Release', body: () => 'Ready' }))
        .rejects.toThrow(/parked job changed/);
    delete job.parked;
    if (change !== 'missing worker') expect(stoppedWriter(store, job, () => false)).toBeTruthy();
    expect(writerRestartCandidate(store, job, new Date(Date.parse(f.work.endedAt) + 60 * 60 * 1000), () => false)).toBeNull();
    expect(await retireBacklogged(store, run, delivery.jobs, [assignment(job.key, 'Backlog')])).toEqual([]);
    expect(run).not.toHaveBeenCalled();
    await expect(observeCoveredAlert({ ...f.context, delivery, stores }, record)).rejects
        .toThrow(change === 'ambiguous records' ? /Another delivery owns/ : /./);
    expect(job.status).toBe('blocked');
    expect(record.status).toBe('tracked');
    expect(record.covered?.retired).toBeUndefined();
    expect(existsSync(job.worktree)).toBe(true);
    expect(f.writes).toEqual([]);
});
