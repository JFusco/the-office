import { providerNotice } from './ProviderObservation';
import {recoveryLanguage} from './recovery-language';
import { officeTime } from '../contracts/office-time';
import { compareDeliveryJobs } from '../contracts/ticket-progress';
import {useLiveTiming} from '../timing/useLiveTiming';
import {azureInventoryMatchesProject,githubInventoryMatchesProject,ROLE_NAMES} from '../shared';
import {deliveryRepairProjection} from './delivery-repair-projection';
import type {OfficeSnapshot,TicketJob} from '../shared';
import {shortSummary,readinessWait,parkedProviderWait,waitingForCIRepair} from './work-summary';
import {maintenanceUpdate} from './maintenance-update';
import {joinSentences,nextLine,readableCause,readablePreview} from './readable-blocker';
import {deliveryAction,intakeAction} from './recorded-action';
import {parkPickup} from './park-pickup';
import {actionOwner} from './card-move-owner';
import {displayAgentTask} from '../scene/agent-activity';
import {Tag,cx,interactive} from '../ui';
const phases:Record<TicketJob['stage'],string>={'ci-recovery':'Recovering failed merge checks','scope-repair':'Alex repairs the saved candidate', 'update-base':'Updating candidate base',implement:'Building the fix',review:'Independent review',validate:'Verifying the fix',draft:'Publishing the PR','lead-pr':'Checking PR readiness','prepare-pr':'Preparing PR dependencies',merge:'Merging verified PR',closeout:'Closing out merged work'};
const following:Record<TicketJob['stage'],string>={'ci-recovery':'Morgan assigns the scoped repair delivery.','scope-repair':'Independent review and verification of the repaired head.', 'update-base':'Run required checks, then update the same PR. No repeated source review for conflict repair.',implement:'Team-selected checks, then publication.',review:'Verify the reviewed fix.',validate:'Prepare the draft PR.',draft:'Check live PR readiness.','lead-pr':'Merge when the required checks and project rules allow.','prepare-pr':'Check current PR requirements.',merge:'Watch Actions on the merge commit.',closeout:'Verify issue and board closeout, then pick up the next ticket.'};
const deliveryRow=(snapshot:OfficeSnapshot,job:TicketJob)=>snapshot.teamQueue?.find(r=>r.project===snapshot.project?.id&&r.job.id===job.id&&r.job.stage===job.stage);
const stopped=(job:TicketJob)=>['blocked','interrupted'].includes(job.status);

