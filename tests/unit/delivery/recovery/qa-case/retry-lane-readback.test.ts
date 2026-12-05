import { officeTime } from '../../../../../src/contracts/office-time';
import { afterEach, expect, test } from 'vitest';
import { enqueueCaseReadback } from '../../../../../server/delivery/recovery/qa-case/selection';
import { readerStage } from '../../../../../server/delivery/recovery/qa-case/reader';
import { workKey } from '../../../../../src/shared';
import { attestationFixture } from './fixture';

type Fixture = ReturnType<typeof attestationFixture>;
const opened: Fixture[] = [];
function fixture() { const f = attestationFixture(); opened.push(f); return f; }
afterEach(() => { for (const f of opened.splice(0)) f.close(); });

async function stoppedBeforeReader(f: Fixture) {
    f.state.board.projectedName = 'Blocked';
    const first = await f.run();
    expect(first.detail).toBe('Error: Current authorized board lane required');
    expect(first.status).toBe('blocked');
    expect(f.job.qaCaseReadback).toBeUndefined();
    expect(f.state.calls).toBe(0);
    return first;
}
const submit = (f: Fixture) => enqueueCaseReadback(f.store, f.job.key, 'original', f.selection);

test.each(['Block','Blocked'])('resolves the project’s exact %s option',async name=>{
    const f = fixture(); f.state.board.name = name; f.state.board.projectedName = name;
    expect((await f.run()).status).toBe('completed');
    expect(f.job.qaCaseReadback?.verdict).toBe('confirmed');
});

test('a restarted pre-worker lane refusal reuses the request, claim history, case verdicts and artifacts', async()=>{
    const f = fixture(), original = structuredClone(f.job.steps), attempts = structuredClone(f.job.repairCycle);
    const first = await stoppedBeforeReader(f);
    const claimKey = workKey({projectId:f.store.project.id,kind:'reconciliation',id:first.id});
    const claims = () => f.store.db.prepare('SELECT id,body FROM work_claims WHERE work_key=? ORDER BY rowid').all(claimKey);
    const oldClaim = claims();
    f.reopen(); f.state.board.name = 'Blocked';
    expect(submit(f).id).toBe(first.id); expect(submit(f).id).toBe(first.id);
    const settled = await f.run();
    expect(settled.id).toBe(first.id); expect(settled.status,settled.detail).toBe('completed');
    expect(f.state.calls).toBe(1); expect(f.job.steps.slice(0,2)).toEqual(original);
    expect(f.job.steps.at(-1)?.result).toEqual(original.at(-1)?.result); expect(f.job.repairCycle).toEqual(attempts);
    expect(f.store.state.coordination!.requests!.filter(r=>r.head==='original')).toHaveLength(1);
    expect(claims().slice(0,1)).toEqual(oldClaim);
    expect(f.store.state.events.find(e=>e.kind==='qa-case-lane-retry')?.message).toContain(officeTime(first.stop!.at, 'second'));
    f.reopen(); expect((await f.run()).id).toBe(first.id); expect(f.state.calls).toBe(1);
});

test('a reserved reader with the historical Block fingerprint settles after restart',async()=>{
    const f=fixture();
    f.state.legacyPacket=true; f.state.interrupt=true;
    const first=await f.run();
    expect(first.detail).toContain('interrupted after reservation');
    expect(f.state.calls).toBe(1);
    // Prior releases could leave a blocked pre-reader request beside the later reserved one.
    const historical={...structuredClone(first),id:'older-lane-refusal',detail:'Error: Current authorized board lane required'};
    f.store.state.coordination!.requests!.unshift(historical);
    f.store.save();
    f.reopen(); f.state.interrupt=false;
    expect((await f.run()).status).toBe('completed');
    expect(f.job.qaCaseReadback?.request).toBe(first.id);
    expect(f.store.state.coordination!.requests!.find(r=>r.id===historical.id)).toEqual(historical);
    expect(f.state.calls).toBe(1);
});

test.each(['option','project','field','item','ambiguous','current option','revision','human move'])('refuses %s drift',async kind=>{
    const f=fixture(), board=f.state.board;
    if(kind==='option')board.option='another';
    if(kind==='project')board.project='other-project';
    if(kind==='field')board.field='other-field';
    if(kind==='item')board.item='other-item';
    if(kind==='ambiguous')board.ambiguous=true;
    if(kind==='current option')board.currentOption='another';
    if(kind==='revision')f.state.revisionAt='2026-11-25T10:00:00Z';
    if(kind==='human move')f.job.stoppedCard!.humanMoved=true;
    expect((await f.run()).status).toBe('blocked'); expect(f.state.calls).toBe(0);
});

test.each(['changed selection','sibling','wrong stop','missing claim','active claim','prior worker','request effect'])('rejects %s on pre-worker retry and retains the stopped request',async kind=>{
    const f=fixture(), first=await stoppedBeforeReader(f), ref={projectId:f.store.project.id,kind:'reconciliation' as const,id:first.id};
    if(kind==='changed selection') f.selection.reportSha256='d'.repeat(64);
    if(kind==='sibling') f.store.state.coordination!.requests!.push({...structuredClone(first),id:'sibling'});
    if(kind==='wrong stop') first.stop!.kind='authority';
    if(kind==='missing claim') f.store.db.prepare('DELETE FROM work_claims WHERE work_key=?').run(workKey(ref));
    if(kind==='active claim') f.store.claimWork(ref,'other',first.action,'delivery');
    if(kind==='prior worker') f.store.state.workLog!.push({...f.store.state.workLog![0],id:'prior-reader',stage:readerStage});
    if(kind==='request effect') f.store.putEffect({id:'uncertain',work:ref,attemptId:first.id,operation:'write',status:'uncertain'} as never);
    expect(()=>submit(f)).toThrow();
    expect(f.store.state.coordination!.requests!.find(r=>r.id===first.id)?.status).toBe('blocked');expect(f.state.calls).toBe(0);
});

test('an unrelated transient failure keeps the ordinary fresh-request retry',async()=>{
    const f=fixture();
    f.state.providerUnavailable=true;
    const original=await f.run();
    expect(original.detail).toBe('Error: Synthetic provider outage');
    expect(f.job.qaCaseReadback).toBeUndefined();
    f.reopen(); f.state.providerUnavailable=false;
    const next=await f.run();
    expect(next.status,next.detail).toBe('completed');
    expect(next.id).not.toBe(original.id);
    expect(f.store.state.coordination!.requests!.find(r=>r.id===original.id)?.status).toBe('blocked');
    expect(f.state.calls).toBe(1);
});
