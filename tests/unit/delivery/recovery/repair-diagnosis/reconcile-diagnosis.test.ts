import { afterEach, expect, test } from 'vitest';
import { appendFileSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { scheduleStoppedCards, waitingForCard } from '../../../../../server/delivery/stopped-card/schedule';
import { diagnosisFixture } from './fixture';

const fixtures: ReturnType<typeof diagnosisFixture>[] = [];
function start() {
    const value = diagnosisFixture();
    fixtures.push(value);
    return value;
}
afterEach(() => { for (const f of fixtures.splice(0)) f.close(); });

test('a fresh independent read-back retains all findings and hands the original parked job to its ordinary scheduler', async () => {
    const f = start(), original = structuredClone(f.job.steps);
    f.job.stoppedCard = { id:'card', stage:'review', reason:f.job.detail, repository:f.store.project.repository,
        stop:'original',phase:'commented' };
    let concurrentRequest = '';
    f.state.afterReader = () => { concurrentRequest = f.request().id; };
    const req = await f.run();
    expect(concurrentRequest).toBe(req.id);
    expect(req.status, req.detail).toBe('completed');
    expect(f.job).toMatchObject({stage:'update-base',status:'queued',repairCycle:{owner:'developer',attempts:3,
        findingAttempts:{one:3,two:3},pendingFindingIds:['one','two'],approachRevision:1}});
    expect(f.job.steps).toEqual(original);
    expect(f.job.diagnosisReadback).toMatchObject({reader:'reader',verdict:'confirmed',original:'diagnosis'});
    expect(waitingForCard(f.job)).toBe(true);
    scheduleStoppedCards(f.store);
    expect(f.store.state.coordination!.requests!.filter(r=>r.action==='reconcile-stopped-card')).toHaveLength(1);
    f.reopen();
    expect(f.request().id).toBe(req.id);
    expect(f.state.calls).toBe(1);
});

test('after persisted interruption, a completed assessment is read back once without another reader or repair window', async () => {
    const f=start();
    f.state.stopAfterReader=true;
    const first=await f.run();
    expect(first.status,first.detail).toBe('blocked');
    expect(f.job.repairCycle?.attempts).toBe(2);
    f.reopen();
    f.state.stopAfterReader=false;
    const recovered=await f.run();
    expect(recovered.status,recovered.detail).toBe('completed');
    expect(f.state.calls).toBe(1);
    expect(f.job.repairCycle?.attempts).toBe(3);
});

test('a fresh rejection and a reserved reader with a missing execution receipt both stay stopped on repeat',async()=>{
    const f=start();f.state.reject=true;
    expect((await f.run()).status).toBe('blocked');
    expect(f.job.diagnosisReadback?.verdict).toBe('blocked');
    expect((await f.run()).status).toBe('blocked');
    expect(f.job.repairCycle?.attempts).toBe(2);
    expect(f.state.calls).toBe(1);
    const missing=start();missing.state.stopAfterReader=true;
    await missing.run();missing.reopen();
    rmSync(resolve(missing.root,'sessions/reader/execution-completion.json'));
    expect((await missing.run()).status).toBe('blocked');
    expect(missing.state.calls).toBe(1);
});

test.each(['head','published','owner','selected','advisory','assignment','receipt','completion','evidence'] as const)(
    'refuses %s changes before a new reader',async change=>{
        const f=start(), last=f.job.steps.at(-1)!.result;
        if(change==='head')f.state.head='f'.repeat(40);
        if(change==='published')f.state.remote='\n'+f.job.head+'\trefs/heads/'+f.job.branch;
        if(change==='owner')f.state.owner='elsewhere';
        if(change==='selected')last.resolution!.findingIds.pop();
        if(change==='advisory')last.findings.pop();
        if(change==='assignment')f.store.state.workLog![1].claimId='elsewhere';
        if(change==='receipt')last.receipts.push({id:'uncertain',action:'push',target:'origin',verified:false,uncertain:true,detail:''});
        if(change==='completion')rmSync(resolve(f.root,'sessions/diagnosis/execution-completion.json'));
        if(change==='evidence')rmSync(f.logfile);
        const req=await f.run();
        expect(req.status,req.detail).toBe('blocked');
        expect(f.state.calls).toBe(0);
        expect(f.job.repairCycle?.attempts).toBe(2);
    }
);
test.each(['human','artifact','ref','hold'] as const)('holds %s drift while independent read-back runs',async(change)=>{
    const f=start();
    f.state.afterReader=()=>{
        if(change==='artifact')appendFileSync(f.logfile,'later');
        if(change==='ref')f.state.target='d'.repeat(40);
        if(change==='hold')f.store.state.paused=true;
        if(change==='human'){
            const m={id:'question',requestId:'question',from:'human',to:'pm',ticket:f.job.key,status:'answered',error:'',body:'scope changed',receipts:[]};
            f.store.state.messages.push(m as any,{...m,id:'answer',from:'pm'} as any);
            f.store.state.projectNotes.push({id:'note',requestId:m.id,ticket:f.job.key,summary:'new scope',detail:'requires different evidence',createdAt:'later'} as any);
        }
    };
    const req=await f.run();
    expect(['blocked','interrupted']).toContain(req.status);
    expect(f.job.repairCycle?.attempts).toBe(2);
    expect(f.state.calls).toBe(1);
});

test('an unresolved original writer holds diagnosis before another model call', async () => {
    const f = start();
    f.store.state.workLog!.push({ ...f.store.state.workLog![0], id:'incomplete-writer', role:'developer',
        stage:'github-update-base', status:'interrupted', sessionId:'prior-writer', executionStatus:undefined });
    const req = await f.run();
    expect(req.status).toBe('blocked');
    expect(f.job.repairCycle?.attempts).toBe(2);
    expect(f.state.calls).toBe(0);
});

test.each(['checkout','assignment','reader row','prepared intent'] as const)('catches a changed %s during final read-back', async change => {
    const f = start();
    const prepared = () => f.store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)').run('prior-intent',
        'brain:delivery:'+f.job.id,'prepared',JSON.stringify({id:'prior-intent',status:'prepared',operation:'git-push'}));
    let finalListRead = false;
    f.state.finalPRRead = () => {
        finalListRead = true;
        if (change === 'checkout') f.state.head = 'c'.repeat(40);
        if (change === 'reader row') f.store.state.workLog = f.store.state.workLog!.filter(w=>w.id!=='reader');
        if (change === 'assignment') {
            const path = resolve(f.root,'sessions/reader/assignment.json'), value = JSON.parse(readFileSync(path,'utf8'));
            value.work.id = 'a-different-reconciliation';
            writeFileSync(path,JSON.stringify(value));
        }
    };
    f.state.finalStatus = () => { if(finalListRead && change === 'prepared intent') prepared(); };
    const req = await f.run();
    expect(finalListRead).toBe(true);
    expect(req.status).toBe('blocked');
    expect(f.job.repairCycle?.attempts).toBe(2);
    expect(f.job.diagnosisReadback?.verdict).toBeUndefined();
    expect(f.state.calls).toBe(1);
});
