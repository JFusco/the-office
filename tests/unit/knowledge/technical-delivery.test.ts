import { expect, it, vi } from 'vitest';
import { taskBriefing } from '../../../server/knowledge/task-briefing';
import { CommittedBrain } from '../../../server/knowledge/brain/reader';
import { digest } from '../../../server/knowledge/digest';

it('pins skipped lookups and retains only relevant verified evidence across a partial failure',async()=>{
    const snapshot='a'.repeat(40), text='Use published schema.', contentSha256=digest(text);
    const search=vi.fn(async()=>['schema','broken','tampered','unrelated'].map(id=>({
        id,path:'knowledge/'+id+'.md',title:id==='unrelated'?'CSS':'Schema',contentSha256,
        freshness:{status:'needs-revalidation'}
    })));
    const brain={snapshot:async()=>snapshot,search,read:async (_s:string,p:string)=>{
        if(p.includes('broken')) throw Error('timeout');
        return {text,contentSha256:p.includes('tampered')?'x':contentSha256};
    }};
    const context={stores:new Map(),brain};
    expect(await taskBriefing(context,'test','slack-verify','Review schema')).toMatchObject({brainDelivery:'skipped',snapshot});
    expect(search).not.toHaveBeenCalled();
    const supplied=await taskBriefing(context,'test','github-review','schema');
    expect(supplied.brainDelivery).toBe('partial');
    expect(supplied.text).toContain('needs revalidation');
    expect(supplied.selected.map(s=>s.reference.path)).toEqual(['knowledge/schema.md']);
    expect((await taskBriefing(context,'test','github-review','React')).brainDelivery).toBe('no-match');
});
it('passes literal versions to the read-only pinned Brain command',async()=>{
    const snapshot='a'.repeat(40);
    const reader=new CommittedBrain('/fixture',async(_,args,options)=>{
        expect(options?.readOnly).toBe(true);
        expect(args.slice(-2)).toEqual(['--versions','react@19.0.0']);
        return JSON.stringify({version:1,snapshot,results:[]});
    });
    expect(await reader.search(snapshot,'react',5,['react@19.0.0'])).toEqual([]);
});
