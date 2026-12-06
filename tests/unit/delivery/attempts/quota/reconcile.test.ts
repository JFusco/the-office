import { afterEach, expect, test, vi } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanupFakes } from '../../support/fake-github';
import { restartStoppedWriters } from '../../../../../server/delivery/attempts/restart-stopped-writers';
import { assessDeliveryEligibility } from '../../../../../server/delivery/harness/delivery-authority';
import { QuotaRouting } from '../../../../../server/workers/quota/routing';
import { QuotaObservations } from '../../../../../server/workers/quota/observations';
import { refusedWriter } from './refused-writer';
import { LOCAL_BINDINGS } from '../../../../../server/office/config';
import { salvageGit } from '../../support/salvage-git';

afterEach(() => {vi.restoreAllMocks();cleanupFakes();});

test('one linked PR continues the original job through ordinary preparation after a refused writer, including after restart',async () => {
    const {f,job,work,link} = refusedWriter(), prior = structuredClone(job), pr = link();
    await Promise.all([restartStoppedWriters(f.delivery),restartStoppedWriters(f.delivery)]);
    expect(job).toMatchObject({id:prior.id,status:'queued',stage:'prepare-pr',pr:pr.number,existingPR:true,
        quotaAdoption:{worker:work.id,claim:work.claimId,candidate:{branch:prior.branch,head:prior.head,worktree:prior.worktree},originalStop:prior.stop}});
    expect(job.writerRestarts).toEqual(prior.writerRestarts);
    expect(job.steps).toEqual(prior.steps);
    expect(f.store.state.events.filter(e => e.kind === 'quota-pr-adopted')).toHaveLength(1);
    const reopened = f.reopen(), next = reopened.delivery.jobs.find(j => j.id === job.id)!;
    await restartStoppedWriters(reopened.delivery);
    expect(next).toMatchObject({id:prior.id,key:prior.key,stage:'prepare-pr',status:'queued',pr:pr.number,existingPR:true,
        branch:pr.head.ref,head:pr.head.sha,quotaAdoption:job.quotaAdoption,steps:prior.steps});
    expect(next.writerRestarts).toEqual(prior.writerRestarts);
    expect(reopened.store.state.events.filter(e => e.kind === 'quota-pr-adopted')).toHaveLength(1);
    expect(assessDeliveryEligibility(reopened.store,next).eligible).toBe(true);
    expect(f.state.mutations).toEqual([]);
});

test.each(['multiple links','moved published candidate','competing owner','dirty candidate','result','partial result','changed accepted head','changed native identity','ambiguous original','different writer','higher stage'])(
    'keeps the original candidate and budget for %s', async fault => {
        const {f,job,work,link,dir} = refusedWriter(), pr = link();
        if (fault === 'moved published candidate') { pr.head.ref = job.branch; f.state.remote[job.branch] = pr.head.sha; }
        if (fault === 'multiple links') link(201);
        if (fault === 'competing owner') f.engine.implementationOwnership = async () => ({complete:false,fresh:true,ownership:{status:'owned'}});
        if (fault === 'dirty candidate') f.state.local.dirty = true;
        if (fault === 'result') writeFileSync(resolve(dir,'result.json'),'{}');
        if (fault === 'partial result') writeFileSync(resolve(dir,'completed-output.json'),'{}');
        if (fault === 'changed accepted head') {
            const file = resolve(dir,'assignment.json'), saved = JSON.parse(readFileSync(file,'utf8'));
            saved.candidate.head = '1'.repeat(40);
            writeFileSync(file,JSON.stringify(saved));
        }
        if (fault === 'changed native identity') writeFileSync(resolve(dir,'assignment-identity.json'),'{}');
        if (fault === 'ambiguous original') work.quotaRefusal!.replaySafe = false;
        if (fault === 'different writer') { delete work.quotaRefusal; work.quotaWriter = true; work.provider = 'codex'; }
        if (fault === 'higher stage') f.store.state.workLog!.push({...work,id:crypto.randomUUID(),stage:'github-update-base'});
        await restartStoppedWriters(f.delivery);
        expect(job).toMatchObject({status:'blocked',stage:'implement',pr:0});
        expect(job.writerRestarts ?? []).toHaveLength(0); expect(job.quotaAdoption).toBeUndefined();
        expect(job.writerRestartReadError).toBeTruthy();
        expect(f.state.mutations).toEqual([]);
    });

test.each([
    ['no inventory', {complete:false,fresh:false}],
    ['incomplete coverage', {complete:false,fresh:true,ownership:{status:'unavailable'}}],
    ['expired coverage', {complete:true,fresh:false,ownership:{status:'unavailable'}}],
    ['uncertain candidates', {complete:true,fresh:true,ownership:{status:'uncertain'}}],
])('%s does not stop adoption of the linked PR', async (_name,read) => {
    const {f,job,link} = refusedWriter(), pr = link();
    f.engine.implementationOwnership = async () => read;
    await restartStoppedWriters(f.delivery);
    expect(job).toMatchObject({status:'queued',stage:'prepare-pr',pr:pr.number,existingPR:true});
    expect(job.writerRestartReadError).toBeUndefined();
});

