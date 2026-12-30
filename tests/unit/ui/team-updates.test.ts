import {liveTiming} from '../../../src/timing/live-timing';
import {afterEach,expect,test} from 'vitest';
import {ticketUpdates,deliveryChanges} from '../../../src/work/TeamUpdates';
import {deliveryRepairProjection} from '../../../src/work/delivery-repair-projection';
import {officeTime} from '../../../src/contracts/office-time';
import {scheduledWork} from '../../../server/scheduling/scheduled-work';
import {initialSnapshot} from '../../../server/store/store';
import {coordination} from '../../../server/scheduling/coordination';
import {deliveryTeamQueue} from '../../../server/scheduling/delivery-team-queue';
import type {WorkTime} from '../../../src/shared';
import {cleanupFakes,fakeGitHub} from '../delivery/support/fake-github';
afterEach(cleanupFakes);
const snapshot=(jobs:any[])=>({project:{id:'brain'},tickets:[{key:'GH-263',summary:'SQLite guidance'}],agents:[],workLog:[],coordination:{listener:{reviews:[]},jobs}} as any);
const job={id:'j',key:'GH-263',status:'working',stage:'closeout',pr:269,detail:'Queued for review',updatedAt:'2026-10-28T18:35:00Z',steps:[]};
const repairCycle={owner:'developer' as const,findingAttempts:{F1:1},attempts:1,pendingFindingIds:['F1'],sourceStage:'lead-pr',sourceHead:'a'.repeat(40),phase:'review' as const};
test('completed source repair yields merge approval to the human and returns to ordinary scheduling priority',()=>{
 const head=repairCycle.sourceHead;
 const candidate={...job,head,reviewContext:{head},steps:[{stage:"lead-pr",result:{outcome:"passed",commit:head,findings:[]}}],admission:{kind:'manual',projectId:'brain',jobId:job.id,key:job.key,reference:'isolated-original:'+job.id,at:job.updatedAt},status:'watching',stage:'lead-pr',mergeApprovalRequired:true,repairReason:'source',repairCycle:{...repairCycle,phase:'verify',pendingFindingIds:[]}};
 const row=ticketUpdates(snapshot([candidate]))[0];
 expect(row.next).toBe('You: approve this exact reviewed head.'); expect(row.next).not.toContain('Alex');
 expect(deliveryRepairProjection(candidate as any)).toBeUndefined();
 const store={project:{id:'brain',provider:'github'},state:{...initialSnapshot(),coordination:{...coordination(),jobs:[candidate]}},activeClaims:()=>[],clock:{now:()=>new Date(job.updatedAt)}};
 const scheduled=scheduledWork({store,engine:{},conversations:{}} as any,new Map([['brain',store]]) as any);
 expect(scheduled.find(item=>item.work.kind==='delivery'&&item.work.id===candidate.id)?.rank).toBe(3);
});
test('blocked repair review reports the stopped delivery while diagnosis retains its actual next owner',()=>{
 const candidate={...job,status:'blocked',stage:'review',repairCycle};
 expect(ticketUpdates(snapshot([candidate]))[0]).toMatchObject({status:'blocked',next:'Next owner: Morgan'});
 const diagnosed={...candidate,repairCycle:{...repairCycle,phase:'diagnosis'}};
 expect(ticketUpdates(snapshot([diagnosed]))[0].next).toContain('Morgan owns the diagnosed restriction');
});
test.each(['ci','parent','readiness'])('active repair projection preserves the %s dependency next action',dependency=>{
 const candidate={...job,status:'queued',stage:'review',repairCycle,...(dependency==='ci'?{ciFollowupKey:'GH-264'}:dependency==='parent'?{dependsOnPR:270}:{status:'watching',mergeApprovalRequired:true})};
 const next=ticketUpdates(snapshot([candidate]))[0].next;
 expect(next).toContain(dependency==='ci'?'The team owns GH-264':dependency==='parent'?'Waiting for parent PR #270':'Next needed: Morgan reads the current PR requirements and assigns the remaining work.');
 expect(next).not.toContain('Delivery owner: Alex');
});
test.each(['draft','lead-pr','merge','closeout'])('repair ownership projection ends before %s',stage=>{
 expect(deliveryRepairProjection({...job,stage,repairCycle} as any)).toBeUndefined();
});
test('active closeout stays above newer queued work and names its actual next step',()=>{
 const s=snapshot([job,{...job,id:'q',key:'GH-264',status:'queued',stage:'lead-pr',updatedAt:'2026-10-28T19:00:00Z'}]);
 s.events=[{ticket:'GH-263',kind:'github-delivery-stage',message:'GH-263 · closeout',at:'2026-10-28T19:01:00Z'}];
 const first=ticketUpdates(s)[0];expect(first.at).toBe('2026-10-28T19:01:00Z');expect(first.key).toBe('GH-263');expect(first.phase).toBe('Closing out merged work');expect(first.summary).not.toContain('Queued');expect(first.next).toContain('board closeout');
});
test('queued writer recovery shows the wait, its reason and Alex’s recorded recheck',()=>{
 const queued={...job,status:'queued',stage:'implement',detail:'Implementation queued.'};
 const s=snapshot([queued]);
 const recheck='Office rechecks the writer route at 2026-12-03T03:00:00.000Z.';
 s.teamQueue=[{project:'brain',job:queued,writerRecovery:{phase:'Queued · waiting for an eligible writer',
  detail:'Blocked: No qualified writer route. No qualified writer route. '+recheck,owner:'Alex',next:recheck,queuedWait:true}}];
 const {phase,summary,next}=ticketUpdates(s)[0];
 expect([phase,summary,next]).toEqual(['Queued · waiting for an eligible writer','No qualified writer route.','Next: Alex · '+recheck]);
});
test('status notifications ignore tool chatter but announce handoffs, merge observation and completion',()=>{
 const before=snapshot([job]);const progress=snapshot([{...job,detail:'Inspecting files',updatedAt:'later'}]);expect(deliveryChanges(before,progress)).toEqual([]);
 expect(deliveryChanges(before,snapshot([{...job,status:'completed'}]))[0]).toContain('Delivery complete');
 expect(deliveryChanges(snapshot([{...job,stage:'merge'}]),snapshot([{...job,status:'watching',stage:'merge',mergeCommit:'abc'}]))[0]).toContain('PR merged; watching Actions');
 const switched=snapshot([{...job,status:'completed'}]);switched.project.id='cec';expect(deliveryChanges(before,switched)).toEqual([]);
});

