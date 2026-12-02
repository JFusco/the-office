import { afterEach, expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import { retireStartedImplementations } from '../../../../../server/delivery/recovery/owner-completion/observe';
import { pmQueueItems } from '../../../../../src/work/pm-queue';
import { cleanupFakes } from '../../support/fake-github';
import { closedImplementation } from './fixture';

afterEach(cleanupFakes);

test('normal observation retires once, preserves both attempts and checkout across restart, and resolves the derived PM work', async () => {
    const {f,job,nextAttempt} = closedImplementation();
    nextAttempt();
    const prior = JSON.parse(JSON.stringify(job));
    await Promise.all([f.delivery.observe(), f.delivery.observe()]);
    expect(job.status, job.ownerCompletionWait?.detail).toBe('cancelled');
    expect(job.stop).toEqual(prior.stop);
    expect(job.writerRestarts).toEqual(prior.writerRestarts);
    expect(job.steps).toHaveLength(1);
    const receipt = JSON.parse(job.steps[0].result.receipts[0].detail);
    expect(receipt).toMatchObject({prior, pull:{pr:200}, candidate:{head:job.candidateBase}});
    expect(receipt.attempts).toHaveLength(2);
    const reopened = f.reopen(), saved = reopened.delivery.jobs.find(j => j.id === job.id)!;
    await reopened.delivery.observe();
    expect(saved.steps).toEqual(job.steps);
    expect(existsSync(saved.worktree)).toBe(true);
    expect(reopened.store.state.workLog?.filter(w => w.requestId === saved.id)).toHaveLength(2);
    expect(reopened.store.state.events.filter(e => e.kind === 'github-delivery-retired')).toHaveLength(1);
    expect(pmQueueItems({...reopened.store.state,teamQueue:[{project:f.store.project.id,projectName:'fixture',job:saved}]})).toEqual([]);
    expect(reopened.store.state.outbox.some(o => o.id === 'ticket-job:' + job.id && o.status === 'open')).toBe(false);
    expect(f.state.mutations).toEqual([]);
});

test('a historical refusal stays stopped with the missing attempt proof on the PM card and outbox', async () => {
    const {f,job,work} = closedImplementation(); delete work.quotaRefusal;
    work.endedAt = new Date(f.store.clock.now().getTime() - 24 * 3600000).toISOString();
    const prior = job.detail;
    await retireStartedImplementations(f.delivery);
    const snapshot = {...f.store.state,teamQueue:[{project:f.store.project.id,projectName:'fixture',job}],
        progression:[{work:{projectId:f.store.project.id,kind:'delivery',id:job.id},eligibility:{state:'blocked',reason:'original run needs readback',owner:'Morgan'}}]} as typeof f.store.state;
    expect(pmQueueItems(snapshot)[0].detail).toContain('Attempt 1 of 1');
    expect(f.store.state.outbox.find(o => o.id === 'ticket-job:' + job.id)?.detail).toContain('refused before using tools');
    expect(job.detail).toBe(prior);
    const wait = job.ownerCompletionWait;
    await retireStartedImplementations(f.delivery);
    expect(job.ownerCompletionWait).toBe(wait);
    expect(f.state.mutations).toEqual([]);
});

test.each(['dirty','ahead','published','claim during read','reassigned during read'])('preserves original local work for %s', async fault => {
    const {f,job,issue} = closedImplementation();
    if (fault === 'dirty') f.state.local.dirty = true;
    if (fault === 'ahead') f.state.local.head = '1'.repeat(40);
    if (fault === 'published') f.state.remote[job.branch] = job.candidateBase!;
    const run = f.delivery.execute;
    f.delivery.execute = async (program,args,opts) => {
        if (program === 'git' && args[0] === 'status') {
            if (fault === 'claim during read') f.store.claimWork({projectId:f.store.project.id,kind:'delivery',id:job.id},'another','implement','delivery');
            if (fault === 'reassigned during read') issue.assignees.nodes = [];
        }
        return run(program,args,opts);
    };
    await retireStartedImplementations(f.delivery);
    expect(job.status).toBe('blocked');
    expect(job.ownerCompletionWait?.detail).toBeTruthy();
    expect(job.steps).toEqual([]);
    expect(f.state.mutations).toEqual([]);
});

test('a later job requeued while the first read waits keeps its new state', async () => {
    const {f,job} = closedImplementation();
    const later = {...structuredClone(job), id:crypto.randomUUID(), key:'GH-6', branch:'codex/6-later', worktree:job.worktree + '-later'};
    f.delivery.jobs.push(later);
    const run = f.delivery.execute;
    let reads = 0;
    f.delivery.execute = async (program,args,opts) => {
        if (opts?.input?.includes('OfficeOwnerClosure')) {
            reads++;
            later.status = 'queued';
            delete later.stop;
            if (JSON.parse(opts.input).variables.number === 6) throw new Error('Read a stale job');
        }
        return run(program,args,opts);
    };
    await retireStartedImplementations(f.delivery);
    expect(reads).toBe(2);
    expect(later).toMatchObject({status:'queued',steps:[]});
    expect(later.ownerCompletionWait).toBeUndefined();
});

test('a clean commit made during the last PR-list read remains with the stopped job', async () => {
    const {f,job} = closedImplementation(), run = f.delivery.execute;
    let publications = 0;
    const moved = '1'.repeat(40);
    f.delivery.execute = async (program,args,opts) => {
        const result = await run(program,args,opts);
        if (program === 'gh' && args[0] === 'pr' && args[1] === 'list' && ++publications === 2) f.state.local.head = moved;
        return result;
    };
    await retireStartedImplementations(f.delivery);
    expect(publications).toBe(2);
    expect(job.status).toBe('blocked');
    expect(job.steps).toEqual([]);
    expect(job.ownerCompletionWait?.detail).toContain('unpublished changes');
    expect(f.state.local.head).toBe(moved);
    expect(f.state.mutations).toEqual([]);
});


test.each([true, false])('a misindexed unmarked claim blocks only its original job (same job: %s)', async same => {
    const {f, job} = closedImplementation();
    const extra = f.store.claimWork({projectId:f.store.project.id, kind:'delivery', id:same ? job.id : 'unrelated'}, 'fixture', 'implement', 'delivery')!;
    f.store.finishClaim(extra.id, 'completed');
    f.store.db.prepare('UPDATE work_claims SET work_key=? WHERE id=?').run('different-index', extra.id);
    await f.delivery.observe();
    expect(job.status, job.ownerCompletionWait?.detail).toBe(same ? 'blocked' : 'cancelled');
    expect(job.steps).toHaveLength(same ? 0 : 1);
});
