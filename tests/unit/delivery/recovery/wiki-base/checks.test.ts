import { afterEach, expect, test, vi } from 'vitest';
import { linkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { withAssignment } from '../../../../../server/workers/assignment-context';
import { createWikiChecks, originalWikiChecks, verifyWriterChecks } from '../../../../../server/delivery/recovery/wiki-base/checks';
import { conflictRefreshInstruction } from '../../../../../server/delivery/harness/stage-instructions';
import { cleanupFakes } from '../../support/fake-github';
import { fixture, NEW } from './fixture';
afterEach(()=>{vi.restoreAllMocks();cleanupFakes();});

test('only the assigned writer can create the new directory once and supply fresh checks',async()=>{
    const {f,admit,run,job,result,checks}=fixture(),{store}=f;
    await admit();
    await run(store.state.coordination!.requests![0]);
    job.status='working';
    const writer=store.claimWork({projectId:store.project.id,kind:'delivery',id:job.id},'developer',job.stage)!;
    expect(()=>createWikiChecks(store,job)).toThrow('claim');
    withAssignment(writer,'delivery',()=>{
        const dir=createWikiChecks(store,job);
        expect(dir).toContain(writer.id);
        expect(conflictRefreshInstruction(store.project,job,dir)).toContain(dir);
        expect(()=>createWikiChecks(store,job)).toThrow('EEXIST');
        const path=resolve(dir,'fresh.txt');
        const log={...result.evidence[0],commit:NEW,path,observedAt:store.clock.now().toISOString()};
        const verify=()=>verifyWriterChecks(store,job,{...result,commit:NEW,evidence:[log]});
        writeFileSync(path,'Checked the new merge');
        expect(verify).not.toThrow();
        log.path=resolve(dir,'reused.txt');
        linkSync(checks,log.path);
        expect(verify).toThrow('fresh nonempty');
    });
});

test.each(['worktree','branch','PR'])('the preserved result remains bound to its original %s',async fault=>{
    const {f,job,admit,run,result}=fixture();
    await admit();
    await run(f.store.state.coordination!.requests![0]);
    const verify=()=>originalWikiChecks(f.store,job,result.commit);
    expect(verify()).toBe(job.baseRefreshResume!.wikiBase!.originalChecks);
    if(fault==='worktree') job.worktree+='-another';
    if(fault==='branch') job.branch+='-another';
    if(fault==='PR') job.pr++;
    expect(verify).toThrow('original checked wiki step changed');
});
