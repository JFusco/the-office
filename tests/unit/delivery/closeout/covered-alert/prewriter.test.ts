import { afterEach, expect, test, vi } from 'vitest';
import { resolve } from 'node:path';
import { cleanupFakes } from '../../support/fake-github';
import { stampAlertAdmissionOnlyClaim } from '../../../../../server/delivery/intake/dependabot/admission-only-claim';
import { saveWriterBinding } from '../../../../../server/delivery/intake/dependabot/writer-observation';
import { fixedPrewriter, prewriterOwner } from '../../../../../server/delivery/closeout/covered-alert/prewriter';
import { observeCoveredAlert } from '../../../../../server/delivery/closeout/covered-alert/observe';
import { verifyRetirement } from '../../../../../server/delivery/closeout/covered-alert/verify-retirement';
import { prewriterFixture } from './provider-fixture';
import { HistorySource } from '../../../../../server/delivery/closeout/covered-alert/history-source';
import { historyLimits } from '../../../../../server/delivery/closeout/covered-alert/history-budget';
import { pinHistory } from '../../../../../server/delivery/closeout/covered-alert/history-pin';
import { trackDependabotAlerts } from '../../../../../server/delivery/intake/dependabot/track-alerts';
import { realHistoryFixture } from './git-history-fixture';

async function discover(f: Pick<ReturnType<typeof prewriterFixture>, 'delivery' | 'store' | 'job' | 'record'>) {
    const hint = fixedPrewriter(f.delivery, f.job, f.record);
    if (!hint) throw new Error('Expected an eligible fixed handoff.');
    const source = new HistorySource(f.delivery.execute);
    try {
        return await prewriterOwner(f.delivery, f.record, hint, source, () =>
            pinHistory(f.store, source.budget.execute, f.record));
    } finally { await source.budget.dispose(); }
}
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
    const select = () => discover(f);
    expect((await select()).owner).toBe(f.owner);
    fail = f.owner.pr;
    await expect(select()).rejects.toThrow(/could not be read completely/);
    fail = 0;
    pull.base = { ...pull.base, ref: 'elsewhere' };
    await expect(select()).rejects.toThrow(/no confirmed merge/);
});

test('a target movement during final fixed-episode read persists a pre-binding refusal and the poll continues', async () => {
    const f = prewriterFixture();
    const other = { ...f.record, id: 'dependabot-alert-76', alert: 76, issue: 199, detail: '' };
    f.store.state.coordination!.alertIssues!.push(other);
    let reads = 0, continued = false;
    f.delivery.execute = async (program, args, options) => {
        if (args[1]?.endsWith('/dependabot/alerts/' + f.record.alert) && ++reads === 3) f.state.targetTip = 'f'.repeat(40);
        if (args[1]?.endsWith('/dependabot/alerts/76')) { continued = true; return '{"state":"open"}'; }
        return f.execute(program, args, options);
    };
    await trackDependabotAlerts(f.store, f.delivery.execute, f.delivery.jobs, { enabled: true, status: 'Ready' },
        undefined, undefined, undefined, f.context);
    const opened = f.reopen();
    const record = opened.store.state.coordination!.alertIssues!.find(row => row.id === f.record.id)!;
    expect(record.covered).toBeUndefined();
    expect(record.detail).toContain('live target changed');
    expect(opened.delivery.jobs.find(job => job.id === f.job.id)?.status).toBe('queued');
    for (const suffix of ['close-comment', 'close']) expect(opened.store.getEffect('harness:' + record.id + ':' + suffix)).toBeUndefined();
    expect(continued).toBe(true);
});