test('Team Updates announces delivery work when the claimed worker accepts',()=>{
 const {store,candidate}=fakeGitHub();
 const queued=candidate({status:'queued',stage:'validate'});
 const read=()=>({
  ...store.state, project:store.project, coordination:{...store.state.coordination!,jobs:[{...queued}]},
  teamQueue:deliveryTeamQueue(store,[]),
 });
 const before=read();
 const claim=store.claimWork({projectId:store.project.id,kind:'delivery',id:queued.id},'scheduler',queued.stage)!;
 queued.status='working';
 const claimed=read();
 expect(claimed.teamQueue[0].progress?.state).toBe('queued');
 expect(deliveryChanges(before,claimed)).toEqual([]);
 store.state.workLog=[{id:'worker',ticket:queued.key,claimId:claim.id,requestId:queued.id,
  stage:'github-validate',role:'qa',lane:'delivery',status:'running',startedAt:claim.claimedAt,endedAt:''} as WorkTime];
 const accepted=read();
 expect(accepted.teamQueue[0].progress).toMatchObject({state:'working',workerId:'worker'});
 expect(deliveryChanges(claimed,accepted)).toEqual([expect.stringContaining(accepted.teamQueue[0].progress!.phase)]);
 expect(deliveryChanges(accepted,read())).toEqual([]);
});

