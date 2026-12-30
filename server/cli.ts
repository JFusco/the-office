import historicalProject from '../src/contracts/historical-project.json' with { type: 'json' };
import { Readable } from 'node:stream';
import { readFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';
import { resolve } from 'node:path';
const [cmd,...rawArgs]=process.argv.slice(2);
if(cmd==='verify-cms-source-handoff'){
  try {
    const [{PORT},{cmsHandoffCommand}]=await Promise.all([import('./office/config'),import('./maintenance/cms-handoff/cli')]);
    process.exitCode=await cmsHandoffCommand(`http://127.0.0.1:${PORT}`,rawArgs);
  } catch { console.error('The CMS source handoff command could not reach Office.');process.exitCode=1; }
}
else if(cmd==='backup-rotate'||cmd==='backup-recover'){
  const [{DATA},{rotationCommand}]=await Promise.all([import('./office/config'),import('./release/retention/rotation-command')]);
  process.exitCode=rotationCommand(DATA,cmd,rawArgs);
}
else if(cmd==='backup-preview'||cmd==='backup-review'){
  if(rawArgs.length){console.error('Usage: pnpm office '+cmd);process.exitCode=2;}
  else try{
    const {DATA}=await import('./office/config');
    const inspect=cmd==='backup-preview'?(await import('./release/retention/preview')).previewRetention
      :(await import('./release/retention/review')).reviewRetention;
    console.log(JSON.stringify(inspect(DATA,new Date()),null,2));
  }catch{console.error((cmd==='backup-preview'?'Backup preview':'Backup review')+' failed. Check the local backup and deployment directories.');process.exitCode=1;}
}
else{
const {PORT}=await import('./office/config');
const projectIndex=rawArgs.indexOf('--project');const project=projectIndex>=0?rawArgs[projectIndex+1]:historicalProject.id;if(!project)throw new Error('--project requires a project ID');const args=rawArgs.filter((_,i)=>i!==projectIndex&&i!==projectIndex+1||projectIndex<0);const key=args.find(arg=>!arg.startsWith('--'));
const scoped=(path:string)=>`${path}${path.includes('?')?'&':'?'}project=${encodeURIComponent(project)}`;
const commands:Record<string,string>={intake:'check-mail',pause:'pause',resume:'resume',pilot:'start-pilot',continue:'resume-ticket',azure:'refresh-azure',maintenance:'maintenance',checkpoints:'activate-checkpoints',review:'review-assignment'};
const base=`http://127.0.0.1:${PORT}`;
try{
  if(cmd==='projects'){console.log(JSON.stringify(await(await fetch(`${base}/api/projects`)).json(),null,2));}
  else if(cmd==='outbox'){const r=await fetch(`${base}${scoped("/api/office")}`);const s=await r.json();console.log(JSON.stringify(s.outbox.filter((a:any)=>a.status==='open'||a.status==='watching'&&a.delivery),null,2));}
  else if(cmd==='chat'||cmd==='reply'){
    const option=(flag:string)=>{const index=args.indexOf(flag);return index<0?'':args[index+1]||'';};
    const s=await (await fetch(`${base}${scoped("/api/office")}`)).json();
    const actionId=cmd==='reply'?args[0]||'':'';
    const action=actionId?s.outbox.find((a:any)=>a.id===actionId):null;
    const suppliedId=option('--id');
    const prior=suppliedId?s.messages?.find((message:any)=>message.id===suppliedId&&message.from==='human'&&message.actionId===actionId):undefined;
    if(cmd==='reply'&&(!actionId||!action&&!prior))throw new Error('Outbox item not found; use pnpm office outbox for item IDs');
    const file=option('--file');const body=file?await readFile(file,'utf8'):await new Response(Readable.toWeb(process.stdin) as ReadableStream).text();
    const id=suppliedId||crypto.randomUUID();
    const recheck=args.includes('--recheck');
    const delivery=actionId.startsWith('ticket-job:');
    const ticket=cmd==='chat'?option('--ticket'):prior?prior.ticket:delivery?action.ticket:action?.ticket||option('--ticket');
    const topic={role:prior?.to??(recheck&&action?action.role:'pm'),ticket,actionId};
    const deliveryVisit=prior?prior.deliveryVisit:delivery?action.delivery?.visit:undefined;
    const recheckRevision=recheck?(prior?prior.recheckTarget?.requestedRevision:(await import('../src/conversations/recheck')).conversationRecheck(s,topic)?.revision):undefined;
    const r=await fetch(`${base}${scoped("/api/messages")}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,...topic,body,recheck,recheckRevision,deliveryVisit})});
    console.log(JSON.stringify(await r.json(),null,2));if(!r.ok)process.exitCode=1;
    else if(args.includes('--wait')){
      const deadline=Date.now()+45*60*1000;const seen=new Set<string>();let complete=false;
      while(Date.now()<deadline){await sleep(2000);const state=await(await fetch(`${base}${scoped("/api/office")}`)).json();
        for(const m of state.messages.filter((m:any)=>m.requestId===id&&m.from!=='human'))if(!seen.has(m.id)){seen.add(m.id);console.log(JSON.stringify(m,null,2));}
        const request=state.messages.find((m:any)=>m.id===id);
        if(request&&['answered','failed','interrupted'].includes(request.status)){complete=true;console.log(JSON.stringify({id,status:request.status,error:request.error,recheckNote:request.recheckNote},null,2));if(request.status!=='answered')process.exitCode=1;break;}
      }
      if(!complete){console.error(`Still waiting. Request ${id} is saved; do not resubmit with a new ID.`);process.exitCode=1;}
    }
  }
  else if(cmd==='time'){const key=args[0]||'';const response=await fetch(`${base}${scoped(`/api/time?ticket=${encodeURIComponent(key)}`)}`);console.log(JSON.stringify(await response.json(),null,2));if(!response.ok)process.exitCode=1;}
  else if(cmd==='audit-lessons'){
    // Read-only: which active lessons have Brain notes on the same topic. Nothing is retired or changed.
    const {lessonBrainAudit}=await import('./knowledge/lesson-brain-audit');
    const office=await fetch(`${base}${scoped('/api/office')}`);if(!office.ok)throw new Error(`Office state failed: ${office.status}`);const state=await office.json();
    const search=async(query:string)=>{const r=await fetch(`${base}${scoped(`/api/knowledge/search?q=${encodeURIComponent(query)}`)}`);if(!r.ok)throw new Error(`Knowledge search failed: ${r.status}`);return r.json();};
    console.log(JSON.stringify(await lessonBrainAudit([...(state.knowledge?.lessons||[]),...(state.knowledge?.officeLessons||[])],search),null,2));
  }
  else if(cmd==='review-receipt'){
    const [{projectById,projectData},{inspectTechnicalReviews}]=await Promise.all([import('./office/projects'),import('./delivery/pipeline/technical-review/inspect-review')]);
    const value=(flag:string)=>{const index=args.indexOf(flag);return index<0?undefined:args[index+1];};
    const job=value('--job'),attempt=value('--attempt'),configured=projectById(project);
    if(configured.provider!=='github'||!job||job.startsWith('--')||args.includes('--private-inputs')&&!attempt)
      throw new Error('Usage: pnpm office review-receipt --project PROJECT --job JOB [--attempt ATTEMPT] [--private-inputs]');
    console.log(JSON.stringify(inspectTechnicalReviews(projectData(configured),project,job,attempt,args.includes('--private-inputs')),null,2));
  }
  else if(cmd==='baseline'){
    // Read-only counts from every project's saved state; needs no running service.
    // Loaded on demand: the store reader pulls in node:sqlite, which other commands never need.
    const [{PROJECTS,projectData},{readSavedState},{baselineReport,baselineText}]=await Promise.all([import('./office/projects'),import('./store/read-saved-state'),import('./telemetry/baseline-report')]);
    const report=baselineReport(PROJECTS.map(p=>({id:p.id,state:readSavedState(resolve(projectData(p),'office.sqlite'))})));
    console.log(args.includes('--json')?JSON.stringify(report,null,2):baselineText(report));
  }
  else if(cmd==='release'){
    // Builds or reports releases; never activates one. Loaded on demand like baseline.
    const {releaseCommand}=await import('./release/release-command');
    process.exitCode=await releaseCommand(rawArgs);
  }
  else if(cmd==='deploy'){
    // Replaces the running release through the pinned controller. Loaded on demand like release.
    const {deployCommand}=await import('./release/deploy-command');
    process.exitCode=await deployCommand(rawArgs);
  }
  else if(cmd==='incident'){
    // Reads an incident, or records a repair start or a fix binding through the running Office.
    const {incidentCommand}=await import('./incidents/incident-command');
    process.exitCode=await incidentCommand(rawArgs,{base});
  }
  else if(cmd==='app-trial'){
    // Checks or sends one approved GitHub App issue-comment trial through the running Office.
    const {appTrialCommand}=await import('./github/identity/app-trial/trial-command');
    process.exitCode=await appTrialCommand(rawArgs,{base});
  }
  else if(cmd==='status'){const r=await fetch(`${base}${scoped("/api/office")}`);console.log(JSON.stringify(await r.json(),null,2));}
  else if(commands[cmd]){
    const r=await fetch(`${base}${scoped("/api/commands")}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:commands[cmd],key,scheduled:args.includes('--scheduled'),authorization:args.includes('--authorized-handover')?'user-directed-handover-2026-10-27':undefined})});
    const body=await r.json();console.log(JSON.stringify(body,null,2));if(!r.ok)process.exitCode=1;
    else if(cmd==='maintenance'&&args.includes('--wait')){
      const id=body.run.id,deadline=Date.now()+8*60*60*1000;let finished=false;
      while(Date.now()<deadline){const state=await(await fetch(`${base}${scoped('/api/office')}`)).json();const run=state.maintenance?.runs.find((r:any)=>r.id===id);if(run&&!['queued','working'].includes(run.status)){finished=true;console.log(JSON.stringify({run,ledger:state.maintenance.ledger},null,2));if(run.status!=='completed')process.exitCode=1;break;}await sleep(5000);}
      if(!finished){console.error(`Maintenance ${id} is still saved; do not submit a duplicate.`);process.exitCode=1;}
    }
    else if(cmd==='intake'&&args.includes('--wait')){
      const deadline=Date.now()+8*60*60*1000;let revision=-1;
      while(Date.now()<deadline){await sleep(5000);const s=await (await fetch(`${base}${scoped("/api/office")}`)).json();
        if(s.revision!==revision){revision=s.revision;console.log(JSON.stringify({at:s.serverTime,intake:s.intake.status,dispatching:!!s.nightlyDispatching,active:s.agents.filter((a:any)=>a.activity==='working').map((a:any)=>({role:a.id,ticket:a.ticket,task:a.task}))}));}
        if(s.intake.status!=='working'&&!s.pendingMail&&!s.nightlyDispatching&&!s.deliveryQueue?.some((r:any)=>['queued','working'].includes(r.status))&&!s.agents.some((a:any)=>a.activity==='working')){console.log(JSON.stringify({outcome:s.intake.error?'blocked':s.tickets.length?'completed-or-waiting':'no-eligible-tickets',intake:s.intake,tickets:s.tickets.map((t:any)=>({key:t.key,stage:t.stage,activity:t.activity,blocker:t.blocker,prId:t.prId,commit:t.commit})),azureObservedAt:s.azure.observedAt},null,2));if(s.intake.error)process.exitCode=1;break;}
      }
    }
  }
  else {console.log('The Office · add --project cms-field-vocabulary to select CMS\n\n  pnpm office projects\n  pnpm office maintenance --project cms-field-vocabulary --scheduled --wait\n  pnpm office status\n  pnpm office baseline [--json]\n  pnpm office release build [COMMIT] | current\n  pnpm office backup-preview\n  pnpm office backup-review\n  pnpm office backup-rotate --review FILE --approved-sha256 DIGEST\n  pnpm office backup-recover\n  pnpm office deploy COMMIT | status | resume OPERATION | end OPERATION | pin COMMIT\n  pnpm office app-trial check|run --project PROJECT --file PACKET.json\n  pnpm office incident status INCIDENT | start-repair INCIDENT --issue N --revision R | bind-fix INCIDENT COMMIT|PR --revision R (--bindings FILE | --no-route REASON)\n  pnpm office outbox\n  pnpm office audit-lessons [--project brain]\n  pnpm office time [PROJECT-123]\n  pnpm office chat --file message.txt [--ticket PROJECT-123] --wait\n  pnpm office reply ITEM_ID --file reply.txt [--recheck] --wait\n  pnpm office intake\n  pnpm office pilot PROJECT-123\n  pnpm office continue PROJECT-123\n  pnpm office pause | resume | azure\n\nStart the service first: pnpm start');process.exitCode=cmd?1:0;}
}catch(e){console.error(`Office request failed at ${base}: ${String(e)}`);process.exitCode=1;}
}
