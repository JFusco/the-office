import { afterEach, expect, test, vi } from 'vitest';
import type { EffectIntent, WorkClaim, WorkTime } from '../../../../../src/shared';
import { verifiedAlertAdmissionOnlyClaim } from '../../../../../server/delivery/intake/dependabot/admission-only-claim';
import { settledAttempts } from '../../../../../server/delivery/recovery/owner-completion/attempts';
import { currentAssignment } from '../../../../../server/workers/assignment-context';
import { alertWriterFixture } from '../../support/alert-writer';
import { cleanupFakes } from '../../support/fake-github';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test('fixed and pending decisions keep their own claims across recovery while the original fixed handoff persists', async () => {
    const o = alertWriterFixture();
    await o.pump(false);
    const first = o.store.activeClaims()[0];
    expect(first.dependabotAdmissionOnly?.disposition).toBe('fixed');
    expect(() => verifiedAlertAdmissionOnlyClaim(o.store, o.job, first.id)).toThrow();
    const r = o.reopen();
    expect(verifiedAlertAdmissionOnlyClaim(r.store, r.job, first.id)).toBe(true);
    o.advance();
    o.controls.alert.state = 'dismissed';
    await r.tick();
    const rows = r.store.db.prepare('SELECT body FROM work_claims ORDER BY rowid').all() as {body: string}[];
    const claims = rows.map(row => JSON.parse(row.body) as WorkClaim);
    expect(claims.map(c => [c.status, c.dependabotAdmissionOnly?.disposition])).toEqual([
        ['interrupted', 'fixed'], ['completed', 'pending'],
    ]);
    expect(r.job.dependabotWriterWait?.fixedHandoff).toBe(true);
    expect(r.job.dependabotWriterObservation?.observedAt).toBe(first.dependabotAdmissionOnly?.decidedAt);
    expect(verifiedAlertAdmissionOnlyClaim(r.store, r.job, claims[1].id)).toBe(true);
    expect(() => settledAttempts(r.store, r.job)).toThrow('Missing original implementation claims');
    expect(r.worker).not.toHaveBeenCalled();
});

test.each(['zero rows', 'after stamp', 'ended running claim', 'invalid claim time'] as const)('the wait and claim roll back together on %s', async failure => {
    const o = alertWriterFixture();
    await o.pump();
    const original = structuredClone(o.job);
    o.advance();
    o.controls.alert.state = 'dismissed';
    o.controls.beforeRead = () => {
        if (failure === 'zero rows') {
            o.store.db.exec(`CREATE TEMP TRIGGER ignore_stamp BEFORE UPDATE OF body ON work_claims
                WHEN json_type(NEW.body,'$.dependabotAdmissionOnly') IS NOT NULL BEGIN SELECT RAISE(IGNORE); END`);
        } else if (failure === 'after stamp') {
            const save = o.store.save.bind(o.store);
            vi.spyOn(o.store, 'save').mockImplementation(() => {
                if (o.store.activeClaims().some(c => c.dependabotAdmissionOnly?.disposition === 'pending'))
                    throw new Error('Fixture failure before commit');
                save();
            });
        } else {
            const { claim } = currentAssignment()!;
            if (failure === 'ended running claim') claim.endedAt = o.store.clock.now().toISOString();
            else Object.assign(claim, { claimedAt: 2026 });
            o.store.db.prepare('UPDATE work_claims SET body=? WHERE id=?').run(JSON.stringify(claim), claim.id);
        }
    };
    await expect(o.pump()).rejects.toThrow();
    const r = o.reopen();
    const claims = r.store.db.prepare('SELECT body FROM work_claims ORDER BY rowid').all() as {body: string}[];
    expect(claims.map(c => JSON.parse(c.body).dependabotAdmissionOnly?.disposition)).toEqual(['fixed', undefined]);
    expect(r.job.dependabotWriterWait).toEqual(original.dependabotWriterWait);
    expect(r.job.dependabotWriterObservation).toEqual(original.dependabotWriterObservation);
    expect(o.worker).not.toHaveBeenCalled();
    expect(o.f.state.mutations).toEqual([]);
});

