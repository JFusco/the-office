import type { KnowledgeContext } from '../context';
import type { KnowledgeMap } from '../../../src/contracts/knowledge-views';
import type { BrainGraph } from '../brain/reader';
import { knowledgeMap, byAssignment } from './projection';
import { storeKnowledgeSnapshot } from '../knowledge-snapshot';

import { addTeam } from '../../initiative/map';
import { focusedPage } from './focused-page';
/** One finite committed page; every Office projection is rebuilt after the awaited external read. */
export async function committedKnowledgeMap(context: KnowledgeContext, project: string, global = false, focus = '', offset = 0): Promise<KnowledgeMap> {
    let page: BrainGraph | undefined;
    try { if(context.brain.graph)page=await context.brain.graph(await context.brain.snapshot()); } catch { /* Honest unavailable state retains scoped Office results. */ }
    const result = knowledgeMap(context, project, global,true,focus);
    const store = context.stores.get(project);
    if (store?.db) addTeam(result,store,global);
    result.technicalStatus = page ? 'available' : 'unavailable';
    result.limitations = ['Visual proximity has no routing authority. Older technical revisions are not linked to a newer displayed note.'];
    if (!page) return focusedPage(result,focus,offset);
    result.snapshot = page.snapshot; result.truncated ||= page.truncated;
    const ids = new Map<string, string>();
    for (const node of page.nodes) {
        const id = `technical:${node.id}`; ids.set(node.id, id);
        result.nodes.push({ id, title: node.title, kind: 'technical', scope: 'technical', technicalKind: node.kind, domains: node.domains?.length ? node.domains : node.domain ? [node.domain] : [], detail: `${node.summary || ''}\nPublished technical revision ${page.snapshot}`,
            ...(node.kind === 'curated-note' && node.path && node.sha256 ? { knowledgeReference: { id: `brain:${page.snapshot}:${node.path}`, kind: 'brain', path: node.path, snapshot: page.snapshot, contentSha256: node.sha256 } } : {}),
        });
    }
    for(const edge of page.edges)if(ids.has(edge.source)&&ids.has(edge.target))result.edges.push({source:ids.get(edge.source)!,target:ids.get(edge.target)!,kind:'publication',relation:edge.relation});
    if(!global) {
        const knowledge=storeKnowledgeSnapshot(project,context.stores.get(project));
        const notes = new Map(result.nodes.flatMap(node => node.kind==='technical' && node.knowledgeReference
            ? [[node.knowledgeReference.id,node] as const] : []));
        const assignments = new Set(result.nodes.filter(n=>n.kind==='assignment').map(n=>n.id));
        const lookups=new Map(knowledge?.lookups?.map(row=>[row.id,row.records]));
        const outcomes=byAssignment(knowledge?.outcomes??[]);
        const connect=(assignment:string,reference:import('../../../src/contracts/knowledge-retrieval').KnowledgeReference,kind:'supplied'|'retrieved'|'verified')=>{
            const node=notes.get(reference.id);
            if(node && node.knowledgeReference?.contentSha256===reference.contentSha256)
                result.edges.push({source:assignment,target:node.id,kind});
        };
        for(const exposure of knowledge?.exposures||[]) {
            const assignment='assignment:'+exposure.id;
            if(!exposure.dispatchedAt || !assignments.has(assignment)) continue;
            for(const selected of exposure.evidence||[])connect(assignment,selected.reference,'supplied');
            for(const record of lookups.get(exposure.id)||[])if(record.outcome==='served')for(const selected of record.selected)connect(assignment,selected.reference,'retrieved');
            for(const outcome of outcomes.get(exposure.id)||[])for(const reference of outcome.evidence)connect(assignment,reference,'verified');
        }
    }
    return focusedPage(result,focus,offset);
}