test('Team Updates waits for projected verification before claiming delivery closeout',()=>{
 const before=snapshot([job]);
 const finished={...job,status:'completed',detail:'The issue and board closeout were verified.'};
 const historical=snapshot([finished]);
 const unverified={visit:'closeout',state:'blocked',phase:'Stopped · completion unverified',owner:'Morgan',next:'Verify the final closeout evidence.'};
 const saved=(progress:typeof unverified)=>({...historical,teamQueue:[
  {project:'other',job:finished,progress:{...progress,state:'passed'}},
  {project:'brain',job:{...finished,id:'other'},progress:{...progress,state:'passed'}},
  {project:'brain',job:finished,progress},
 ]});
 const blocked=saved(unverified);
 expect(ticketUpdates(blocked)[0]).toMatchObject({status:'blocked',phase:unverified.phase,summary:'',next:expect.stringContaining(unverified.next)});
 const stopped=deliveryChanges(before,blocked);
 expect(stopped).toHaveLength(1);
 expect(stopped[0]).toContain(unverified.phase);
 expect(stopped[0]).not.toMatch(/Delivery complete|closeout verified/);
 const passed=saved({...unverified,state:'passed',phase:'Finished · closeout verified',owner:'',next:''});
 expect(ticketUpdates(passed)[0]).toMatchObject({status:'completed',phase:'Finished · closeout verified'});
 expect(deliveryChanges(blocked,passed)[0]).toContain('issue and board closeout verified');
 expect(deliveryChanges(passed,passed)).toEqual([]);
 expect(ticketUpdates(historical)[0]).toMatchObject({status:'completed',phase:'Delivery complete'});
 expect(deliveryChanges(before,historical)[0]).toContain('Delivery complete');
});

test('a finished review with conflicts is waiting for repair, never presented as active review',()=>{
 const s=snapshot([{...job,status:'watching',stage:'lead-pr',pr:272,detail:'PR observation unavailable: read timed out',steps:[{stage:'lead-pr',result:{summary:'Review finished',blocker:'PR #272 has conflicts and remains draft.',findings:[{id:'merge-conflicts',status:'open'},{id:'draft-blocks-merge',status:'open'}]}}]}]);
 const r=ticketUpdates(s)[0];expect(r.status).toBe('waiting');expect(r.phase).toBe('Blocked · PR conflicts');expect(r.summary).toContain('conflicts');expect(r.next).toContain('Alex');expect(r.next).toContain('selected checks');expect(r.phase).not.toContain('Checking');
});
test('a denied policy read names the stopped review, blocker and next team owner',()=>{
 const s=snapshot([{...job,status:'watching',stage:'lead-pr',steps:[{stage:'lead-pr',result:{outcome:'blocked',summary:'Sam finished reviewing',blocker:'GitHub protection inspection returned HTTP 403',findings:[{id:'provider-protection-permission',summary:'Permission denied',status:'open'}]}}]}]);
 expect(ticketUpdates(s)[0]).toMatchObject({status:'blocked',phase:'Blocked · GitHub policy inspection'});expect(ticketUpdates(s)[0].next).toContain('Morgan and Ellis');expect(ticketUpdates(s)[0].summary).toContain('403');
});

test('blocked delivery names its actual running reconciliation worker and shared-clock seconds',()=>{
 const s=snapshot([{...job,status:'blocked',stage:'review',repairCycle,detail:'Saved candidate awaits reconciliation'}]);
 s.serverTime='2026-10-30T14:00:00Z';s.azure={builds:[]};s.agents=[{id:'lead',activity:'working',ticket:job.key,task:`${job.key} · Working on your request · Inspecting project files`}];
 s.workLog=[{id:'audit',role:'lead',ticket:job.key,requestId:'actual-audit',stage:'implementation-readback',status:'running',lastHeartbeatAt:s.serverTime,elapsedMs:58000}];
 const initial=ticketUpdates(liveTiming(s,100,100,true,true))[0];
 expect(initial.status).toBe('blocked');expect(initial.workerActive).toBe(true);expect(initial.phase).toContain('Sam checks');expect(initial.summary).toContain('Sam: Checking saved implementation');expect(initial.summary).toContain('58s elapsed');expect(initial.next).toContain('Sam’s check');expect(initial.next).not.toContain('Stopped');
 expect(ticketUpdates(liveTiming(s,100,2100,true,true))[0].summary).toContain('1m 0s elapsed');
 expect(ticketUpdates(liveTiming(s,100,3100,true,true))[0].summary).toContain('1m 1s elapsed');
 s.agents[0].activity='disconnected';
 const stale=ticketUpdates(liveTiming(s,100,36100,false,true))[0];expect(stale.workerActive).toBe(false);expect(stale.summary).toContain('58s elapsed · last confirmed');
 s.workLog[0].status='completed';s.agents[0].activity='idle';
 const finished=ticketUpdates(liveTiming(s,100,45000,true,true))[0];expect(finished.summary).not.toContain('elapsed');expect(finished.workerActive).toBe(false);expect(finished.status).toBe('blocked');expect(finished.next).toBe('Next owner: Morgan');expect(s.workLog[0].elapsedMs).toBe(58000);
});

