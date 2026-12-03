import { afterEach, expect, test, vi } from 'vitest';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanupFakes } from '../../support/fake-github';
import { interrupted, type InterruptedProducer } from '../retained-candidate/fixture';
import { advanceFixture } from './advance-fixture';

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllEnvs(); cleanupFakes(); });

test.each(['wrong second parent', 'dirty', 'unreadable', 'racing head', 'two incomplete writers'])(
    'an owned failed integration keeps its ordinary stop without a receipt for %s', async scenario => {
        const options: InterruptedProducer = { duringRead: (f, _args, pass) => {
            if (scenario === 'unreadable') throw new Error('fixture unreadable checkout');
            if (scenario === 'racing head' && pass === 2) f.commit({'later.md':'changed'}, 'docs: different clean head');
            if (scenario === 'two incomplete writers' && pass === 1) {
                const failed = f.store.state.workLog!.at(-1)!;
                f.store.state.workLog!.push({...failed, id: crypto.randomUUID(), claimId: crypto.randomUUID(), sessionId: crypto.randomUUID()});
            }
        }};
        if (scenario === 'wrong second parent' || scenario === 'dirty') options.checkout = f => {
            if (scenario === 'wrong second parent') {
                const other = f.advance('wrong-target.md');
                f.git(['merge','--no-ff','-q','-m','wrong target',other]);
                return;
            }
            f.git(['merge','--no-ff','-q','-m','right target',f.state.targetTip]);
            writeFileSync(join(f.job.worktree,'untracked'), 'dirty');
        };
        const f = await interrupted(false, options);
        const saved = f.job.staleDraftRefresh!;
        expect(f.job).toMatchObject({stage: 'draft', status: 'interrupted', stop: saved.originalStop,
            detail: 'The admitted stale-draft continuation stopped. Morgan owns the saved worker and recovery details.'});
        expect(saved.failure).toEqual({at: f.store.clock.now().toISOString(), detail: 'Error: The original writer stopped after merging.'});
        expect(f.job.publishedTargets![0].failedCandidate).toBeUndefined();
    });

test.each(['job object', 'running claim'])('displacement of the %s during capture preserves the successor and suppresses the stale stop', async scenario => {
    const timestampsAtDisplacement: (string | undefined)[] = [];
    const f = await interrupted(false, {duringRead: (f, _args, pass) => {
        if (pass !== 2) return;
        const job = f.job;
        if (scenario === 'job object') {
            const index = f.store.state.coordination!.jobs!.indexOf(job);
            f.store.state.coordination!.jobs![index] = {...structuredClone(job), detail:'successor disposition'};
        } else {
            f.store.finishClaim(job.staleDraftRefresh!.writerClaim!, 'interrupted');
            f.store.claimWork({kind:'delivery', projectId:f.store.project.id, id:job.id}, 'successor', 'update-base', 'delivery');
            job.detail = 'successor disposition';
        }
        timestampsAtDisplacement.push(job.updatedAt);
    }});
    const successor = f.store.state.coordination!.jobs!.find(j => j.id === f.job.id)!;
    expect(successor.detail).toBe('successor disposition');
    expect(timestampsAtDisplacement).toHaveLength(1);
    expect(successor.updatedAt).toBe(timestampsAtDisplacement[0]);
    expect(successor.staleDraftRefresh!.failure).toBeUndefined();
    expect(successor.publishedTargets![0].failedCandidate).toBeUndefined();
});

test('an unbound assignment can leave a private merge but no independent failed-candidate receipt', async () => {
    const f = await advanceFixture({unbound: true});
    expect(f.job.staleDraftRefresh!.failure?.detail).toBe('Error: The original writer stopped after merging.');
    expect(f.job).toMatchObject({stage: 'draft', status: 'interrupted', stop: f.job.staleDraftRefresh!.originalStop});
    expect(f.postRejectionGit).toEqual([]);
    expect(f.episode.failedCandidate).toBeUndefined();
    expect(await f.call()).toMatchObject({observation: null, assessment: { evidence: 'unverified', reasons: expect.arrayContaining([expect.stringMatching(/Missing original.*bound writer/)]) }});
});

test.each(['missing-check', 'invalid-result', 'unterminated', 'generic-error', 'timeout', 'surviving-subprocesses'] as const)(
    'a completed or inconclusive native invocation cannot attest a failed private candidate (%s)', async nativeOutcome => {
        const f = await advanceFixture({nativeOutcome});
        const root = join(f.store.dataRoot, 'sessions', f.input.worker);
        const failure = JSON.parse(readFileSync(join(root, 'error.json'), 'utf8'));
        if (nativeOutcome === 'missing-check') expect(failure.error).toContain('bound writer must provide exact-head check output');
        if (nativeOutcome === 'invalid-result') expect(failure.error).not.toContain('The original writer stopped after merging.');
        expect(failure.nativeFailure).toBeUndefined();
        expect(existsSync(join(root, 'result.json'))).toBe(false);
        expect(existsSync(join(root, 'execution-completion.json'))).toBe(false);
        expect(f.episode.failedCandidate).toBeUndefined();
        expect(f.job).toMatchObject({stage:'draft', status:'interrupted', stop:f.job.staleDraftRefresh!.originalStop});
        expect(await f.call()).toMatchObject({observation:null, assessment:{evidence:'unverified'}});
    });
