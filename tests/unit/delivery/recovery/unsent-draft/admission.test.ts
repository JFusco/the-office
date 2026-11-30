import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../../support/fake-github';
import { saveEffect } from '../../support/marker-records';
import { stoppedDraft } from './fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

test.each(['prepared', 'uncertain', 'dispatching', 'verified', 'rejected'] as const)('refuses a prior candidate retry intent in %s', async status => {
    const f = await stoppedDraft();
    const id = `harness:${f.job.id}:push:${f.job.head}:retry-1`;
    saveEffect(f.store, f.job, id, 'git-push', status);
    await expect(f.admit()).rejects.toThrow();
    expect(f.job.status).toBe('blocked');
    expect(f.store.getEffect(id)?.status).toBe(status);
    expect(f.provider.filter(c => c.startsWith('git push'))).toEqual([]);
    expect(f.job.unsentDraftRecovery).toBeUndefined();
});

test('duplicate admissions bind the same original stopped job once', async () => {
    const f = await stoppedDraft();
    const [a,b] = await Promise.all([f.admit(), f.admit()]);
    expect(a).toEqual(b);
    expect(f.job).toMatchObject({ status: 'resuming-draft', stage: 'draft', unsentDraftRecovery: { originalStop: f.job.stop, input: f.input } });
    expect(f.job.stoppedCard?.phase).toBe('commented');
    expect(f.provider.filter(c => c.startsWith('git push'))).toEqual([]);
});

test('refuses a changed episode or target without disturbing the stopped job', async () => {
    const f = await stoppedDraft();
    f.job.stop!.releaseMarker!.diagnostic = 'another refusal';
    await expect(f.admit()).rejects.toThrow('original pre-dispatch');
    expect(f.job.status).toBe('blocked');
});

test('rejects candidate drift, release drift and a missing original worker claim', async () => {
    const f = await stoppedDraft();
    const approved = { ...f.input };
    f.input.target = f.input.published;
    await expect(f.admit()).rejects.toThrow();
    Object.assign(f.input, approved, { release: 'f'.repeat(40) });
    await expect(f.admit()).rejects.toThrow('verified serving release');
    Object.assign(f.input, approved, { worker: crypto.randomUUID() });
    await expect(f.admit()).rejects.toThrow('worker');
    expect(f.job.status).toBe('blocked');
});