test.each([
    ['deadline', 'The observation deadline expired.'],
    ['lockfile size', 'Unsupported lockfile size.'],
] as const)('exceeding the %s keeps the queued original pending and the poll moving', async (limit, reason) => {
    const f = prewriterFixture();
    const other = { ...f.record, id: 'dependabot-alert-76', alert: 76, issue: 199, detail: '' };
    f.store.state.coordination!.alertIssues!.push(other);
    const requests = structuredClone(f.store.state.coordination!.requests ?? []);
    let elapsed = 0, exceeded = false, continued = false;
    const clock = vi.spyOn(performance, 'now').mockImplementation(() => elapsed);
    const execute: typeof f.execute = async (program, args, options) => {
        if (program === 'gh' && args[1]?.endsWith('/dependabot/alerts/76')) {
            continued = true;
            return '{"state":"open"}';
        }
        if (limit === 'deadline' && program === 'gh') {
            if (args[1]?.endsWith('/issues?state=all&per_page=100')) elapsed = historyLimits.ms - 25;
            if (args[1]?.endsWith('/issues/' + f.record.issue)) {
                expect(options?.timeout).toBe(25);
                expect(f.record.covered).toBeUndefined();
                elapsed += 25;
                exceeded = true;
                throw new Error('Synthetic issue read timed out');
            }
        }
        if (limit === 'lockfile size' && program === 'git' && args[0] === 'cat-file' && args[1] === '-s') {
            exceeded = true;
            return String(historyLimits.lockfile + 1);
        }
        return f.execute(program, args, options);
    };
    f.delivery.execute = execute;
    try {
        await trackDependabotAlerts(f.store, execute, f.delivery.jobs, { enabled: true, status: 'Ready' },
            undefined, undefined, undefined, f.context);
    } finally { clock.mockRestore(); }
    const opened = f.reopen();
    const record = opened.store.state.coordination!.alertIssues!.find(row => row.id === f.record.id)!;
    expect(exceeded).toBe(true);
    expect(continued).toBe(true);
    expect(record.status).toBe('tracked');
    expect(record.covered).toBeUndefined();
    expect(record.detail).toContain('Covered history unavailable. ' + reason);
    expect(opened.delivery.jobs.find(job => job.id === f.job.id)?.status).toBe('queued');
    for (const suffix of ['close-comment', 'close'])
        expect(opened.store.getEffect('harness:' + record.id + ':' + suffix)).toBeUndefined();
    expect(f.writes).toEqual([]);
    expect(f.state.mutations).toEqual([]);
    expect(opened.store.state.coordination!.requests ?? []).toEqual(requests);
});

test('a completed-delivery inventory change after binding keeps the original queued', async () => {
    const f = prewriterFixture();
    f.delivery.execute = async (program, args, options) => {
        if (f.record.covered && args[1]?.endsWith('/comments?per_page=100'))
            f.delivery.jobs.push({ ...f.owner, id: 'newly-completed-delivery', pr: 777 });
        return f.execute(program, args, options);
    };
    await expect(f.poll()).rejects.toThrow(/inventory changed/);
    expect(f.record.covered?.retired).toBeUndefined();
    expect(f.job.status).toBe('queued');
    expect(f.writes).toEqual([]);
});

test.each(['merge-present', 'merge-missing'] as const)('ordinary queued poll retires against a stale %s checkout', async stale => {
    const f = realHistoryFixture({ queued: true, stale, shape: 'rebase' });
    const before = f.snapshot();
    await trackDependabotAlerts(f.store, f.execute, f.delivery.jobs, { enabled: true, status: 'Ready' },
        undefined, undefined, undefined, f.context);
    expect(f.record.covered?.retired?.previous).toBe(f.graph.previous);
    expect(f.job.status).toBe('cancelled');
    expect(f.writes).toEqual(['note', 'close']);
    expect(f.snapshot()).toEqual(before);
});

test('an owner beyond the 200 manifest-changing leads is still considered', async () => {
    const f = realHistoryFixture({ queued: true, shape: 'rebase', history: 205, lockChanges: 205 });
    const leads = f.git(['log', '--first-parent', '--full-history', '--diff-merges=first-parent',
        '--no-patch', '-n', '201', '--format=%H', f.graph.target, '--', 'pnpm-lock.yaml']).split('\n');
    expect(leads).toHaveLength(201);
    expect(leads).not.toContain(f.graph.landing);
    const result = await discover(f);
    expect(result.owner).toBe(f.owner);
    expect(f.writes).toEqual([]);
}, 60_000);

test('two independently matching deliveries keep uniqueness unresolved', async () => {
    const f = prewriterFixture();
    const number = f.owner.pr + 1, url = 'https://github.com/' + f.store.project.repository + '/pull/' + number;
    const second = { ...f.owner, id: 'second-completed', pr: number, prUrl: url, key: 'GH-129' };
    f.delivery.jobs.push(second);
    f.delivery.execute = (program, args, options) => args[1]?.endsWith('/pulls/' + number)
        ? Promise.resolve(JSON.stringify({ ...f.pr, number, html_url: url })) : f.execute(program, args, options);
    await expect(f.poll()).rejects.toThrow(/No unique Office delivery/);
    expect(f.record.covered).toBeUndefined();
    expect(f.writes).toEqual([]);
});
