import { expect, test } from 'vitest';
import { writeFileSync, unlinkSync } from 'node:fs';
import { resolve } from 'node:path';
import { observeChecks, sealChecks } from '../../../../server/knowledge/outcomes/validation-checks';
import { knowledgeStore, job, result } from '../knowledge-fixture';
test.each(['confirmed','contradicted','unknown'])('records %s only from an accepted harness receipt',status=>{
    const f=knowledgeStore();
    try {
        const {store}=f, j=job(), r=result('validate',{commit:j.head}), dir=store.dataRoot;
        store.state.coordination!.jobs!.push(j);
        j.steps.push({stage:'validate',result:r});
        const runs=[{name:'unit',command:['unit'],exitCode:0}];
        writeFileSync(resolve(dir,'manifest.json'),JSON.stringify({commit:j.head,worktree:j.worktree,runs}));
        const path=resolve(dir,'unit.stdout.log');
        writeFileSync(path,'passed');
        writeFileSync(resolve(dir,'unit.stderr.log'),'');
        const accept=()=>observeChecks(store,{kind:'job',id:j.id},'event',r);
        accept();
        expect(store.state.knowledge!.observedActions??[]).toHaveLength(0);
        sealChecks(store,j,r,dir,runs,runs);
        if(status==='contradicted')writeFileSync(path,'altered');
        if(status==='unknown')unlinkSync(path);
        accept();accept();
        expect(store.state.knowledge!.observedActions?.map(a=>a.result)).toEqual([status]);
    } finally { f.close(); }
});