test('only the six known binding fields can be stamped or read back', async () => {
    const o = alertWriterFixture();
    o.store.transaction(() => { Object.assign(o.job.dependabotWriterBinding!, { unexpected: 'fixture' }); });
    const r = o.reopen();
    expect(r.job.dependabotWriterBinding).toHaveProperty('unexpected', 'fixture');
    await r.tick();
    const row = r.store.db.prepare('SELECT body FROM work_claims').get() as { body: string };
    const claim: WorkClaim = JSON.parse(row.body);
    expect(claim.dependabotAdmissionOnly).toEqual({
        projectId: r.store.project.id, repository: r.store.project.repository, jobId: r.job.id,
        issue: o.record.issue, trackingId: o.record.id, alert: o.record.alert,
        claimId: claim.id, disposition: 'fixed', decidedAt: r.store.clock.now().toISOString(),
    });
    expect(verifiedAlertAdmissionOnlyClaim(r.store, r.job, claim.id)).toBe(true);
    Object.assign(claim.dependabotAdmissionOnly!, { unexpected: 'fixture' });
    r.store.db.prepare('UPDATE work_claims SET body=? WHERE id=?').run(JSON.stringify(claim), claim.id);
    expect(() => verifiedAlertAdmissionOnlyClaim(r.store, r.job, claim.id)).toThrow('Contradictory no-dispatch evidence');
});

test.each(['null marker', 'another alert', 'other claim', 'other job', 'future decision', 'wrong disposition',
    'stopping groups', 'stopping error', 'worker', 'Effect'] as const)('rejects a marked claim with %s', async fault => {
    const o = alertWriterFixture();
    await o.tick();
    const row = o.store.db.prepare('SELECT body FROM work_claims').get() as {body: string};
    const claim: WorkClaim = JSON.parse(row.body);
    const marker = claim.dependabotAdmissionOnly!;
    if (fault === 'null marker') Object.assign(claim, {dependabotAdmissionOnly:null});
    if (fault === 'another alert') marker.alert++;
    if (fault === 'other claim') marker.claimId = 'unrelated';
    if (fault === 'other job') marker.jobId = 'unrelated';
    if (fault === 'future decision') marker.decidedAt = new Date(Date.parse(claim.endedAt) + 1).toISOString();
    if (fault === 'wrong disposition') Object.assign(marker, {disposition:'open'});
    if (fault === 'stopping groups') claim.stoppingGroups = [102];
    if (fault === 'stopping error') claim.stoppingObservationError = 'Unconfirmed process';
    if (fault === 'worker') o.store.state.workLog = [{requestId:o.job.id,claimId:claim.id}] as WorkTime[];
    if (fault === 'Effect') o.store.putEffect({id:'unsettled',status:'uncertain',work:{projectId:o.store.project.id,kind:'delivery',id:'another'},
        attemptId:'another',target:'unrelated',payload:{nested:[claim.id]}} as EffectIntent);
    o.store.db.prepare('UPDATE work_claims SET body=? WHERE id=?').run(JSON.stringify(claim),claim.id);
    expect(() => verifiedAlertAdmissionOnlyClaim(o.store, o.job, claim.id)).toThrow();
    expect(() => settledAttempts(o.store, o.job)).toThrow();
    expect(o.job.status).toBe('queued');
});

test('an unmarked claim remains subject to the original proof and a later admission marker cannot hide it', async () => {
    const o = alertWriterFixture();
    const claim = o.store.claimWork({projectId:o.store.project.id,kind:'delivery',id:o.job.id},'fixture','implement','delivery')!;
    o.store.finishClaim(claim.id,'completed');
    expect(verifiedAlertAdmissionOnlyClaim(o.store, o.job, claim.id)).toBe(false);
    expect(() => settledAttempts(o.store, o.job)).toThrow('missing one ended original implementation worker');
    await o.tick();
    expect(() => settledAttempts(o.store, o.job)).toThrow('follows a possible writer');
});
