import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { expiredRefusal } from '../../../../../server/delivery/attempts/quota/expired-refusal';
import { cleanupFakes } from '../../support/fake-github';
import { expiredWriter } from './expired-writer';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test('binds actual transcript bytes, the stopped card and the preserved observation at the original time', async () => {
    const { f, job, file, work, login, now } = expiredWriter();
    await f.engine.agents.quota!.account(f.delivery.execute,job.worktree,now);
    const original = structuredClone(work.quotaRefusal);
    const first = expiredRefusal(f.delivery,job,work.id,login);
    expect(first.originalStop).toEqual(job.stop);
    expect(first.claim).toBe(work.claimId);
    writeFileSync(file,readFileSync(file,'utf8')+'\n');
    const changed = expiredRefusal(f.delivery,job,work.id,login);
    expect(changed.binding).not.toBe(first.binding);
    expect(changed.transcript).not.toBe(first.transcript);
    expect(work.quotaRefusal).toEqual(original);
});

test.each(['no transcript','different route','unknown metadata','assistant work','quota writer','claim','another assignment',
    'unconfirmed output','account mismatch','automatic deadline','earlier decision','budget spent','different stop'])(
    'requires evidence independent of the operator for %s', async fault => {
        const { f, job, work, login, file, now, dir } = expiredWriter();
        await f.engine.agents.quota!.account(f.delivery.execute,job.worktree,now);
        const lines = readFileSync(file,'utf8');
        if (fault === 'no transcript') rmSync(file);
        if (fault === 'different route') writeFileSync(file,lines.replace('"login"','"unknown"'));
        if (fault === 'unknown metadata') writeFileSync(file,lines+'\n{"type":"new-field"}');
        if (fault === 'assistant work') writeFileSync(file,'{"type":"assistant"}\n'+lines);
        if (fault === 'quota writer') work.quotaWriter = true;
        if (fault === 'claim') f.store.finishClaim(work.claimId!,'interrupted');
        if (fault === 'another assignment') f.store.state.workLog!.push({...work,id:crypto.randomUUID(),stage:'github-plan'});
        if (fault === 'unconfirmed output') writeFileSync(resolve(dir,'output-error.json'),'{}');
        if (fault === 'account mismatch') work.quotaRefusal!.account = '0'.repeat(64);
        if (fault === 'automatic deadline') vi.mocked(f.store.clock.now).mockReturnValue(new Date(Date.parse(work.endedAt)+6*3600000));
        const record = {workId:'earlier',stage:job.stage,accepted:job.head,abandoned:job.head,at:work.endedAt,ref:''};
        if (fault === 'earlier decision') job.writerRestarts = [{...record,quotaDecision:{
            proof:'x',target:'x',base:'x',claim:'x',transcript:'x',originalStop:job.stop!}}];
        if (fault === 'budget spent') job.writerRestarts = [record,record,record];
        if (fault === 'different stop') job.stop!.kind = 'transient';
        expect(()=>expiredRefusal(f.delivery,job,work.id,login)).toThrow();
    });
