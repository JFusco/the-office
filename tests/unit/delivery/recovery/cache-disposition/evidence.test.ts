import { afterEach, expect, test, vi } from 'vitest';
import { appendFileSync } from 'node:fs';
import { fixture } from './fixture';
import { commandRoute } from '../../../../../server/office/http/commands';
import { approvedDecision } from '../../../../../server/delivery/recovery/cache-disposition/decision';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { endCacheInvestigation } from '../../../../../server/delivery/recovery/cache-disposition/apply';
import { jobFingerprint } from '../../../../../server/delivery/recovery/cache-disposition/original';

afterEach(() => vi.restoreAllMocks());

test('the production HTTP command rejects synthetic evidence, wrong project and extra approval fields', async () => {
    const {f,body,execute} = await fixture();
    const call = (payload:unknown,project='accessibility-standards') => {
        const url = new URL('http://localhost/api/commands?project=' + project);
        return commandRoute(new Request(url,{method:'POST',body:JSON.stringify(payload)}),url,
            {store:f.store,engine:f.engine,offices:{fenced:()=>false},coordinator:{execute}} as never);
    };
    await expect(call(body)).rejects.toThrow('named December 2');
    const authority = approvedDecision(), real = {...body,workflowDisposition:{job:f.job.id,audit:authority.audit,stopAt:authority.stopAt}};
    await expect(call(real,'other')).rejects.toThrow();
    await expect(call({...real,approvedBy:'Joe'})).rejects.toThrow();
    f.job.workflowRecoveryAudits![0].id = authority.audit;
    await expect(call(real)).rejects.toThrow('Original stopped job');
    expect(execute).not.toHaveBeenCalled();
});

test.each(['changed stop','competing audit','forged digest','extra worker','native changed','worker result changed','uncertain effect','active owner'] as const)('rejects %s',async kind => {
    const {f,body,binding,approve,execute,owner,apply} = await fixture(); approve();
    if (kind === 'changed stop') f.job.detail += ' different failure';
    if (kind === 'competing audit') f.job.workflowRecoveryAudits!.push({...f.job.workflowRecoveryAudits![0],id:'later'});
    if (kind === 'forged digest') {
        f.job.workflowRecoveryAudits![0].cache.disposition = 'verified-empty';
        binding.jobDigest = jobFingerprint(f.job); // Independently exercise the v1 hash, behind the stop fingerprint.
    }
    if (kind === 'extra worker') f.store.state.workLog!.push({...f.work,id:'another',stage:'other'});
    if (kind === 'native changed') appendFileSync(f.nativePath,'\n');
    if (kind === 'worker result changed') appendFileSync(f.root + '/sessions/' + f.work.id + '/result.json',' ');
    if (kind === 'uncertain effect') {
        const e = {id:'effect',work:{projectId:f.store.project.id,kind:'delivery',id:f.work.sessionId},attemptId:f.work.id,status:'uncertain'};
        f.store.db.prepare('INSERT INTO effects(id,work_key,status,body) VALUES(?,?,?,?)').run(e.id,'other',e.status,JSON.stringify(e));
    }
    if (kind === 'active owner') owner.mockResolvedValue({complete:true,fresh:true,ownership:{status:'owned'}});
    await expect(apply()).rejects.toThrow();
    expect(f.store.state.workflowCacheDisposition).toBeUndefined(); expect(execute).not.toHaveBeenCalled();
    expect(body.workflowDisposition.audit).toBe(binding.audit);
});

test('ownership changing at final observation and a conflicting receipt leave the original follow-up active', async () => {
    const {f,approve,apply,owner,execute,body} = await fixture(); approve();
    owner.mockResolvedValueOnce({complete:true,fresh:true,ownership:{status:'clear'}})
        .mockResolvedValueOnce({complete:true,fresh:true,ownership:{status:'clear'}})
        .mockResolvedValueOnce({complete:true,fresh:true,ownership:{status:'active'}});
    await expect(apply()).rejects.toThrow('ownership');
    expect(f.store.state.workflowCacheDisposition).toBeUndefined();
    f.store.state.workflowCacheDisposition = {job:'other'} as never;
    execute.mockClear();
    await expect(endCacheInvestigation(new GitHubDelivery(f.store,f.engine,execute),body,'accessibility-standards',()=>false)).rejects.toThrow('conflicting');
    expect(execute).not.toHaveBeenCalled();
});

test('an unrelated empty alias does not bind another ticket’s Effect', async () => {
    const {f,apply,approve} = await fixture(); approve();
    const e = {id:'unrelated',work:{projectId:f.store.project.id,kind:'delivery',id:'different-job'},
        attemptId:'',target:'',payload:{item:''},status:'uncertain'};
    f.store.db.prepare('INSERT INTO effects(id,work_key,status,body) VALUES(?,?,?,?)').run(e.id,'different',e.status,JSON.stringify(e));
    await expect(apply()).resolves.toMatchObject({decisionBy:'Joe'});
    expect(f.store.db.prepare('SELECT status FROM effects WHERE id=?').get(e.id)?.status).toBe('uncertain');
});