function deliveryUpdate(snapshot: OfficeSnapshot, job: TicketJob) {
 const row = deliveryRow(snapshot, job);
 const { progress, writerRecovery: writer } = row || {};
 const retryAt = job.retry?.nextAt;
 const retrying = !!retryAt && (!progress || progress.retryAt === retryAt);
 const current = retryAt && !retrying ? { ...job, retry: undefined } : job;
 const projectedStop = stopped(job) ? progress : undefined;
 const action = projectedStop?.next ?? deliveryAction(current, writer, parkPickup(snapshot));
 const unassignedValidation = stopped(job) && job.stage === 'validate' && job.stop?.kind === 'local-qa' &&
  !projectedStop && !writer?.owner && !action && !snapshot.workLog?.some(work =>
   work.requestId === job.id && work.ticket === job.key && ['running', 'stopping'].includes(work.status));
 const stopNext = unassignedValidation ? nextLine('', 'No one is assigned to check where the run stopped.') :
  nextLine(projectedStop ? projectedStop.owner : writer?.owner || actionOwner(action, ROLE_NAMES.pm), action);
 return { progress, writer, retrying, current, action, stopNext };
}
export function ticketUpdates(snapshot:OfficeSnapshot){
 const inventory=githubInventoryMatchesProject(snapshot)?snapshot.github:undefined;
 const rows=new Map<string,{key:string;title:string;status:string;phase:string;summary:string;next:string;at:string;workerActive?:boolean}>();
 for(const r of snapshot.coordination?.listener.reviews||[])rows.set(r.key,{key:r.key,title:r.summary,status:r.retry?.nextAt?'retrying':r.status,phase:r.status==='working'?'Morgan’s intake':'Intake',summary:readablePreview(r.detail,160),next:intakeAction(r)||(r.status==='queued'?'Morgan checks this after the current delivery.':r.status==='working'?'Check ownership and choose the next delivery step.':['blocked','interrupted'].includes(r.status)?nextLine(r.owner||ROLE_NAMES.pm):'Intake finished; see delivery or the project pickup rule.'),at:r.endedAt||r.startedAt||r.queuedAt});
 for(const r of rows.values())if(r.status==='working'){
  const agent=snapshot.agents.find(a=>a.activity==='working'&&a.ticket===r.key);
  const work=snapshot.workLog?.filter(w=>w.ticket===r.key&&w.status==='running').at(-1);
  r.summary=agent?shortSummary(agent.task.split(' · ').slice(1).join(' · ')||agent.task,160):'Morgan is checking ownership and the next delivery step.';
  r.at=agent?.lastSeen||work?.lastHeartbeatAt||r.at;
 }
 const jobs = (snapshot.coordination?.jobs || []).filter(j => j.status !== 'cancelled');
 const undated = new Set(jobs.filter(j => !j.requestedAt).map(j => j.key));
 const deliveries = new Map([...jobs].sort(compareDeliveryJobs).map(j => [j.key, j]));
 // With no reliable history for a ticket, keep its last saved array entry.
 for (const job of jobs) if (undated.has(job.key)) deliveries.set(job.key, job);
 for(const j of deliveries.values()){
  const { progress, writer, retrying, action, stopNext } = deliveryUpdate(snapshot,j);
  const projectedStop = stopped(j) ? progress : undefined;
  const title = snapshot.tickets.find(t=>t.key===j.key)?.summary||inventory?.issues.find(t=>t.key===j.key)?.title||rows.get(j.key)?.title||'Issue delivery';
  if (progress?.phase) {
   const work = progress.workerId && progress.state === 'working' ? snapshot.workLog?.find(w =>
    w.id === progress.workerId && w.requestId === j.id && w.ticket === j.key && w.status === 'running') : undefined;
   const agent = work && snapshot.agents.find(a=>a.id===work.role&&a.ticket===j.key&&['working','disconnected'].includes(a.activity));
   const retry = progress.state === 'waiting' && retrying;
   const ci = progress.state === 'waiting' && waitingForCIRepair(j);
   const parent = progress.state === 'waiting' && !stopped(j) && !ci && !retry &&
    (!progress.next || progress.next === 'Recheck the prerequisite.') && j.dependsOnPR;
   const detail = writer?.queuedWait ? writer.detail : progress.state === 'blocked' && j.status !== 'completed' ? j.detail : '';
   rows.set(j.key, {
    key:j.key, title, status:progress.state === 'passed' ? 'completed' : retry ? 'retrying' : progress.state,
    phase:ci ? `Waiting for CI repair ${ci}` : progress.state === 'queued' ? phases[j.stage] :
     progress.phase,
    workerActive:progress.state === 'working' && snapshot.timerStatus !== 'last-confirmed' && work?.timerStatus !== 'last-confirmed',
    summary:agent && work ? `${progress.owner}: ${readablePreview(displayAgentTask({...agent,task:work.task||progress.phase},
     {...snapshot,workLog:[work]}).split(' · ').slice(1).join(' · '),160)}`
     : progress.cause || progress.operation || (detail ? readablePreview(detail,160,progress.next) : ''),
    next:parent ? `Waiting for parent PR #${parent}.` : nextLine(progress.owner,progress.next),
    at:work?.lastHeartbeatAt||j.updatedAt||j.requestedAt,
   });
   continue;
  }
  const work = snapshot.workLog?.filter(w => w.ticket === j.key && w.status === 'running' &&
   (!projectedStop || projectedStop.state === 'working' && projectedStop.workerId === w.id)).at(-1);
  const agent=work&&snapshot.agents.find(a=>a.id===work.role&&['working','disconnected'].includes(a.activity)&&a.ticket===j.key);
  const activeTask = agent && readablePreview(displayAgentTask(agent,
   projectedStop && work ? { ...snapshot, workLog: [work] } : snapshot).split(' · ').slice(1).join(' · '), 160);
  const active=j.status==='working';
  const workerActive=agent?.activity==='working'&&work?.timerStatus!=='last-confirmed';
  const reconciling=!!agent&&['blocked','interrupted'].includes(j.status);
  const workerName=agent?ROLE_NAMES[agent.id]:'';
  const repair=deliveryRepairProjection(j);
  const wait=j.status==='watching'&&!j.mergeCommit?readinessWait(j):undefined;
  const completion=j.status==='completed'&&progress?.state!=='passed'?progress:undefined;
  const ciWait=progress?(progress.state==='waiting'&&waitingForCIRepair(j)):j.ciFollowupKey;
  const parentWait=j.dependsOnPR&&(!progress||progress.state==='waiting'&&!stopped(j));
  const queuedWriter=j.status==='queued'&&!ciWait&&!retrying&&!parentWait&&writer?.queuedWait?writer:undefined;
  rows.set(j.key,{key:j.key,title,workerActive,status:ciWait?'waiting':wait?wait.blocked?'blocked':'waiting':retrying?'retrying':parentWait?'waiting':j.status,phase:reconciling?`Delivery blocked · ${workerName} ${workerActive?'checks saved work':'last confirmed'}`:ciWait?`Waiting for CI repair ${ciWait}`:wait?wait.phase:j.status==='completed'?'Delivery complete':j.status==='watching'&&j.mergeCommit?'Watching merge Actions':queuedWriter?.phase||repair?.phase||phases[j.stage],
   summary:queuedWriter?readablePreview(queuedWriter.detail,160,queuedWriter.next):agent?`${workerName}: ${activeTask}`:ciWait?readablePreview(j.detail,240):wait?readableCause([wait.summary],240,wait.next):active?j.status==='watching'?'Waiting for GitHub verification; this ticket is still with the team.':`${phases[j.stage]}${j.pr?` · PR #${j.pr}`:''}.`:projectedStop?.cause||readablePreview(j.detail,160,stopped(j)?action:''),
   next:reconciling&&!projectedStop?`Delivery is waiting for ${workerName}’s check. Morgan coordinates the next stage.`:ciWait?`The team owns ${ciWait}; original failed runs remain recorded.`:wait?wait.next:retrying?recoveryLanguage(action):parentWait?`Waiting for parent PR #${j.dependsOnPR}.`:j.status==='completed'?'Closed out; the next eligible ticket can start.':stopped(j)?stopNext:queuedWriter?nextLine(queuedWriter.owner,queuedWriter.next):repair?`Delivery owner: ${repair.owner}. ${repair.next||following[j.stage]}`:following[j.stage],at:work?.lastHeartbeatAt||snapshot.events?.filter(e=>e.ticket===j.key&&e.kind==='github-delivery-stage'&&e.message===`${j.key} · ${j.stage}`).map(e=>e.at).sort().at(-1)||j.updatedAt||j.requestedAt,
   ...(completion&&{status:completion.state,phase:completion.phase,summary:completion.cause||completion.operation||'',next:nextLine(completion.owner,completion.next)})});
 }
 for(const j of deliveries.values())if(!deliveryRow(snapshot,j)?.progress?.phase&&parkedProviderWait(j)){
  const row=rows.get(j.key);if(row){row.phase='Blocked on board · upstream wait';const action=deliveryAction(deliveryUpdate(snapshot,j).current,undefined,parkPickup(snapshot));row.summary=`Saved blocker (${officeTime(j.parked!.at, 'second')}): ${readablePreview(j.parked!.reason,160,action)}`;row.next=nextLine(actionOwner(action,ROLE_NAMES.pm),action);}
 }
 const maintenance=maintenanceUpdate(snapshot);
 // A completed run's issue key can be one it only commented on, so its outcome sits beside that ticket's row rather than replacing it.
 if(maintenance&&(maintenance.status==='completed'||!rows.has(maintenance.key)))rows.set(maintenance.status==='completed'?`maintenance:${maintenance.key}`:maintenance.key,maintenance);
 const rank=(s:string)=>['working','watching','retrying'].includes(s)?0:['blocked','interrupted','waiting'].includes(s)?1:s==='queued'?2:3;
 return [...rows.values()].sort((a,b)=>Number(!!b.workerActive)-Number(!!a.workerActive)||rank(a.status)-rank(b.status)||(b.at||'').localeCompare(a.at||''));
}
export function deliveryChanges(before:OfficeSnapshot,after:OfficeSnapshot){
 return deliveryJobChanges(before,after).map(change=>change.text);
}
const savedDeliveryState=(job:TicketJob)=>job.status==='completed'?'passed':stopped(job)?'blocked':
 job.status==='watching'?'waiting':job.status;
