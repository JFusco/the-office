import { afterEach, expect, test } from 'vitest';
import { readFileSync, renameSync, symlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { attestationFixture } from './fixture';
import { officeQAEvidenceGap } from '../../../../../server/qa/report-evidence';
import { enqueueCaseReadback } from '../../../../../server/delivery/recovery/qa-case/selection';

const fixtures: ReturnType<typeof attestationFixture>[] = [];
function setup(amend?: Parameters<typeof attestationFixture>[0]) {
    const fixture = attestationFixture(amend); fixtures.push(fixture); return fixture;
}
afterEach(() => { while (fixtures.length) fixtures.pop()!.close(); });

test('adopts the original nine verdicts atomically through the scheduled read-back; the ordinary raw QA gate still refuses', async () => {
    const f=setup(), original=structuredClone(f.job.steps), report=readFileSync(resolve(f.dir,'report.json'));
    const raw=() => officeQAEvidenceGap(f.result,{key:f.job.key,head:f.job.head,stage:'github-validate',approach:f.job.approach},resolve(f.root,'ticket-work','job'));
    expect(raw()).toBe('Each QA case needs saved current-head evidence');
    const request=await f.run();
    expect(request.status,request.detail).toBe('completed');
    expect(f.job.qaCaseReadback).toMatchObject({verdict:'confirmed',original:'original',reader:'reader'});
    expect(f.job.stage).toBe('draft');
    expect(f.job.steps.slice(0,2)).toEqual(original);
    expect(f.job.steps.at(-1)).toMatchObject({stage:'validate',workerId:'original',result:f.result});
    expect(f.job.steps.at(-1)?.result.qa?.cases).toHaveLength(9);
    expect(f.job.repairCycle?.attempts).toBe(2);
    expect(f.job.repairCycle?.findingAttempts).toEqual({original:2});
    expect(readFileSync(resolve(f.dir,'report.json'))).toEqual(report);expect(raw()).toBeTruthy();
    f.reopen();expect((await f.run()).id).toBe(request.id);expect(f.state.calls).toBe(1);
});

test.each([true,false])('persisted reservation settles only the already-completed reader (completed %s)', async completed => {
    const f=setup();f.state.interrupt=true;f.state.skipReader=!completed;
    const first=await f.run();expect(first.status).toBe('blocked');
    f.reopen();f.state.interrupt=false;
    const resumed=await f.run();
    expect(resumed.id).toBe(first.id);
    expect(f.store.state.coordination!.requests!.filter(r=>r.action==='reconcile-validation')).toHaveLength(1);
    expect(resumed.status,resumed.detail).toBe(completed?'completed':'blocked');expect(f.state.calls).toBe(1);
    expect(f.job.stage).toBe(completed?'draft':'validate');
});
test('a negative Riley assessment completes the read-back and holds the original job across restart and repeat',async()=>{
    const f=setup();f.state.reject=true;
    const request=await f.run();expect(request.status,request.detail).toBe('completed');
    f.reopen();expect((await f.run()).id).toBe(request.id);expect(f.state.calls).toBe(1);
    expect(f.job.qaCaseReadback?.verdict).toBe('blocked');expect(f.job.status).toBe('blocked');expect(f.job.steps).toHaveLength(2);
});
test.each(['parent','candidate','human','wrong claim','report','content','duplicate','symlink','uncertain','card'])('holds on %s before any reader',async mode=>{
    const f=setup(), evidence=resolve(f.dir,'one.txt');
    if(mode==='parent')f.state.parent='c'.repeat(40);
    if(mode==='candidate')f.state.head='d'.repeat(40);
    if(mode==='human')f.job.qaGateRefusal!.inputSha256='e'.repeat(64);
    if(mode==='wrong claim')f.store.state.workLog![0].claimId='other';
    if(mode==='report')writeFileSync(resolve(f.dir,'report.json'),'{}');
    if(mode==='content')writeFileSync(evidence,'changed');
    if(mode==='duplicate')f.selection.checks[1]=f.selection.checks[0];
    if(mode==='symlink'){renameSync(evidence,evidence+'.other');symlinkSync(evidence+'.other',evidence);}
    if(mode==='uncertain')f.job.steps[0].result.receipts.push({id:'x',verified:false,uncertain:true,action:'write',target:'fixture',detail:''});
    if(mode==='card')f.state.revisionAt='2026-11-23T01:00:00Z';
    if(mode==='duplicate')await expect(f.run()).rejects.toThrow('distinct');else expect((await f.run()).status).toBe('blocked');
    expect(f.state.calls).toBe(0);expect(f.job.stage).toBe('validate');
});
test.each(['bytes','inode','scope','card','reader','receipt'])('refuses post-reader %s drift',async mode=>{
    const f=setup();f.state.after=()=>{
        if(mode==='bytes')writeFileSync(resolve(f.dir,'comparison.txt'),'changed comparison');
        if(mode==='inode'){const path=resolve(f.dir,'one.txt');renameSync(path,path+'.old');writeFileSync(path,readFileSync(path+'.old'));}
        if(mode==='scope')f.state.owner='other';
        if(mode==='card')f.state.revisionAt='2026-11-24T01:00:00Z';
        if(mode==='reader')f.store.state.workLog!.at(-1)!.claimId='other';
        if(mode==='receipt')f.job.steps[1].result.receipts.push({id:'late',action:'write',verified:false,uncertain:true,target:'x',detail:''});
    };
    expect((await f.run()).status).toBe('blocked');expect(f.state.calls).toBe(1);
    expect(f.job.steps).toHaveLength(2);expect(f.job.status).toBe('blocked');
});
test('a repeat cannot replace the selected inspection hashes',async()=>{
    const f=setup();await f.run();
    expect(()=>enqueueCaseReadback(f.store,f.job.key,'original',{...f.selection,reportSha256:'0'.repeat(64)})).toThrow('changed');
});

test.each(['only one check','control also used elsewhere','second defect','another parent reference','duplicate path','unresolved finding'])('rejects an authentic original report with %s',async mode=>{
    const f=setup(result=>{
        const cases=result.qa!.cases;
        if(mode==='only one check')cases[4].evidenceIds.pop();
        if(mode==='control also used elsewhere')cases[5].evidenceIds.push('comparison');
        if(mode==='second defect')cases[7].status='not-tested';
        if(mode==='another parent reference')result.evidence[1].commit=result.evidence[0].commit;
        if(mode==='duplicate path')result.evidence[1].path=result.evidence[2].path;
        if(mode==='unresolved finding')result.findings.push({id:'new',summary:'new',expected:'pass',actual:'fail',attempts:0,status:'open'});
    });
    expect((await f.run()).status).toBe('blocked');expect(f.state.calls).toBe(0);
});
