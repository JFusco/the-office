import type { KnowledgeContext } from '../context';
import type { KnowledgeMap } from '../../../src/contracts/knowledge-views';
import { storeKnowledgeSnapshot } from '../knowledge-snapshot';
/** Edges come from recorded assignments and promotions; distance carries no authority. */
export function byAssignment<T extends {assignmentId?:string}>(rows:readonly T[]) {
    const groups=new Map<string,T[]>();
    for(const row of rows){
        if (!row.assignmentId) continue;
        if(!groups.has(row.assignmentId))groups.set(row.assignmentId,[]);
        groups.get(row.assignmentId)!.push(row);
    }
    return groups;
}
export function knowledgeMap(context: KnowledgeContext, project: string,global = false, expand = false, focus = ''): KnowledgeMap {
    const nodes: KnowledgeMap['nodes'] = [{ id: global?'office:knowledge':`project:${project}`, title: global?'Office knowledge':project, kind: 'project',scope:global?'office':'project', detail: global?'Approved Office guidance and published technical knowledge':'Current project scope' }], edges: KnowledgeMap['edges'] = [];
    const knowledge = storeKnowledgeSnapshot(project,context.stores.get(project));
    const active = [...(global?[]:knowledge?.lessons || []), ...(knowledge?.officeLessons || [])].filter(l => l.status === 'active');
    const lessons = active.filter((lesson,i)=>i<100 || (expand && focus==='lesson:'+lesson.scope+':'+lesson.id));
    for (const lesson of lessons) {
        const id = `lesson:${lesson.scope}:${lesson.id}`; nodes.push({ id, title: lesson.statement, kind: 'lesson',scope:lesson.scope, detail: `${lesson.detail}\n\nRevision ${lesson.revision} · ${lesson.scope} · ${lesson.tier}` + (lesson.assessment ? ` · ${lesson.assessment.status} · ${lesson.assessment.sharing}` : '') });
        if(global)edges.push({source:'office:knowledge',target:id,kind:'promotion'});
    }
    const exposed=global?[]:(knowledge?.exposures||[]).filter(e=>e.dispatchedAt);
    const assignments=exposed.filter((e,i)=>i>=exposed.length-(expand?100:20) || (expand && focus==='assignment:'+e.id));
    const ids=new Set(nodes.map(n=>n.id)), seen=new Set<string>();
    const connect=(assignment:string,target:string,kind:'supplied'|'retrieved'|'verified'|'confirmed'|'contradicted')=>{
        const key=JSON.stringify([assignment,target,kind]);
        if(ids.has(target)&&!seen.has(key)){ seen.add(key); edges.push({source:assignment,target,kind}); }
    };
    const checks=byAssignment(knowledge?.checkSummaries??[]);
    const lookups=new Map(knowledge?.lookups?.map(row=>[row.id,row.records]));
    const outcomes=byAssignment(knowledge?.outcomes??[]);
    for(const e of assignments){const id=`assignment:${e.id}`;nodes.push({id,title:`${e.stage} assignment`,kind:'assignment',scope:'project',reference:e.id,detail:'Recorded knowledge exposure. Supplied and retrieved knowledge do not establish application.'});
        for (const row of checks.get(e.id) ?? []) {
            if (row.assignmentId === e.id && row.result !== 'unknown' && lessons.some(l =>
                l.id === row.lesson.id && l.scope === row.lesson.scope && l.revision === row.lesson.revision))
                connect(id, 'lesson:' + row.lesson.scope + ':' + row.lesson.id, row.result);
        }
        for(const r of e.selected)connect(id,`lesson:${r.scope}:${r.id}`,'supplied');for(const r of e.evidence||[])connect(id,r.reference.id,'supplied');
        for(const r of lookups.get(e.id)||[])if(r.outcome==='served')for(const s of r.selected)connect(id,s.reference.id,'retrieved');
        for(const r of outcomes.get(e.id)||[]){for(const s of r.lessons)connect(id,`lesson:${s.scope}:${s.id}`,'verified');for(const s of r.evidence)connect(id,s.id,'verified');}
    }
    if (expand) return {nodes,edges,truncated:exposed.length>assignments.length || active.length>lessons.length};
    const result: KnowledgeMap = { nodes: nodes.sort((a,b) => a.id.localeCompare(b.id)), edges: edges.slice(0,1000), truncated: edges.length > 1000 || lessons.length === 100 || !global&&(knowledge?.exposures||[]).filter(e=>e.dispatchedAt).length>assignments.length };
    while (Buffer.byteLength(JSON.stringify(result)) > 512 * 1024 && result.nodes.length > 1) {
        const removed = result.nodes.pop()!; result.edges = result.edges.filter(e => e.source !== removed.id && e.target !== removed.id); result.truncated = true;
    }
    return result;
}
