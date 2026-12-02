import { resolve } from 'node:path';
import { verifyRetirement } from '../../../../../server/delivery/closeout/covered-alert/verify-retirement';
import { afterEach, expect, test, vi } from 'vitest';
import { currentAssignment } from '../../../../../server/workers/assignment-context';
import { originalClaims } from '../../../../../server/delivery/closeout/covered-alert/original-claims';
import { alertWriterFixture } from '../../support/alert-writer';
import { cleanupFakes } from '../../support/fake-github';
import type { EffectIntent, WorkClaim } from '../../../../../src/shared';
import { providerFixture } from './provider-fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

async function reopenedWriter() {
    const initial = alertWriterFixture();
    await initial.tick();
    const reopened = initial.reopen();
    initial.advance();
    initial.controls.alert.state = 'dismissed';
    await reopened.tick();
    const { store, job } = reopened;
    const claims = () => (store.db.prepare('SELECT body FROM work_claims ORDER BY rowid').all() as {body: string}[])
        .map(row => JSON.parse(row.body) as WorkClaim);
    const prior = claims();
    expect(prior.map(c => c.dependabotAdmissionOnly?.disposition)).toEqual(['fixed', 'pending']);
    expect(() => originalClaims(store, job)).toThrow(/missing original attempts/);
    initial.advance();
    initial.open();
    let dispatched: WorkClaim | undefined;
    reopened.worker.mockImplementationOnce(async () => {
        dispatched = currentAssignment()!.claim;
        throw new Error('Synthetic original worker stop');
    });
    await reopened.tick();
    expect(reopened.worker).toHaveBeenCalledOnce();
    expect(dispatched?.work.id).toBe(job.id);
    const record = store.state.coordination!.alertIssues![0];
    const f = providerFixture(false, undefined, {
        fake: { ...initial.f, store, engine: reopened.engine, delivery: reopened.delivery }, claim: dispatched!, record
    });
    expect(f.job).toBe(job);
    return { f, prior };
}

test('closes the reopened original using its one actual native writer and persists the checked prefix', async () => {
    const { f, prior } = await reopenedWriter();
    const admissions = f.assess().admissions!;
    expect(admissions.ids).toEqual(prior.map(c => c.id));
    await f.poll();
    const restarted = f.reopen().store;
    const saved = restarted.state.coordination!;
    expect(saved.jobs?.find(j => j.id === f.job.id)?.status).toBe('cancelled');
    expect(saved.alertIssues![0].covered).toMatchObject({ worker: f.work.id, claim: f.claim.id, admissions,
        retired: { assessment: { assessor: 'reconciliation' } } });
    const read = () => verifyRetirement(resolve(f.root, 'office.sqlite'), restarted.project, f.job.id, f.execute);
    expect(await read()).toMatchObject({ job: f.job.id, closed: 302 });
    delete saved.alertIssues![0].covered!.admissions;
    restarted.save();
    await expect(read()).rejects.toThrow(/claim evidence differs/);
    expect(f.writes).toEqual(['note', 'close']);
});

test.each(['unmarked', 'replayed', 'marker on writer', 'later admission', 'changed index', 'unmarked changed index', 'claim-only effect', 'changed assessment'] as const)(
    'keeps the stopped original pending with %s evidence', async fault => {
        const { f, prior } = await reopenedWriter();
        f.assess();
        const save = (claim: WorkClaim) => f.store.db.prepare('UPDATE work_claims SET body=? WHERE id=?')
            .run(JSON.stringify(claim), claim.id);
        if (fault === 'unmarked' || fault === 'unmarked changed index') { delete prior[0].dependabotAdmissionOnly; save(prior[0]); }
        if (fault === 'replayed') { prior[0].dependabotAdmissionOnly = prior[1].dependabotAdmissionOnly; save(prior[0]); }
        if (fault === 'marker on writer') {
            const row = f.store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(f.claim.id)!;
            save({ ...JSON.parse(String(row.body)), dependabotAdmissionOnly: null });
        }
        if (fault === 'later admission') {
            f.store.db.prepare('UPDATE work_claims SET rowid=(SELECT max(rowid)+1 FROM work_claims) WHERE id=?').run(prior[0].id);
        }
        if (fault === 'changed index' || fault === 'unmarked changed index') {
            f.store.db.prepare('UPDATE work_claims SET work_key=? WHERE id=?').run('delivery:another-job', prior[0].id);
        }
        if (fault === 'claim-only effect') f.store.putEffect({ id:'external',work:{projectId:f.store.project.id,kind:'delivery',id:'another'},
            attemptId:'elsewhere',target:'unrelated',payload:{nested:[prior[0].id]},status:'uncertain' } as EffectIntent);
        if (fault === 'changed assessment') { prior[0].dependabotAdmissionOnly!.disposition = 'pending'; save(prior[0]); }
        if (fault !== 'changed assessment') expect(f.source).toThrow();
        await expect(f.poll()).rejects.toThrow();
        expect(f.job.status).toBe('blocked');
        expect(f.writes).toEqual([]);
    }
);
