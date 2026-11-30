import { appendFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { integratePublishedTarget } from '../../../../../server/delivery/recovery/published-target/admit';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { publishedFixture } from './fixture';
import { cleanupFakes } from '../../support/fake-github';
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test('a transferred issue during draft preflight cannot authorize a push', async () => {
    const f = await publishedFixture();
    f.advance('first.md'); await f.admit(); await f.model(); await f.model();
    const id = `harness:${f.job.id}:push:${f.job.head}`;
    await f.run(async (p,args,opts) => {
        if (f.store.getEffect(id)?.status === 'dispatching') f.setOwner('another-human');
        return f.execute(p,args,opts);
    });
    expect(f.calls()).toBe(0);
    expect(f.store.getEffect(id)).toMatchObject({ status:'rejected',receipt:{kind:'refused-before-native'} });
    expect(f.job.publishedTargets![0].supersededAt).toBeUndefined();
    f.advance('second.md');
    await expect(f.admit()).rejects.toThrow();
});

test('moving the target during a prepared Effect retires that unsent head', async () => {
    const f = await publishedFixture();
    f.advance('first.md'); await f.admit(); await f.model(); await f.model();
    const old = f.job.head, id = `harness:${f.job.id}:push:${old}`;
    let moved = false;
    await f.run(async (p,args,opts) => {
        if (!moved && p === 'git' && args[0] === 'ls-remote' && f.store.getEffect(id)?.status === 'prepared') {
            moved = true;
            f.advance('second.md');
        }
        return f.execute(p,args,opts);
    });
    expect(moved).toBe(true); expect(f.calls()).toBe(0);
    expect(f.store.getEffect(id)).toMatchObject({status:'rejected',dispatchedAt:''});
    await f.admit(); await f.model(); await f.model(); await f.run();
    expect(f.calls()).toBe(1);
    expect(f.job.head).not.toBe(old);
    expect(f.job.stage,f.job.detail).toBe('prepare-pr');
});

test.each(['lost reply','verified revision'])('reopens the original conditional push and board move following %s',async scenario => {
    const f = await publishedFixture();
    f.advance('first.md'); const packet = f.packet(); await f.admit(packet); await f.model(); await f.model();
    const id = `harness:${f.job.id}:draft:${f.job.head}:in-review:lane:${f.job.stoppedCard!.route!.item}`;
    let interrupted = false;
    await f.run(async (p,args,opts) => {
        const result = await f.execute(p,args,opts);
        const query = p === 'gh' && args[1] === 'graphql' ? opts?.input || '' : '';
        if (!interrupted && f.store.getEffect(id)?.status === 'dispatching' &&
            (scenario === 'lost reply' ? query.includes('clientMutationId') : query.includes('updatedAt optionId') && !query.includes('clientMutationId'))) {
            interrupted = true;
            throw new Error('fixture response lost');
        }
        return result;
    });
    expect(interrupted).toBe(true);
    expect(f.store.getEffect(id)?.status).toBe('uncertain');
    const reopen = f.reopen(), job = reopen.delivery.jobs.find(j => j.id === f.job.id)!;
    const resume = () => integratePublishedTarget(reopen.store,job.key,packet,f.execute,() => f.replacement);
    if (scenario === 'lost reply') {
        await expect(resume()).rejects.toThrow('unverified');
        expect(reopen.store.getEffect(id)?.status).toBe('uncertain');
    } else {
        await resume();
        await claimedDelivery(reopen.store,job,() => new GitHubDelivery(reopen.store,reopen.engine,f.execute).step(job),false);
        expect(job.stage,job.detail).toBe('prepare-pr');
        expect(reopen.store.getEffect(id)?.status).toBe('verified');
    }
    expect(f.calls()).toBe(1); expect(f.writes()).toBe(1);
});

test('tampering with a native trace after a verified push stops a later grant',async () => {
    const f = await publishedFixture();
    f.advance('first.md'); await f.admit(); await f.model(); await f.model();
    await f.run(async(p,args,opts) => {
        const result = await f.execute(p,args,opts);
        if (p === 'git' && args[0] === 'push') f.advance('second.md');
        return result;
    });
    appendFileSync(resolve(f.root,'push-'+f.job.head,'git-trace.jsonl'),'changed');
    await expect(f.admit()).rejects.toThrow('verified push');
});

test.each(['outside','sealed'])('Sam must cite the sealed owned writer output, even with an earlier %s record',async cited => {
    const f = await publishedFixture();
    f.advance('first.md');
    await f.admit();
    await f.model(undefined,result => {
        result.evidence.unshift({...result.evidence[0],id:'external',path:'/unowned-check-output'});
    });
    expect(f.job.stage,f.job.detail).toBe('review');
    await f.model(undefined,result => {
        result.evidence = result.evidence.filter(e => e.kind !== 'checks' || (e.id === 'external') === (cited === 'outside'));
    });
    if (cited === 'outside') {
        expect(f.job.status).toBe('interrupted');
        expect(f.job.staleDraftRefresh?.reviewStep).toBeUndefined();
    } else {
        expect(f.job.stage,f.job.detail).toBe('draft');
        expect(f.job.staleDraftRefresh?.reviewStep).toBeTruthy();
    }
    expect(f.calls()).toBe(0);
});
