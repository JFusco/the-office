import { realpathSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { records, writeThread } from './attribution/records';
import { QuotaAttribution } from '../../../server/telemetry/quota-writer-attribution';
import { recordQuotaWriterSettings } from '../../../server/telemetry/record-quota-writer-settings';
import { codexAccounting } from '../../../server/telemetry/run-accounting';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';
import { digest } from '../../../server/store/readback-evidence';
import type { WorkTime } from '../../../src/shared';

afterEach(() => { cleanupFakes(); vi.unstubAllEnvs(); });
async function evidence(withGuardian = false) {
    const f = fakeGitHub(), cwd = f.repo, home = resolve(realpathSync(f.root),'native');
    const startedAt = '2026-11-30T13:00:00.000Z', session = crypto.randomUUID(), guardian = crypto.randomUUID();
    const result = {outcome:'passed',summary:'verified changes'};
    const writerRows = records(session,null).map(row => row.type === 'session_meta' ? {...row,payload:{...row.payload,cwd}} :
        row.payload.type === 'task_complete' ? {...row,payload:{...row.payload,last_agent_message:JSON.stringify(result)}} : row);
    const root = writeThread(home,startedAt,session,null,writerRows);
    if (withGuardian) writeThread(home,startedAt,guardian,session);
    const worker = {id:crypto.randomUUID(),claimId:crypto.randomUUID(),sessionId:session,provider:'codex',role:'developer',
        status:'completed',executionStatus:'completed',startedAt,requestedModel:'gpt-6-astra',requestedEffort:'high',
        quotaWriter:true,writerRouteSha256:'f'.repeat(64),accounting:await codexAccounting(home,session,startedAt,startedAt)} as WorkTime;
    (f.store.state.workLog ??= []).push(worker);
    return {...f,cwd,home,root,worker,result,startedAt,session,guardian,writerRows};
}
test.each([false,true])('records only verified original writer settings with guardian=%s',async guardian => {
    const f = await evidence(guardian);
    await recordQuotaWriterSettings(f.store,f.worker.id,f.home,f.worker.accounting!);
    const actual = await QuotaAttribution.read(f.worker,f.home);
    expect(f.worker.quotaSettingsSha256).toBe(digest(actual.receipt));
    expect(f.worker.observedModel).toBe('gpt-6-astra');
    expect(f.worker.observedEffort).toBe('high');
    expect(actual.matchesResult({...f.result})).toBe(true);
    expect(actual.receipt.guardian?.id ?? null).toBe(guardian ? f.guardian : null);
    expect(f.worker.accounting?.usage.observedModels).toEqual(guardian ? ['gpt-6-astra','codex-auto-review'] : ['gpt-6-astra']);
    rmSync(f.root); expect(() => actual.current()).toThrow();
});
test.each(['mixed writer','missing effort','unattributed child','unsaved output'])('refuses %s while keeping the original accounting',async fault => {
    const f=await evidence(), usage=structuredClone(f.worker.accounting?.usage);
    if (fault === 'unattributed child') {
        const child = records(f.guardian,f.session).map(row => row.type === 'session_meta' ?
            {...row,payload:{...row.payload,thread_source:'unrecognized'}} : row);
        writeThread(f.home,f.startedAt,f.guardian,f.session,child);
    }
    else writeThread(f.home,f.startedAt,f.session,null,f.writerRows.map(row => {
        if (row.type === 'turn_context' && fault !== 'unsaved output') return {...row,payload:{...row.payload,model:fault === 'mixed writer' ? 'gpt-6-sol' : 'gpt-6-astra',effort:fault === 'missing effort' ? undefined : 'high'}};
        if (row.type === 'event_msg' && row.payload.type === 'task_complete' && fault === 'unsaved output') return {...row,payload:{type:'task_complete',turn_id:row.payload.turn_id}};
        return row;
    }));
    f.worker.accounting = await codexAccounting(f.home,f.session,f.startedAt,f.startedAt);
    const billed = structuredClone(f.worker.accounting);
    await expect(recordQuotaWriterSettings(f.store,f.worker.id,f.home,f.worker.accounting!)).rejects.toThrow();
    expect(f.worker.quotaSettingsSha256).toBeUndefined(); expect(f.worker.accounting).toEqual(billed);
    expect(usage?.requests).toBe(1);
});
