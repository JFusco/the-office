import {restrictRestarts} from '../work-results/inventory';
import {scan} from '../work-results/scan';
import {safeOrigin} from '../security';
import {json,jsonText} from './responses';
import type {RequestContext} from './context';
import {feed,projectId,repositoryName,type Incident} from '../work-results/contract';
import {observations} from '../work-results/checks';
import {windowFor} from '../work-results/window';
import {delivery} from '../work-results/delivery';
import {scheduled} from '../work-results/scheduled';

type Source=Pick<RequestContext['store'],'project'|'state'>;
export function workResults(req:Request, selected:string, store:Source|undefined, now:number) {
    const url=new URL(req.url),q=url.searchParams;
    const unavailable=()=>json({error:'Unavailable'},404);
    if(!safeOrigin(req)||url.protocol!=='http:'||req.headers.get('host')!==url.host||url.username||url.password)return json({error:'Forbidden'},403);
    if(req.method!=='GET')return json({error:'GET required'},405);
    const project=q.get('project')??'',repository=q.get('repository')??'';
    if(Buffer.byteLength(url.search.slice(1))>512||q.size!==2||q.getAll('project').length!==1||q.getAll('repository').length!==1||
        !projectId.safeParse(project).success||!repositoryName.safeParse(repository).success)return json({error:'Invalid selection'},400);
    if(!store||selected!==project||store.project.id!==project||store.project.provider!=='github'||store.project.repository.toLowerCase()!==repository)return unavailable();
    try {
        const w=windowFor(project,repository,now),state=store.state;
        const {jobs:history,log:workers,runs,prs,limited}=scan(state);
        if(limited){w.coverage.limited=true;w.coverage.reasons.push('scan-incomplete');}
        const lookup=observations(state.github,prs.complete()?prs.items:undefined,w);
        if(prs.rejected()&&w.coverage.github==='fresh')w.coverage.github='partial';
        const rejected=history.rejected()+runs.rejected()+workers.rejected();
        if(rejected)w.invalid(rejected);
        restrictRestarts(w,history.items,history.complete());
        const jobs=w.index(history.items,history.parentsComplete()),log=workers.complete()?w.index(workers.items):undefined;
        if(!history.complete()||!runs.complete()||!log)w.coverage.incomplete=true;
        const incidents:Incident[]=[];
        for(const job of jobs.values()){
            if(!job)continue;
            const result=delivery(w,job,log,lookup);
            if(result)incidents.push(result);
        }
        incidents.push(...scheduled(w,runs.items,runs.parentsComplete()));
        incidents.sort((a,b)=>b.at.localeCompare(a.at)||a.incidentId.localeCompare(b.incidentId));
        if(incidents.length>100)w.coverage.limited=true;
        const data=feed.parse({kind:'office-work-results',version:1,project,repository,generatedAt:new Date(now).toISOString(),coverage:w.coverage,incidents:incidents.slice(0,100)});
        let text=JSON.stringify(data);
        while(Buffer.byteLength(text)>131072&&data.incidents.length){
            data.coverage.limited=true;
            data.incidents.pop();
            text=JSON.stringify(data);
        }
        return jsonText(text);
    }catch{return json({error:'Unavailable'},503);}
}
