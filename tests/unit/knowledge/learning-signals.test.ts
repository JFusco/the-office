import { expect, it } from 'vitest';
import { learningSignals } from '../../../server/knowledge/learning-signals';
import { knowledgeStore } from './knowledge-fixture';
it('separates legacy coverage, checks, repeat omissions and grouped sources', () => {
    const f = knowledgeStore();
    try {
        const k = f.store.state.knowledge!;
        const lesson = { scope:'project' as const,id:'x',revision:1 };
        k.exposures = ['2025','2026','2026'].map((at,i)=>({at,id:String(i),dispatchedAt:at,digest:'',stage:'review',selected:[],eligible:[lesson],
            omitted:[{...lesson,reason:'character-limit'},{...lesson,reason:'grouped'}],brainDelivery:i===1?'partial':undefined}));
        const subject = {kind:'job' as const,id:'a'};
        Object.assign(k.exposures[0], { subject, selected:[lesson] });
        k.followups = [{id:'a',key:'a',source:subject,owner:'Morgan',nextAction:'check',evidence:[],createdAt:'2024',updatedAt:'2026',
            disposition:'unresolved', fingerprint:'again', history:[
                {at:'2024', disposition:'unresolved',fingerprint:'again'},
                {at:'2025', disposition:'confirmed',fingerprint:'cleared'},
                {at:'2026', disposition:'needs-input',fingerprint:'again'},
                {at:'2026', disposition:'unresolved',fingerprint:'again'}
            ]}];
        k.checkSummaries = [{lesson,stage:'review',at:'2026',result:'contradicted',offered:true,cited:true}];
        expect(learningSignals(k,'2026','2027')).toMatchObject({repeatedStops:1,brain:{partial:1,unrecorded:1},checks:{confirmed:0,contradicted:1},frequentOmissions:[{lesson,count:2}]});
    } finally { f.close(); }
});
