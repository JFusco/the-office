import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { saveEffect } from '../../support/marker-records';
import { staleDraft } from './fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test('one operator disposition retains the job, every spent attempt, the local candidate and the previous PR tip', async () => {
    const f = await staleDraft(), history = structuredClone(f.job.steps);
    await expect(f.oldAdmit()).rejects.toThrow();
    const [a,b] = await Promise.all([f.admit(),f.admit()]);
    expect(a).toEqual(b);
    expect(f.job.steps).toEqual(history);
    expect(f.job).toMatchObject({ head:f.input.head,status:'resuming-draft',stage:'update-base',stoppedCard:{phase:'commented'} });
    expect(f.job.unsentDraftRecovery).toBeUndefined();
    expect(f.state.remote[f.job.branch]).toBe(f.input.published);
    await expect(f.oldAdmit()).rejects.toThrow('separate');
});

test.each(['uncertain','verified','prepared'] as const)('prior %s push belongs to its own read-back',async status => {
    const f=await staleDraft();
    saveEffect(f.store,f.job,`harness:${f.job.id}:push:${f.job.head}`,'git-push',status);
    await expect(f.admit()).rejects.toThrow();
    expect(f.job.staleDraftRefresh).toBeUndefined();
});

test.each(['acceptance','worker','held-card','target','published','attempts','parents','spent receipt'] as const)('refuses changed %s at admission',async change => {
    const f=await staleDraft();
    switch(change) {
        case 'acceptance': f.job.stage='update-base'; break;
        case 'worker': f.input.worker=crypto.randomUUID(); break;
        case 'held-card': f.job.stoppedCard!.humanMoved=true; break;
        case 'target': f.state.targetTip=f.input.previousTarget; break;
        case 'published': f.state.remote[f.job.branch]=f.input.head; break;
        case 'attempts': f.job.steps.shift(); break;
        case 'spent receipt': {
            const effect=f.store.getEffect(`harness:${f.job.id}:push:${f.input.published}`)!;
            f.store.putEffect({...effect,receipt:{head:f.base}});
            break;
        }
        case 'parents': f.input.previousTarget=f.base; break;
    }
    await expect(f.admit()).rejects.toThrow();
    expect(f.job.staleDraftRefresh).toBeUndefined();
    expect(f.job.status).toBe('blocked');
});