test('projected stops use the recorded owner and accepted worker only', () => {
 const next = 'No one is assigned to check where the run stopped.';
 const candidate = { ...job, stage: 'validate', status: 'blocked', stop: { kind: 'uncertain-effect' } };
 const s = snapshot([candidate]);
 const before = snapshot([{ ...candidate, status: 'working' }]);
 const progress = { state: 'blocked', owner: '', cause: 'The Office couldn’t finish checking this change', next };
 s.teamQueue = [{ project: 'brain', job: candidate, progress }];
 expect(ticketUpdates(s)[0]).toMatchObject({ summary: progress.cause, next: 'Next: ' + next });
 expect(deliveryChanges(before,s)[0]).toContain(next);
 expect(deliveryChanges(before,s)[0]).not.toContain('Morgan');

 candidate.stop.kind = 'local-qa';
 candidate.detail = 'Dependency installation failed to start before the major upgrade.';
 Object.assign(progress, { cause: undefined, next: '' });
 s.agents = [{ id: 'lead', activity: 'working', ticket: job.key, task: 'GH-263 · Inspecting project files' }];
 const audit = { id: 'audit', role: 'lead', ticket: job.key, stage: 'validation-readback', status: 'running', elapsedMs: 58000 };
 s.workLog = [audit];
 expect(ticketUpdates(s)[0]).toMatchObject({ workerActive: false, summary: candidate.detail, next: '' });
 expect(deliveryChanges(before,s)[0]).toContain(candidate.detail);
 expect(deliveryChanges(before,s)[0]).not.toMatch(/Morgan|Sam|test run/);

 const historical = snapshot([candidate]);
 expect(ticketUpdates(historical)[0]).toMatchObject({ summary: candidate.detail, next: 'Next: ' + next });
 expect(deliveryChanges(before,historical)).toEqual([expect.stringContaining('Next: ' + next)]);
 expect(deliveryChanges(before,historical)[0]).not.toContain('Morgan');
 historical.teamQueue = [{ project: 'brain', job: candidate, writerRecovery: { owner: 'Alex', next: 'Check the saved work.' } }];
 expect(ticketUpdates(historical)[0].next).toBe('Next: Alex · Check the saved work.');
 expect(deliveryChanges(before,historical)[0]).toContain('Next: Alex · Check the saved work.');

 Object.assign(progress, { state: 'working', owner: 'Sam', next: 'Await the result of the accepted assignment.', workerId: audit.id });
 s.workLog.push({ ...audit, id: 'unrelated', elapsedMs: 99000 });
 expect(ticketUpdates(s)[0]).toMatchObject({ workerActive: true, phase: expect.stringContaining('Sam checks'),
  summary: expect.stringContaining('58s elapsed') });
 expect(deliveryChanges(before,s)[0]).toContain('Sam');
});