export function deliveryJobChanges(before:OfficeSnapshot,after:OfficeSnapshot){
 if(before.project?.id!==after.project?.id)return [];
 const prior=new Map((before.coordination?.jobs||[]).map(j=>[j.id,j]));
 return (after.coordination?.jobs||[]).flatMap(j=>{
  const old=prior.get(j.id);
  if(!old||j.status==='cancelled')return [];
  const delivery=deliveryRow(after,j),progress=delivery?.progress,previous=deliveryRow(before,old)?.progress;
  const state=progress?.state??savedDeliveryState(j);
  if(state===(previous?.state??savedDeliveryState(old))&&old.stage===j.stage&&
   (!progress||!previous||progress.phase===previous.phase)&&(progress?.phase||previous||old.status===j.status))return [];
  const label=`${j.key}${j.pr?` · PR #${j.pr}`:''}`;
  const complete='Delivery complete; issue and board closeout verified.';
  if(progress){
   if(progress.state==='queued'&&old.stage===j.stage)return [];
   const cause=progress.cause || (progress.state==='blocked' && stopped(j) && readablePreview(j.detail,140,progress.next));
   const message=progress.state==='passed'?complete:joinSentences([progress.phase,cause,nextLine(progress.owner,progress.next)]);
   return [{id:j.id,text:`${label}: ${message}`,state}];
  }
  const { action, stopNext }=deliveryUpdate(after,j),wait=j.status==='watching'&&!j.mergeCommit?readinessWait(j):undefined;
  const message=j.status==='completed'?complete:stopped(j)?joinSentences([`Stopped: ${readablePreview(j.detail,140,action)}`,stopNext]):wait?`${wait.phase}: ${joinSentences([readableCause([wait.summary],240,wait.next),nextLine(ROLE_NAMES.pm,wait.next)])}`:j.status==='watching'?'PR merged; watching Actions before closeout.':j.status==='working'?`${phases[j.stage]}. ${following[j.stage]}`:j.status==='queued'&&old.stage!==j.stage?`${phases[j.stage]} queued next.`:'';
  return message?[{id:j.id,text:`${label}: ${message}`,state}]:[];
 });
}
export function TeamUpdates({snapshot,onOpen}:{snapshot:OfficeSnapshot;onOpen:(key:string)=>void}){
 const notice=providerNotice(snapshot);
 const observed=snapshot.project?.provider==='github'?
   (githubInventoryMatchesProject(snapshot)?snapshot.github?.observedAt:undefined):azureInventoryMatchesProject(snapshot)?snapshot.azure.observedAt:undefined;
 const stale=!observed||Date.parse(snapshot.serverTime)-Date.parse(observed)>150000;
 const timed=useLiveTiming(snapshot);
 const all=ticketUpdates(timed),active=all.filter(r=>r.workerActive||['working','watching'].includes(r.status));
 const rows=[...active,...all.filter(r=>!active.includes(r)).slice(0,Math.max(0,2-active.length))];
 if (!rows.length) return null;
 return (
  <section className="pointer-events-auto absolute bottom-6 left-9 z-7 max-h-updates-height w-updates overflow-y-auto rounded-10 border border-updates-line bg-updates p-control-gap max-dock:bottom-5 max-dock:left-4 max-dock:max-h-updates-height-compact max-dock:w-updates-compact" aria-labelledby="team-updates-title">
   <header className="px-control-gap pt-control-gap pb-2">
    <h2 id="team-updates-title" className="flex flex-wrap items-baseline gap-x-control-gap gap-y-1 text-13 font-heading">
     <span>Team updates</span>
     <small className="text-11 font-regular text-muted">Current work and the next step</small>
    </h2>
    <p className="mt-1 text-10 text-freshness">
     {notice ? [notice.title + '.', notice.detail.split('\n')[0], notice.nextAction].join(' ') : <>
     {observed ? `Project progress checked ${officeTime(observed, 'second')}` : 'Project progress not yet verified'}
     {stale ? ' · Saved view; refresh needed' : ' · Current status'}
     </>}
    </p>
   </header>
   {rows.map(row => (
    <button type="button" className={cx('block w-full rounded-5 border-t border-line px-control-gap py-control-block text-left wrap-anywhere hover:bg-icon-hover', interactive)} key={`${row.key}:${row.phase}`} onClick={() => onOpen(row.key)}>
     <strong className="block text-12 leading-normal">{row.key} · {row.title}</strong>
     <Tag tone={row.status} className="mt-1 max-w-full whitespace-normal!">{row.phase} · {row.status}</Tag>
     <span className="my-1.5 block text-11 leading-normal">{row.summary}</span>
     <span className="block text-11 leading-normal">{row.next}</span>
     <small className="mt-control-gap block text-11 leading-normal text-muted">Last update {row.at ? officeTime(row.at) : 'unavailable'}</small>
    </button>
   ))}
  </section>
 );
}
