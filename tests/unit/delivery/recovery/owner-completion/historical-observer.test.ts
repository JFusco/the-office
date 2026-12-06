import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { appendFileSync, constants, existsSync, mkdirSync, readFileSync, unlinkSync } from 'node:fs';
import { afterEach, expect, test, vi } from 'vitest';
import { pmQueueItems } from '../../../../../src/work/pm-queue';
import { syncOutbox } from '../../../../../server/conversations/outbox';
import { ATTEMPT_DELAYS_MS } from '../../../../../server/delivery/attempts/attempt-backoff';
import { QuotaObservations } from '../../../../../server/workers/quota/observations';
import { cleanupFakes } from '../../support/fake-github';
import { currentAssignment } from '../../../../../server/workers/assignment-context';
import { workKey, type WorkClaim } from '../../../../../src/shared';
import type { Store } from '../../../../../server/store/store';
import { alertWriterFixture } from '../../support/alert-writer';
import { refusedWriter } from '../../attempts/quota/refused-writer';
import { closedImplementation } from './fixture';
import { historicalFixture } from './historical-fixture';

const fixture = vi.hoisted(() => ({home:'', nonregular:'', flags:[] as number[]}));
vi.mock('node:os', async original => {
    const os = await original<typeof import('node:os')>();
    return {...os, homedir:() => fixture.home || os.homedir()};
});
vi.mock('node:fs', async original => {
    const fs = await original<typeof import('node:fs')>();
    return {...fs, openSync:(...args:Parameters<typeof fs.openSync>) => {
        if (args[0] === fixture.nonregular) {
            fixture.flags.push(Number(args[1]));
            if (!(Number(args[1]) & fs.constants.O_NONBLOCK)) throw new Error('Blocking open intercepted');
        }
        return fs.openSync(...args);
    }};
});
afterEach(() => { fixture.home = fixture.nonregular = ''; fixture.flags = []; cleanupFakes(); });

const hash = (path: string) => createHash('sha256').update(readFileSync(path)).digest('hex');

test.each([false, true])('retires historical attempts and resolves the original alert once (modern final worker: %s)', async mixed => {
    const {f, job, entries, home} = historicalFixture(mixed ? 2 : 4, mixed);
    fixture.home = home;
    const privateDetail = 'private fixture job detail';
    job.detail = privateDetail;
    syncOutbox(f.store.state);
    f.store.save();
    const outbox = 'ticket-job:' + job.id;
    expect(f.store.state.outbox.find(o => o.id === outbox)).toMatchObject({status:'open', detail:expect.stringContaining(privateDetail)});
    const workers = structuredClone(f.store.state.workLog), restarts = structuredClone(job.writerRestarts);
    const count = () => f.store.db.prepare('SELECT count(*) AS n FROM work_claims').get()!.n;
    const claims = count();
    const digests = entries.map(e => ({assignment:hash(e.path('assignment.json')),identity:hash(e.path('assignment-identity.json')),
        completion:hash(e.path('provider-completion.json')),...(existsSync(e.native) ? {native:hash(e.native)} : {})}));
    await Promise.all([f.delivery.observe(), f.delivery.observe()]);
    expect(job.status,job.ownerCompletionWait?.detail).toBe('cancelled');
    expect(job.steps).toHaveLength(1);
    const receipt = job.steps[0].result.receipts[0];
    expect(receipt.id).toBe('external-delivery:' + job.id);
    expect(receipt.detail).not.toContain(privateDetail);
    const evidence = JSON.parse(receipt.detail);
    expect(evidence.attempts.map((a:any) => [a.worker,a.claim,a.receipts])).toEqual(entries.map((e,i) => [e.worker.id,e.worker.claimId,digests[i]]));
    expect(evidence.attempts.map((a:any) => a.refusal.source ?? 'modern')).toEqual(entries.map((_,i) =>
        mixed && i === entries.length - 1 ? 'modern' : 'historical-native'));
    expect(job.writerRestarts).toEqual(restarts);
    expect(f.store.state.workLog).toEqual(workers);
    expect(count()).toEqual(claims);
    const resolved = f.store.state.outbox.find(o => o.id === outbox);
    const summary = job.steps[0].result.summary;
    expect(summary).not.toContain(privateDetail);
    expect(resolved).toMatchObject({status:'resolved', detail:summary});
    expect(pmQueueItems({...f.store.state,teamQueue:[{project:f.store.project.id,projectName:'fixture',job}]})).toEqual([]);
    const reopened = f.reopen(), saved = reopened.delivery.jobs.find(j => j.id === job.id)!;
    expect(reopened.store.state.outbox.find(o => o.id === outbox)).toMatchObject({status:'resolved', detail:summary});
    reopened.store.clock = {...reopened.store.clock, now:() => new Date(Date.now() + 86400000)};
    await reopened.delivery.observe();
    expect(reopened.store.state.outbox.find(o => o.id === outbox)).toEqual(resolved);
    expect(saved.steps).toEqual(job.steps);
    expect(existsSync(job.worktree)).toBe(true);
    expect(entries.map(e => hash(e.path('assignment.json')))).toEqual(digests.map(d => d.assignment));
    expect(reopened.store.state.workLog).toEqual(workers);
    const events = reopened.store.state.events.filter(e => e.kind === 'github-delivery-retired');
    expect(events).toHaveLength(1);
    expect(JSON.stringify(events)).not.toContain(privateDetail);
    expect(f.state.mutations).toEqual([]);
    const control = new DatabaseSync(':memory:');
    try {
        const observations = new QuotaObservations(control);
        observations.restore(reopened.store);
        for (const e of entries.filter(entry => !entry.worker.quotaRefusal)) expect(observations.get(e.worker.id)).toBeUndefined();
    } finally { control.close(); }
});