test.each(['normal','partial result','dirty checkout','unproven no-tool refusal'])('the linked PR and an ambiguous comment on another work key are observed with %s',async state => {
    const {f,job,work,link,dir} = refusedWriter(); link();
    if (state === 'partial result') writeFileSync(resolve(dir,'completed-output.json'),'{"partial":true}');
    if (state === 'dirty checkout') f.state.local.dirty = true;
    if (state === 'unproven no-tool refusal') work.quotaRefusal!.replaySafe = false;
    f.store.putEffect({id:'possible-comment',work:{projectId:f.store.project.id,kind:'issue',id:'5'},attemptId:work.id,
        operation:'github-issue-comment',target:f.issueUrl,authorization:'office-harness',payload:{},expectedState:{},
        status:'uncertain',createdAt:work.startedAt,dispatchedAt:work.startedAt,verifiedAt:'',receipt:null,error:'lost response',elapsedMs:null});
    await restartStoppedWriters(f.delivery); await restartStoppedWriters(f.delivery);
    expect(f.state.calls.filter(s => s.includes('/issues/5/comments?per_page=100'))).toHaveLength(2);
    expect(f.store.getEffect('possible-comment')?.status).toBe('uncertain');
    expect(job.writerRestartReadError).toContain('Observed linked PR #200');
    expect(job.writerRestartReadError).toContain('issue comments');
    if (state === 'partial result') expect(readFileSync(resolve(dir,'completed-output.json'),'utf8')).toBe('{"partial":true}');
    expect(job.writerRestarts ?? []).toEqual([]); expect(job.pr).toBe(0); expect(f.state.mutations).toEqual([]);
});

test('an account hold and an unavailable fallback keep the ordinary restart budget intact across a restart',async () => {
    const {f,job,work} = refusedWriter();
    f.store.save();
    const {store,engine,delivery} = f.reopen(), job2 = delivery.jobs.find(j => j.id === job.id)!;
    engine.implementationOwnership = async () => ({complete:true,fresh:true,ownership:{status:'clear'}});
    const ledger = new QuotaObservations(store.db); ledger.record(work.quotaRefusal!);
    engine.agents.quota = new QuotaRouting(ledger,async () => ({key:work.quotaRefusal!.account,projects:f.root}));
    await restartStoppedWriters(delivery); await restartStoppedWriters(delivery);
    expect(job2.writerRestartReadError).toContain('no qualified fallback');
    expect(job2.writerRestarts ?? []).toEqual([]); expect(f.state.mutations).toEqual([]);
});

test('ownership and prior effects are revalidated after candidate and provider reads',async () => {
    const {f,job,work,link} = refusedWriter(); link();
    let observations = 0;
    f.engine.implementationOwnership = async () => {
        if (++observations === 2) f.store.putEffect({id:'race',work:{projectId:f.store.project.id,kind:'delivery',id:job.id},attemptId:work.id,
            operation:'git-push',target:job.branch,authorization:'office-harness',payload:{},expectedState:{},status:'dispatching',
            createdAt:work.startedAt,dispatchedAt:work.startedAt,verifiedAt:'',receipt:null,error:'',elapsedMs:null});
        return {complete:true,fresh:true,ownership:{status:'clear'}};
    };
    await restartStoppedWriters(f.delivery);
    expect(observations).toBe(2); expect(job.pr).toBe(0); expect(job.quotaAdoption).toBeUndefined();
    expect(f.state.mutations).toEqual([]);
});

test.each(['eligible','unavailable','concurrent dirty checkout','new linked PR'])('a proven refusal spends one restart only on an unchanged eligible checkout (%s)',async scenario => {
    const {f,job,work,link} = refusedWriter();
    const prior = LOCAL_BINDINGS.delivery;
    try {
        LOCAL_BINDINGS.delivery = {...prior,quotaRoutes:[{role:'developer',provider:'codex',model:'gpt-6-astra',effort:'high',stage:'implement'}]};
        const ledger = new QuotaObservations(f.store.db); ledger.record(work.quotaRefusal!);
        f.engine.agents.quota = new QuotaRouting(ledger,async () => ({key:work.quotaRefusal!.account,projects:f.root}));
        const acceptedHead = job.head;
        const {answer,git} = salvageGit({head:acceptedHead,branch:job.branch}), original = f.delivery.execute;
        f.delivery.execute = async (program,args,opts) => {
            if (program === 'codex') {
                if (scenario === 'unavailable') throw new Error('Missing Codex CLI');
                if (args[0] === 'login') return 'Logged in';
                if (args[0] === 'mcp') {
                    if (scenario === 'new linked PR' && f.state.prs.length === 0) link();
                    return '[]';
                }
                throw new Error('Unexpected model invocation');
            }
            if (scenario === 'concurrent dirty checkout' && program === 'git' && args[0] === 'status' && args.includes('--untracked-files=all')) return '?? new-human-work';
            return answer(program,args) ?? original(program,args,opts);
        };
        await restartStoppedWriters(f.delivery);
        if (scenario === 'new linked PR') {
            expect(job.writerRestartReadError).toContain('Native PR links changed before restart');
            expect(job.status).toBe('blocked'); expect(job.writerRestarts ?? []).toEqual([]);
        }
        await restartStoppedWriters(f.delivery);
        const eligible = scenario === 'eligible';
        expect(job.writerRestarts?.length ?? 0).toBe(eligible ? 1 : 0);
        expect(job.status).toBe(eligible || scenario === 'new linked PR' ? 'queued' : 'blocked');
        if (eligible) expect(job.writerRestarts![0]).toMatchObject({workId:work.id,accepted:job.head,abandoned:job.head,ref:''});
        else if (scenario === 'new linked PR') expect(job).toMatchObject({stage:'prepare-pr',quotaAdoption:{worker:work.id,pr:200}});
        else expect(job.writerRestartReadError).toContain(scenario === 'unavailable' ? 'fallback is unavailable' : 'checkout or its salvage ref changed');
        // The salvage fake also logs its read-only accepted-commit probe as a synchronization point.
        expect(git.writes.filter(args => args !== 'cat-file -e ' + acceptedHead + '^{commit}')).toEqual([]);
        expect(f.state.mutations).toEqual([]);
    } finally { if (prior) LOCAL_BINDINGS.delivery=prior; else delete LOCAL_BINDINGS.delivery; }
});