test('a completed maintenance run keeps its outcome on Team updates and outranks older finished deliveries',()=>{
 const s=snapshot([{...job,status:'completed',updatedAt:'2026-11-05T00:56:43Z'}]);s.project.repository='JFusco/brain';
 const step=(summary:string)=>({role:'pm',stage:'brain-maintenance',at:'',result:{outcome:'passed',summary,ledger:'',blocker:'',candidates:[],receipts:[{id:'i',action:'create issue',target:'https://github.com/JFusco/brain/issues/337',verified:true,uncertain:false,detail:''}]}});
 const run={id:'r',requestedAt:'2026-11-06T22:00:00Z',startedAt:'2026-11-06T22:00:15Z',endedAt:'2026-11-06T22:40:02Z',status:'completed',weekly:false,stage:'brain-completed',error:'',steps:[step('Merged PRs #338 and #340; accepted 12 captures.')]};
 s.maintenance={runs:[run]};
 const rows=ticketUpdates(s);
 expect(rows[0]).toMatchObject({key:'GH-337',title:'Nightly maintenance',phase:'Maintenance complete',status:'completed',at:run.endedAt});
 expect(rows[0].summary).toContain('accepted 12 captures');
 s.maintenance={runs:[{...run,stage:'skipped: completed'}]};
 expect(ticketUpdates(s).some(r=>r.key==='GH-337')).toBe(false);
 s.maintenance={runs:[{...run,status:'blocked',stage:'brain-maintenance',steps:[step('Hosted checks failed.')]}]};
 expect(ticketUpdates(s)[0]).toMatchObject({key:'GH-337',phase:'Maintenance stopped',status:'blocked'});
});
test('a stopped maintenance run names the Office’s pending read-back, else Morgan, and keeps its whole explanation',()=>{
 const s=snapshot([]);s.project.repository='JFusco/brain';
 const cause='Hosted checks failed for PR #338 because '+'the catalog read returned an incomplete page '.repeat(6).trim()+'.';
 const savedSummary=cause.replace('PR #338','[PR #338](https://github.com/JFusco/brain/pull/338)')
  +'\nTwo sources were skipped. Evidence is in https://github.com/JFusco/brain/actions/runs/1.';
 const summary=cause+' Two sources were skipped. Evidence is in linked record.';
 const run:any={id:'r',requestedAt:'',startedAt:'',endedAt:'2026-11-06T22:40:02Z',status:'blocked',weekly:false,stage:'brain-maintenance',error:'',
  steps:[{role:'pm',stage:'brain-maintenance',at:'',result:{outcome:'blocked',summary:savedSummary,ledger:'',blocker:'',candidates:[],receipts:[{id:'i',action:'create issue',target:'https://github.com/JFusco/brain/issues/337',verified:true,uncertain:false,detail:''}]}}]};
 s.maintenance={runs:[run]};
 const row=()=>ticketUpdates(s).find(r=>r.key==='GH-337')!;
 expect(row()).toMatchObject({phase:'Maintenance stopped',next:'Next needed: Check the saved results and any attempted changes before restarting maintenance.'});
 expect(row().summary.length).toBeGreaterThan(240);
 expect(row().summary).toBe(summary);
 // A later line that is only an identifier adds nothing, never "No update yet.".
 run.steps[0].result.summary=savedSummary+'\n3f2504e0-4f89-11d3-9a0c-0305e82c3301';
 expect(row().summary).toBe(summary);
 run.steps[0].result.summary=savedSummary;
 const nextAt='2099-01-01T00:00:00.000Z';
 const action=`The Office checks the original run at ${officeTime(nextAt,'second')} (attempt 3/3). No approval needed.`;
 run.readbackRetry={attempts:2,nextAt,history:[],exhausted:false};
 run.steps[0].result.summary+='\nNext: '+action;
 expect(row()).toMatchObject({phase:'Maintenance check pending',status:'queued',summary,next:'Next: '+action});
 run.steps[0].result.summary=savedSummary;
 run.readbackRetry.nextAt='2026-11-06T22:41:00.000Z';
 expect(row().next).toBe('Next: The Office checks the original run on its next pass (attempt 3/3). No approval needed.');

 const readback={stage:'maintenance-readback',requestId:run.id,status:'running'};
 s.workLog=[readback];
 run.readbackRetry={...run.readbackRetry,nextAt};
 expect(row().next).toBe('Next: The Office is checking the original maintenance run.');
 readback.status='interrupted';
 run.readbackRetry.attempts=3;
 expect(row().next).toBe(`Next: The Office checks the original run at ${officeTime(nextAt,'second')}. No approval needed.`);
 run.readbackRetry.nextAt='2026-11-06T22:41:00.000Z';
 expect(row().next).toBe('Next: The Office checks the original run on its next pass. No approval needed.');
 run.readbackRetry.exhausted=true;
 expect(row().next).toContain('Check the saved results');
 // A running run keeps its short summary: only a stop shows the whole explanation.
 run.status='working';
 expect(row().summary.length).toBeLessThanOrEqual(240);
});
test('a later checkpoint read-back step keeps the Brain outcome row; CMS completions stay hidden',()=>{
 const s=snapshot([]);s.project.repository='JFusco/brain';
 const receipt=(target:string)=>({id:'i',action:'a',target,verified:true,uncertain:false,detail:''});
 const step=(stage:string,summary:string,target:string)=>({role:'pm',stage,at:'',result:{outcome:'passed',summary,ledger:'',blocker:'',candidates:[],receipts:[receipt(target)]}});
 const run={id:'r',requestedAt:'',startedAt:'',endedAt:'2026-11-06T22:40:02Z',status:'completed',weekly:false,stage:'brain-completed',error:'',steps:[step('brain-maintenance','Accepted 12 captures.','https://github.com/JFusco/brain/issues/337'),step('checkpoint-completion-readback','Checkpoint reconciled.','r')]};
 s.maintenance={runs:[run]};
 expect(ticketUpdates(s)[0]).toMatchObject({key:'GH-337',summary:'Accepted 12 captures.'});
 s.maintenance={runs:[{...run,stage:'complete',steps:[step('draft-pr','CMS done.','https://github.com/JFusco/brain/issues/5')]}]};
 expect(ticketUpdates(s)).toHaveLength(0);
});
test('a completed run sits beside, never replaces, a row for the same issue',()=>{
 const receipt={id:'i',action:'a',target:'https://github.com/JFusco/brain/issues/263',verified:true,uncertain:false,detail:''};
 const run={id:'r',requestedAt:'',startedAt:'',endedAt:'2026-11-06T22:40:02Z',status:'completed',weekly:false,stage:'brain-completed',error:'',steps:[{role:'pm',stage:'brain-maintenance',at:'',result:{outcome:'passed',summary:'Accepted 12 captures.',ledger:'',blocker:'',candidates:[],receipts:[receipt]}}]};
 const finished=snapshot([{...job,status:'completed',updatedAt:'2026-11-06T22:30:00Z'}]);finished.project.repository='JFusco/brain';finished.maintenance={runs:[run]};
 expect(ticketUpdates(finished).filter(r=>r.key==='GH-263').map(r=>r.phase)).toEqual(['Maintenance complete','Delivery complete']);
 const live=snapshot([job]);live.project.repository='JFusco/brain';live.maintenance={runs:[run]};
 expect(ticketUpdates(live).filter(r=>r.key==='GH-263').map(r=>r.phase)).toEqual(['Closing out merged work','Maintenance complete']);
});