test.each(['both wrong bases', 'malformed snapshot', 'nonregular assignment', 'changed bytes', 'uncertain Effect', 'competing owner',
    'null observation', 'null descriptor'])('keeps the original job and alert open for %s', async fault => {
    const {f,job,entries,home} = historicalFixture();
    fixture.home = home;
    const e = entries[fault === 'changed bytes' ? 3 : 1];
    if (fault === 'both wrong bases') e.user.message.content = e.user.message.content.replaceAll(job.candidateBase!, 'f'.repeat(40));
    if (fault === 'malformed snapshot') e.user.message.content = e.user.message.content.replace('evidence: {','evidence: {PRIVATE_INPUT');
    e.save();
    if (fault === 'nonregular assignment') {
        fixture.nonregular = e.path('assignment.json');
        unlinkSync(fixture.nonregular); mkdirSync(fixture.nonregular);
    }
    if (fault === 'null observation') Object.assign(e.worker, {quotaRefusal:null});
    if (fault === 'null descriptor') e.change('assignment.json', a => {a.candidate = null;});
    if (fault === 'uncertain Effect') f.store.putEffect({id:'unknown',work:{projectId:f.store.project.id,kind:'delivery',id:job.id},
        attemptId:e.worker.id, operation:'github-issue-comment', target:job.key, authorization:'office-harness', status:'uncertain',
        expectedState:{},payload:{},createdAt:e.at,dispatchedAt:e.at,verifiedAt:'',receipt:null,error:'',elapsedMs:null});
    if (fault === 'competing owner') f.engine.implementationOwnership = async () => ({complete:false,fresh:true,ownership:{status:'owned'}});
    if (fault === 'changed bytes') {
        const execute = f.delivery.execute;
        let once = true;
        f.delivery.execute = async (program,args,options) => {
            if (once && program === 'git') { appendFileSync(e.native,'\n'); once = false; }
            return execute(program,args,options);
        };
    }
    job.detail = 'PRIVATE_JOB_DETAIL';
    f.store.save();
    await f.delivery.observe();
    expect(job.status).toBe('blocked');
    expect(job.steps).toHaveLength(0);
    expect(job.detail).toBe('PRIVATE_JOB_DETAIL');
    const alert = f.store.state.outbox.find(o => o.id === 'ticket-job:' + job.id)!;
    expect(alert.status).toBe('open');
    expect(job.ownerCompletionWait?.detail).toBeTruthy();
    if (fault === 'both wrong bases') expect(alert.detail).toMatch(/Attempt 2 of 4.*base/);
    if (fault === 'nonregular assignment') {
        expect(alert.detail).toMatch(/Attempt 2 of 4.*assignment\.json/);
        expect(fixture.flags.length).toBeGreaterThan(0);
        expect(fixture.flags.every(flags => flags & constants.O_NONBLOCK)).toBe(true);
    }
    if (fault === 'changed bytes') expect(alert.detail).toContain('changed during read-back');
    if (fault === 'uncertain Effect') expect(alert.detail).toContain('unknown');
    const card = pmQueueItems({...f.store.state,teamQueue:[{project:f.store.project.id,projectName:'fixture',job}]});
    expect(JSON.stringify([alert,card,job.ownerCompletionWait,f.store.state.events.filter(event => event.kind === 'owner-completion-wait')]))
        .not.toMatch(/PRIVATE_INPUT|PRIVATE_JOB_DETAIL/);
    expect(f.state.mutations).toEqual([]);
});

function claimRows(store: Store) {
    const rows = store.db.prepare('SELECT id, work_key, status, body FROM work_claims ORDER BY rowid').all() as
        { id: string; work_key: string; status: string; body: string }[];
    return rows.map(row => ({ ...row, claim: JSON.parse(row.body) as WorkClaim }));
}

