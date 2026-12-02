import { afterEach, expect, test } from 'vitest';
import { resolve } from 'node:path';
import { cleanupFakes } from '../../support/fake-github';
import { stampAlertAdmissionOnlyClaim } from '../../../../../server/delivery/intake/dependabot/admission-only-claim';
import { saveWriterBinding } from '../../../../../server/delivery/intake/dependabot/writer-observation';
import { fixedPrewriter, prewriterOwner } from '../../../../../server/delivery/closeout/covered-alert/prewriter';
import { observeCoveredAlert } from '../../../../../server/delivery/closeout/covered-alert/observe';
import { verifyRetirement } from '../../../../../server/delivery/closeout/covered-alert/verify-retirement';
import { prewriterFixture } from './provider-fixture';
afterEach(cleanupFakes);
test.each([true, false])('settles an active first-writer handoff with a known fixed timestamp %s', async (known) => {
    const f = prewriterFixture(known),
        { job, record, delivery } = f;
    expect(fixedPrewriter(delivery, job, record)?.state).toBe('fixed');
    delete (job as any).dependabotWriterWait;
    expect(fixedPrewriter(delivery, job, record)).toBeUndefined();
    await f.poll();
    expect(f.writes).toEqual([]);
    Object.assign(job, { dependabotWriterWait: { fixedHandoff: true } });
    await f.poll();
    expect(record.covered?.retired?.fixedAt).toBe(f.alert.fixed_at);
    expect(record.covered?.worker).toBe('');
    const path = resolve(f.root, 'office.sqlite');
    const read = () => verifyRetirement(path, f.store.project, job.id, f.execute);
    expect(await read()).toMatchObject({ job: job.id, closed: 302 });
    job.dependabotWriterObservation = { ...f.hint, observedAt: '2026-11-03T00:00:00Z' };
    f.store.save();
    await expect(read()).rejects.toThrow(/fixed handoff differs/);
    expect(f.writes).toEqual(['note', 'close']);
});

test('a worker linked by claim ID prevents zero-worker retirement despite a different request ID', async () => {
    const f = prewriterFixture();
    const { store, job, record } = f;
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'fixture', 'implement')!;
    store.finishClaim(claim.id, 'completed');
    store.state.workLog!.push({ ...f.work, requestId: 'another-request', claimId: claim.id });

    await f.poll();
    expect(job.status).toBe('queued');
    expect(f.writes).toEqual([]);
    for (const key of ['close-comment', 'close'])
        expect(store.getEffect('harness:' + record.id + ':' + key)).toBeUndefined();
});