test('a planned delivery retry shows its counted attempt and limit, or a GitHub quota wait with its deadline and cap and no count; intake keeps three',()=>{
 const nextAt='2026-11-27T12:30:00.000Z';
 const counted=ticketUpdates(snapshot([{...job,status:'blocked',stage:'draft',detail:'Error: gh exited 1: gh: HTTP 503',retry:{attempts:4,limit:6,nextAt,history:[],exhausted:false,stage:'draft',head:'a'.repeat(40),binding:{mode:'draft'}}}]))[0];
 expect(counted.status).toBe('retrying');
 expect(counted.next).toContain('(attempt 5/6)');
 expect(counted.next).toContain('publication retry');
 expect(counted.next).not.toContain('read retry');
 const board=ticketUpdates(snapshot([{...job,status:'blocked',stage:'draft',retry:{attempts:0,limit:3,nextAt,history:[],exhausted:false,binding:{mode:'board'}}}]))[0];
 expect(board.next).toContain('card check');
 expect(board.next).toContain('(attempt 1/3)');
 const quota=ticketUpdates(snapshot([{...job,status:'blocked',stage:'lead-pr',retry:{attempts:0,nextAt,history:[],exhausted:false,quota:{since:'2026-11-27T12:00:00.000Z'},failure:{category:'provider-limit',retryAt:nextAt,detail:'rate limit',dispatched:true},binding:{mode:'read'}}}]))[0];
 expect(quota.next).toContain('GitHub quota wait');
 expect(quota.next).toContain('no attempt counted');
 expect(quota.next).not.toMatch(/attempt \d+\/\d+/);
 expect(quota.next).toContain('Nov 27, 2026 at 1:00:00 PM EST');
 const intake=snapshot([]);intake.coordination.listener.reviews=[{key:'GH-9',summary:'x',status:'blocked',detail:'gh: HTTP 503',retry:{attempts:1,nextAt,history:[],exhausted:false},queuedAt:'',startedAt:'',endedAt:''}];
 expect(ticketUpdates(intake)[0].next).toContain('(attempt 2/3)');
});