test.each([
    { count: 1, changedIndex: false },
    { count: 2, changedIndex: false },
    { count: 1, changedIndex: true },
])('reads a reopened alert with $count writer(s) and changed claim index $changedIndex', async ({ count, changedIndex }) => {
    const o = alertWriterFixture();
    await o.tick();
    const r = o.reopen();
    o.advance();
    o.controls.alert.state = 'dismissed';
    await r.tick();
    const checks = claimRows(r.store);
    expect(checks.map(({ claim }) => claim.dependabotAdmissionOnly?.disposition)).toEqual(['fixed', 'pending']);
    o.advance();
    o.open();
    let dispatched: WorkClaim | undefined;
    r.worker.mockImplementationOnce(async () => {
        dispatched = currentAssignment()!.claim;
        o.advance(8000);
        throw new Error('Synthetic provider refusal');
    });
    await r.tick();
    expect(r.worker).toHaveBeenCalledOnce();
    expect(dispatched?.work.id).toBe(o.job.id);
    const reopened = { ...o.f, store: r.store, engine: r.engine, delivery: r.delivery };
    const { f, job, entries, home, pull, event } = historicalFixture(count, false,
        closedImplementation(refusedWriter(reopened, dispatched!)), o.advance);
    fixture.home = home;
    job.stop!.at = entries.at(-1)!.worker.endedAt;
    o.advance(1000);
    pull.merged_at = event.createdAt = f.store.clock.now().toISOString();
    syncOutbox(f.store.state);
    f.store.save();
    const outbox = 'ticket-job:' + job.id;
    expect(f.store.state.outbox.find(item => item.id === outbox)?.status).toBe('open');
    expect(job.id).toBe(o.job.id);
    expect(entries[0].worker.claimId).toBe(dispatched!.id);
    if (changedIndex) {
        const first = checks[0];
        const otherKey = workKey({ ...first.claim.work, id: 'other-job' });
        f.store.db.prepare('UPDATE work_claims SET work_key=? WHERE id=?').run(otherKey, first.id);
    }
    const original = structuredClone(job);
    const claims = claimRows(f.store);
    const writers = claims.slice(checks.length);
    expect(claims.map(row => row.id)).toEqual([...checks.map(row => row.id), ...entries.map(e => e.worker.claimId)]);
    expect(writers[0].id).toBe(dispatched!.id);
    entries.forEach(({ worker, at }, index) => {
        const { claim } = writers[index];
        expect(claim.claimedAt).toBe(worker.startedAt);
        expect(claim.endedAt).toBe(worker.endedAt);
        expect(Date.parse(worker.startedAt)).toBeLessThan(Date.parse(at));
        expect(Date.parse(at)).toBeLessThan(Date.parse(claim.endedAt));
    });
    const restarts = original.writerRestarts ?? [];
    expect(restarts).toEqual(entries.slice(0, -1).map(({ worker }, index) => ({
        workId: worker.id, stage: 'implement', at: new Date(Date.parse(worker.endedAt) + ATTEMPT_DELAYS_MS[index]).toISOString(),
        accepted: job.candidateBase, abandoned: job.candidateBase, ref: '',
    })));
    if (count === 2) expect(Date.parse(restarts[0].at)).toBeLessThan(Date.parse(writers[1].claim.claimedAt));

    await f.delivery.observe();
    await f.delivery.observe();
    const after = f.reopen();
    const saved = after.delivery.jobs.find(j => j.id === job.id)!;
    const savedClaims = claimRows(after.store);
    expect(savedClaims).toEqual(claims);
    expect(savedClaims.slice(0, checks.length).map(row => row.claim.dependabotAdmissionOnly))
        .toEqual(checks.map(row => row.claim.dependabotAdmissionOnly));
    expect(savedClaims.slice(checks.length).every(({ claim }) => !Object.hasOwn(claim, 'dependabotAdmissionOnly'))).toBe(true);
    if (changedIndex) {
        expect(saved).toEqual({ ...original, ownerCompletionWait: {
            stopAt: original.stop!.at, detail: expect.stringContaining('A retired original delivery claim is required'),
        } });
        expect(after.store.state.outbox.find(item => item.id === outbox)?.status).toBe('open');
        return;
    }
    expect(saved.status, saved.ownerCompletionWait?.detail).toBe('cancelled');
    expect(saved).toEqual({ ...original, status: 'cancelled', detail: job.detail, updatedAt: job.updatedAt, steps: job.steps });
    expect(saved.steps).toHaveLength(1);
    expect(saved.steps[0].stage).toBe('external-delivery-readback');
    const [receipt] = saved.steps[0].result.receipts;
    expect(receipt).toMatchObject({ id: 'external-delivery:' + job.id, verified: true, uncertain: false });
    const evidence = JSON.parse(receipt.detail);
    expect(evidence.attempts).toEqual(entries.map((e, index) => expect.objectContaining({
        worker: e.worker.id, claim: writers[index].id,
        receipts: expect.objectContaining({ assignment: hash(e.path('assignment.json')) }),
        refusal: { source: 'historical-native', at: e.at, replaySafe: true },
    })));
    expect(entries.map(e => JSON.parse(readFileSync(e.path('assignment.json'), 'utf8')).attempt))
        .toEqual(entries.map((_, index) => index));
    expect(evidence.attempts.map((a: any) => a.restart)).toEqual(entries.map((_, index) => restarts[index]));
    expect(after.store.state.outbox.find(item => item.id === outbox)?.status).toBe('resolved');
    expect(after.store.state.events.filter(e => e.kind === 'github-delivery-retired')).toHaveLength(1);
});
