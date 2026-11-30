import { afterEach, expect, test, vi } from 'vitest';
import { resolve } from 'node:path';
import { appendFileSync, unlinkSync } from 'node:fs';
import { GitHubDelivery } from '../../../../../server/delivery/pipeline/github-delivery';
import { claimedDelivery } from '../../../../fixtures/delivery-claim';
import { integratePublishedTarget } from '../../../../../server/delivery/recovery/published-target/admit';
import { publishedFixture } from './fixture';
import { cleanupFakes } from '../../support/fake-github';
afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['update-base','review'])('adopts the completed %s result on its retired worker claim after restart', async stage => {
    const f = await publishedFixture();
    f.advance('first.md');
    await f.admit();
    if (stage === 'review') await f.model();
    let checkpoint = structuredClone(f.job);
    await f.model(() => { checkpoint = structuredClone(f.job); });
    const expected = f.job.head;
    const idx = f.store.state.coordination!.jobs!.indexOf(f.job);
    f.store.state.coordination!.jobs![idx] = checkpoint;
    f.store.save();
    const reopened = f.reopen(), job = reopened.delivery.jobs.find(j => j.id === checkpoint.id)!;
    const engine = new GitHubDelivery(reopened.store,reopened.engine,f.execute);
    const model = vi.spyOn(reopened.engine.agents,'run');
    await claimedDelivery(reopened.store,job,() => engine.step(job),false);
    expect(job.stage,job.detail).toBe(stage === 'review' ? 'draft' : 'review');
    expect(job.head).toBe(expected);
    expect(model).not.toHaveBeenCalled();
    expect(f.calls()).toBe(0);
});

test('a re-read of an older review requires its persisted original stage claim',async () => {
    const f = await publishedFixture();
    f.advance('first.md');
    const id = f.job.staleDraftRefresh!.reviewClaim!;
    f.store.db.prepare('DELETE FROM work_claims WHERE id=?').run(id);
    await expect(f.admit()).rejects.toThrow('retired original delivery claim');
});

test('a target move after Effects claimed dispatch is positively recorded before Git and a new target can be integrated',async () => {
    const f = await publishedFixture();
    f.advance('first.md'); await f.admit(); await f.model(); await f.model();
    const id = `harness:${f.job.id}:push:${f.job.head}`;
    let moved = false;
    await f.run(async (p,args,opts) => {
        if (!moved && p === 'git' && args[0] === 'ls-remote' && f.store.getEffect(id)?.status === 'dispatching') {
            moved = true; f.advance('second.md');
        }
        return f.execute(p,args,opts);
    });
    expect(moved).toBe(true);
    expect(f.calls()).toBe(0);
    expect(f.store.getEffect(id)).toMatchObject({status:'rejected',receipt:{kind:'refused-before-native'}});
    const packet = f.packet(), reopened = f.reopen();
    await integratePublishedTarget(reopened.store,f.job.key,packet,f.execute,() => f.replacement);
    expect(reopened.delivery.jobs.find(j => j.id === f.job.id)?.publishedTargets).toHaveLength(2);
    expect(reopened.store.getEffect(id)?.status).toBe('rejected');
});

test('an interrupted copy of the native completion can be settled by its original durable positive return',async () => {
    const f = await publishedFixture();
    f.advance('first.md'); const packet = f.packet();
    await f.admit(packet); await f.model(); await f.model();
    const id = `harness:${f.job.id}:push:${f.job.head}`;
    await f.run(async (p,args,opts) => {
        if (p === 'git' && args[0] === 'ls-remote' && f.calls() > 0) throw new Error('read-back unavailable');
        return f.execute(p,args,opts);
    });
    const e = f.job.publishedTargets!.at(-1)!;
    expect(e.forwardResult?.effect).toBe(id);
    expect(f.store.getEffect(id)?.status).toBe('uncertain');
    // Restore the exact boundary after the SQL receipt commits and before the diagnostic file exists.
    unlinkSync(e.forwardProof!.path); delete e.forwardProof; f.store.save();
    const reopened = f.reopen();
    await integratePublishedTarget(reopened.store,f.job.key,packet,f.execute,() => f.replacement);
    expect(reopened.store.getEffect(id)).toMatchObject({status:'verified',receipt:{head:f.job.head}});
    expect(f.calls()).toBe(1);
});

test('a historical conditional publication rejects changed native evidence',async () => {
    const f = await publishedFixture();
    f.advance('first.md'); await f.admit(); await f.model(); await f.model();
    await f.run(async(p,args,opts) => {
        const result = await f.execute(p,args,opts);
        if (p === 'git' && args[0] === 'push') f.advance('second.md');
        return result;
    });
    appendFileSync(resolve(f.root,'push-'+f.job.head,'completion.json'),' ');
    await expect(f.admit()).rejects.toThrow('verified push');
});