test('a malformed completed admission keeps the fixed handoff queued until its evidence is restored', async () => {
    const f = prewriterFixture();
    const { store, job, record } = f;
    const binding = saveWriterBinding(store, job, record);
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: job.id }, 'fixture', 'implement')!;
    store.transaction(() => stampAlertAdmissionOnlyClaim(store, job, claim, binding, 'fixed', store.clock.now()));
    store.finishClaim(claim.id, 'completed');
    const saved = store.db.prepare('SELECT body FROM work_claims WHERE id=?').get(claim.id)!;
    const update = store.db.prepare('UPDATE work_claims SET body=? WHERE id=?');
    const malformed = JSON.stringify({ ...JSON.parse(String(saved.body)), dependabotAdmissionOnly: null });
    const unmarked = JSON.parse(String(saved.body));
    delete unmarked.dependabotAdmissionOnly;
    const missingMarker = JSON.stringify(unmarked);
    update.run(malformed, claim.id);
    const pending = () => {
        expect(job.status).toBe('queued');
        expect(f.writes).toEqual([]);
        for (const key of ['close-comment', 'close'])
            expect(store.getEffect('harness:' + record.id + ':' + key)).toBeUndefined();
    };
    await f.poll();
    pending();

    update.run(saved.body, claim.id);
    f.delivery.execute = async (program, args, options) => {
        if (record.covered && args[1]?.endsWith('/dependabot/alerts/' + record.alert)) update.run(missingMarker, claim.id);
        return f.execute(program, args, options);
    };
    await expect(f.poll()).rejects.toThrow(/contradictory work/);
    pending();
    expect(record.covered?.queuedClaims?.ids).toEqual([claim.id]);
    f.delivery.execute = f.execute;
    await expect(f.poll()).rejects.toThrow(/different covered delivery/);
    pending();

    const reopened = f.reopen();
    reopened.delivery.execute = f.execute;
    const current = reopened.store.state.coordination!.alertIssues![0];
    const original = reopened.delivery.jobs.find(j => j.id === job.id)!;
    const context = { ...f.context, delivery: reopened.delivery, stores: () => new Map([[reopened.store.project.id, reopened.store]]) };
    const poll = () => observeCoveredAlert(context, current);
    await expect(poll()).rejects.toThrow(/different covered delivery/);
    expect(original.status).toBe('queued');
    expect(f.writes).toEqual([]);
    for (const key of ['close-comment', 'close'])
        expect(reopened.store.getEffect('harness:' + record.id + ':' + key)).toBeUndefined();

    reopened.store.db.prepare('UPDATE work_claims SET body=? WHERE id=?').run(saved.body, claim.id);
    const originalClaims = current.covered!.queuedClaims!;
    delete current.covered!.queuedClaims;
    reopened.store.save();
    await expect(poll()).rejects.toThrow(/different covered delivery/);
    expect(f.writes).toEqual([]);
    current.covered!.queuedClaims = originalClaims;
    reopened.store.save();
    await poll();
    expect(original.status).toBe('cancelled');
    const restarted = f.reopen().store;
    const verify = () => verifyRetirement(resolve(f.root, 'office.sqlite'), restarted.project, job.id, f.execute);
    const alter = restarted.db.prepare('UPDATE work_claims SET body=? WHERE id=?');
    alter.run(malformed, claim.id);
    await expect(verify()).rejects.toThrow(/fixed handoff differs/);
    alter.run(missingMarker, claim.id);
    await expect(verify()).rejects.toThrow(/fixed handoff differs/);
    alter.run(saved.body, claim.id);
    expect(await verify()).toMatchObject({ job: job.id, closed: 302 });
    restarted.db.prepare('DELETE FROM work_claims WHERE id=?').run(claim.id);
    await expect(verify()).rejects.toThrow(/fixed handoff differs/);
    expect(f.writes).toEqual(['note', 'close']);
});

test.each([1, 3])('a fix after the saved observation on alert read %s creates neither close Effect', async (read) => {
    const f = prewriterFixture();
    let reads = 0;
    f.delivery.execute = async (program, args, options) => {
        if (args[1]?.endsWith('/dependabot/alerts/' + f.record.alert) && ++reads === read) {
            f.alert.fixed_at = '2026-11-03T00:00:00Z';
        }
        return f.execute(program, args, options);
    };
    await expect(f.poll()).rejects.toThrow(/observation/);
    expect(f.writes).toEqual([]);
    for (const key of ['close-comment', 'close'])
        expect(f.store.getEffect('harness:' + f.record.id + ':' + key)).toBeUndefined();
});

test('owner discovery skips a confirmed later merge and holds on unreadable plausible candidates', async () => {
    const f = prewriterFixture();
    const later = {
        ...f.owner, id: 'later', pr: 131, key: 'GH-130', branch: 'renovate/later',
        prUrl: 'https://github.com/' + f.store.project.repository + '/pull/131', mergeCommit: '9'.repeat(40)
    };
    const pull = {
        ...f.pr, number: later.pr, html_url: later.prUrl, merge_commit_sha: later.mergeCommit,
        head: { ...f.pr.head, ref: later.branch }, merged_at: '2026-11-02T12:00:00Z'
    };
    f.delivery.jobs.push(later);
    let fail = 0;
    f.delivery.execute = async (program, args, options) => {
        if (program === 'git' && args[0] === 'log' && args.includes('-n')) return later.mergeCommit + '\n' + f.owner.mergeCommit + '\n';
        if (fail && args[1]?.endsWith('/pulls/' + fail)) throw new Error('Incomplete provider read');
        if (args[1]?.endsWith('/pulls/' + later.pr)) return JSON.stringify(pull);
        return f.execute(program, args, options);
    };
    const select = () => prewriterOwner(f.delivery, f.record, f.hint);
    expect((await select()).owner).toBe(f.owner);
    fail = f.owner.pr;
    await expect(select()).rejects.toThrow('Incomplete provider read');
    fail = 0;
    pull.base = { ...pull.base, ref: 'elsewhere' };
    await expect(select()).rejects.toThrow(/no confirmed merge/);
});
