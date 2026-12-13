import { DatabaseSync } from 'node:sqlite';
import { onTestFinished } from 'vitest';
import { knowledgeStore } from '../knowledge/knowledge-fixture';
import { connectInitiative, controlAt, teamFor } from '../../../server/initiative/records';
import { changeTeam } from '../../../server/initiative/commands';
import type { Answer } from '../../../server/initiative/discussion';

export function fixture() {
    const {store,close,advance} = knowledgeStore();
    const db = new DatabaseSync(':memory:');
    onTestFinished(()=>{ close(); db.close(); });
    store.state.knowledge!.enabled = true;
    store.state.paused = false;
    connectInitiative(store,db);
    const now = ()=>store.clock.now().toISOString();
    const team = ()=>teamFor(store);
    const control = ()=>controlAt(db,store.clock.now());
    const change = (patch:object)=>changeTeam(store,db,{revision:team().revision,...patch});
    return {store,db,team,control,change,now,advance};
}
export const base='a'.repeat(40);
export const read=(_repo:string,args:string[])=>{
    if(args[0]==='rev-parse')return base;
    if(args[0]==='ls-tree')return '100644 blob '+base+'\tREADME.md\n100644 blob '+base+'\tsrc/secret.ts\n120000 blob '+base+'\tsrc/link.ts';
    if(args[0]==='show')return 'A sample guide. Bearer superprivatevalue';
    if(args[0]==='cat-file')return 'blob';
    throw Error('Unexpected read');
};
export const answer = (overrides:Partial<Answer>={}):Answer=>({
    question:'Where is the installation guide?',text:'The guide misses installation.',evidence:['README.md'],
    verdict:'support',invite:[],assignee:null,followUp:null,proposal:{
        category:'documentation',change:'Describe installation',benefit:'Faster onboarding',alternative:'Separate FAQ',
        risk:'Steps may change',criteria:['Follows documented setup'],reproduction:'Read the setup section',paths:['README.md'],
    },...overrides,
});
