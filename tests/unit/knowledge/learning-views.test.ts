import { expect, it, vi } from 'vitest';
import type { ObservedAction } from '../../../src/contracts/knowledge-outcomes';
import { knowledgeStore, learningLesson } from './knowledge-fixture';
import { knowledgeActivity } from '../../../server/knowledge/activity';
import { knowledgeMap } from '../../../server/knowledge/map/projection';
import { officeSearch } from '../../../server/knowledge/retrieval';
import { taskBriefing } from '../../../server/knowledge/task-briefing';
import { checkedProjectKey } from '../../../server/knowledge/lesson-for-project';
import { digest } from '../../../server/knowledge/digest';

it('links a check to its exact assignment and revision without manufacturing a citation or exposing evidence', () => {
    const {store,close} = knowledgeStore();
    try {
        const k = store.state.knowledge!, project = store.project.id, stage = 'github-review';
        const context = {stores:new Map([[project,store]]),brain:{snapshot:vi.fn(),search:vi.fn(),read:vi.fn()}};
        const lesson = {scope:'project' as const,id:'matching',revision:1};
        const subject = {kind:'job' as const,id:'example'};
        k.lessons = [learningLesson('matching',{ paths:['scripts/source-scan.mjs'] }),learningLesson('other')];
        k.exposures = [{id:'assignment',stage,subject,at:'2026',dispatchedAt:'2026',digest:'',eligible:[lesson],selected:[lesson],omitted:[]}];
        k.observedActions = [{assignmentId:'assignment',project:checkedProjectKey(store.project),at:'2026',stage,subject,
            result:'confirmed',lesson,source:'hidden-proof',offered:true,cited:false} as ObservedAction];
        expect(officeSearch(context,project,'scripts/source-scan.mjs')[0].reference.lesson).toEqual(lesson);
        const activity = knowledgeActivity(context,project);
        expect(activity).toMatchObject({verified:0,signals:{checks:{confirmed:1}}});
        expect(JSON.stringify(activity)).not.toContain('hidden-proof');
        expect(knowledgeMap(context,project).edges.map(e=>e.kind).sort()).toEqual(['confirmed','supplied']);
        expect(knowledgeMap(context,project,true).edges).toEqual([]);
        k.lessons[0].revision++;
        expect(knowledgeMap(context,project).edges.some(e=>e.kind==='confirmed')).toBe(false);
    } finally { close(); }
});

it('supplies only version-compatible CMS advice using public task terms and the pinned snapshot',async()=>{
    const text='Verify Contentful preview.', contentSha256=digest(text), snapshot='a'.repeat(40);
    const search=vi.fn(async()=>['incompatible','matched'].map(status=>({title:'Contentful preview',id:status,
        path:'knowledge/'+status+'.md',contentSha256,versions:['contentful@5'],compatibility:{status}})));
    const read=vi.fn(async()=>({text,contentSha256}));
    const context={stores:new Map(),brain:{snapshot:async()=>snapshot,search,read}};
    const packet=await taskBriefing(context,'project','github-implement','Confidential body',{
        topic:'Contentful preview for private-account',versions:['contentful@5.0.0']});
    expect(search).toHaveBeenCalledWith(snapshot,'contentful preview',5,['contentful@5.0.0']);
    expect(read).toHaveBeenCalledTimes(1);
    expect(read).toHaveBeenCalledWith(snapshot,'knowledge/matched.md');
    expect(packet).toMatchObject({brainDelivery:'supplied',snapshot});
});
