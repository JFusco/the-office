import { expect, test } from 'vitest';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { artifact, digest } from '../../../../server/store/readback-evidence';
import { observeRecovery } from '../../../../server/knowledge/outcomes/validation-recovery';
import { knowledgeStore, job, result } from '../knowledge-fixture';
import type { WorkTime } from '../../../../src/shared';
test.each([true,false])('requires stopped and independent sessions and checks original bytes (altered %s)',altered=>{
    const f=knowledgeStore();
    try {
        const {store}=f,j=job(),log=resolve(store.dataRoot,'check'),path=resolve(store.dataRoot,'proof');
        writeFileSync(log,'output');
        const file=artifact(store,log);
        const assessment={outcome:'passed',checksVerified:true,completeNativeExecution:true,effectsVerified:true,commit:j.head,checkpointSha256:file.sha256};
        const r=result('validate',{commit:j.head});
        r.receipts.push({action:'validation-readback',verified:true,uncertain:false,target:'old',id:'id',detail:''});
        r.evidence.push({kind:'checks',commit:j.head,path:log,id:'id',summary:'',environment:'test',observedAt:'',url:''});
        j.steps.push({stage:'validate',result:r,workerId:'new',nativeResultSha256:digest(assessment)});
        store.state.workLog=[{id:'old',requestId:j.id,status:'failed',sessionId:'prior',stage:'github-validate'},
            {id:'new',requestId:j.id,status:'completed',sessionId:'prior',stage:'validation-readback'}] as WorkTime[];
        writeFileSync(path,JSON.stringify({assessment,originalWorkId:'old',originalSessionId:'prior',readerId:'new',
            readerSessionId:'next',evidenceDigests:[file]}));
        const read=()=>observeRecovery(store,j,'old','new',path,file.sha256);
        read();
        expect(store.state.knowledge!.observedActions??[]).toHaveLength(0);
        store.state.workLog[1].sessionId='next';
        if(altered) writeFileSync(log,'changed');
        read();read();
        expect(store.state.knowledge!.observedActions?.map(x=>x.result)).toEqual([altered?'contradicted':'confirmed']);
    } finally { f.close(); }
});
