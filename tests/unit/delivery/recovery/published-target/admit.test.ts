import { afterEach, expect, test, vi } from 'vitest';
import { publishedFixture } from './fixture';
import { cleanupFakes } from '../../support/fake-github';
afterEach(()=>{vi.restoreAllMocks();cleanupFakes();});

test('one operator disposition uses the old published receipt and ordinary update, review, publication and readiness',async()=>{
    const f=await publishedFixture();f.advance('first.md');
    const packet=f.packet(),before=structuredClone(f.job.unsentDraftRecovery);
    const [first,second]=await Promise.all([f.admit(packet),f.admit(packet)]);
    expect(first).toEqual(second);expect(f.job.publishedTargets).toHaveLength(1);
    expect(f.job.publishedTargets![0].previousDraft).toEqual(before);
    await f.model();expect(f.job.stage,f.job.detail).toBe('review');
    await f.model();expect(f.job.stage,f.job.detail).toBe('draft');
    await f.run();expect(f.job.stage,f.job.detail).toBe('prepare-pr');expect(f.calls()).toBe(1);
    expect(f.store.getEffect(packet.push)?.receipt).toEqual({head:f.initial});
    expect(f.store.getEffect(`harness:${f.job.id}:push:${f.job.head}`)).toMatchObject({status:'verified',payload:{expectedOld:f.initial}});
    await f.run();expect(f.job.stage,f.job.detail).toBe('lead-pr');
    const readiness=vi.spyOn(f.engine.agents,'run').mockImplementation(async role=>{
        expect(role).toBe('lead');
        return {...f.job.steps.filter(s=>s.stage==='review').at(-1)!.result, outcome:'blocked',
            summary:'Current PR verification still required.',blocker:'Document the new head.'} as never;
    });
    await f.run();expect(readiness).toHaveBeenCalledOnce();
    expect(f.job.steps.at(-1)).toMatchObject({stage:'lead-pr',result:{outcome:'blocked',commit:f.job.head}});
    expect(await f.admit(packet)).toEqual(first);expect(f.job.publishedTargets).toHaveLength(1);
});

test('a second advance during writer checks retains the completed merge for a later explicit target',async()=>{
    const f=await publishedFixture();f.advance('first.md');await f.admit();
    await f.model(()=>{f.advance('second.md');});
    expect(f.job.status,f.job.detail).toBe('interrupted');
    expect(f.job.publishedTargets![0].supersededAt).toBeTruthy();
    expect(f.calls()).toBe(0);const retained=f.job.head;expect(retained).not.toBe(f.initial);
    await f.admit();expect(f.job.staleDraftRefresh!.input.head).toBe(retained);
    await f.model();await f.model();await f.run();expect(f.job.stage,f.job.detail).toBe('prepare-pr');
    expect(f.job.publishedTargets).toHaveLength(2);expect(f.calls()).toBe(1);
});

test('changing ownership on a legacy PR leaves the issue with its human owner',async()=>{
    const f=await publishedFixture(); f.advance('first.md');f.setOwner('another-human');
    await expect(f.admit()).rejects.toThrow('human owner');
    f.setOwner('JFusco');await f.admit();f.setOwner('another-human');
    await f.model();expect(f.job.status).toBe('interrupted');expect(f.calls()).toBe(0);
});

test('settles the first new push on its own receipt after another target advance, then publishes only a distinct reviewed head',async()=>{
    const f=await publishedFixture();f.advance('first.md');
    await f.admit();await f.model();await f.model();
    const first=f.job.head;
    await f.run(async(p,args,opts)=>{
        const value=await f.execute(p,args,opts);
        if(p==='git' && args[0]==='push' && args.includes('--porcelain')) f.advance('second.md');
        return value;
    });
    expect(f.store.getEffect(`harness:${f.job.id}:push:${first}`)).toMatchObject({status:'verified',receipt:{head:first}});
    expect(f.job.publishedTargets![0].supersededAt,f.job.detail).toBeTruthy();expect(f.writes()).toBe(0);
    const next=f.packet();expect(next.published).toBe(first);
    await f.admit(next);await f.model();await f.model();await f.run();
    expect(f.job.stage,f.job.detail).toBe('prepare-pr');expect(f.calls()).toBe(2);expect(f.writes()).toBe(1);
});

test('a lost native response remains uncertain across restart even when the branch now shows the desired head',async()=>{
    const f=await publishedFixture();f.advance('first.md');const packet=f.packet();
    await f.admit(packet);await f.model();await f.model();
    await f.run(async(p,args,opts)=>{
        const value=await f.execute(p,args,opts);if(p==='git' && args[0]==='push' && args.includes('--porcelain')) throw new Error('lost native response');return value;
    });
    expect(f.calls()).toBe(1);expect(f.job.status).toBe('blocked');
    const recovered=f.reopen(), job=recovered.delivery.jobs.find(j=>j.id===f.job.id)!;
    const {integratePublishedTarget}=await import('../../../../../server/delivery/recovery/published-target/admit');
    await expect(integratePublishedTarget(recovered.store,job.key,packet,f.execute,()=>f.replacement)).rejects.toThrow('correlated forward-update');
    expect(f.calls()).toBe(1);expect(f.writes()).toBe(0);
});

test('a different stored review, a changed return revision and a rollback refuse original authority',async()=>{
    const f=await publishedFixture();f.advance('first.md');
    const packet=f.packet();await expect(f.admit({...packet,revision:'wrong'})).rejects.toThrow('revision');
    const original=f.job.steps.at(-1)!.result.summary;f.job.steps.at(-1)!.result.summary='changed';
    await expect(f.admit(packet)).rejects.toThrow('retained stage');f.job.steps.at(-1)!.result.summary=original;
    await f.admit(packet);
    const identity=await import('../../../../../server/office/release-identity');
    vi.mocked(identity.releaseIdentity).mockReturnValue({status:'unknown',reason:'rolled back'});
    await f.model();expect(f.job.status).toBe('interrupted');expect(f.calls()).toBe(0);
});
