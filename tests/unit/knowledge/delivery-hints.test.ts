import { expect,it } from 'vitest';
import { deliveryHints } from '../../../server/knowledge/delivery-hints';
import { knowledgeStore } from './knowledge-fixture';
import type { TicketJob } from '../../../src/shared';
it('uses exact diff paths and literal versions only and discards stale candidates',async()=>{
    const f=knowledgeStore();
    try {
        const job={stage:'review',head:'b'.repeat(40),candidateBase:'a'.repeat(40)} as TicketJob;
        const hints=await deliveryHints(f.store,job,'React rendering',async(_,args,options)=>{
            expect(options?.readOnly).toBe(true);
            if(args[0]==='show') return JSON.stringify({dependencies:{react:'19.1.0',next:'^15.0.0',private:'1.2.3'}});
            expect(args).toContain(job.candidateBase+'...'+job.head);
            return 'src/hero.tsx\0../elsewhere\0';
        });
        expect(hints).toEqual({topic:'React rendering',paths:['src/hero.tsx'],versions:['react@19.1.0']});
        expect(await deliveryHints(f.store,job,'x',async()=>{job.head='c'.repeat(40);return 'src/a\0'})).toEqual({});
    } finally { f.close(); }
});
