import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { readAttemptedReturn } from '../../../../server/delivery/parking/read-return';
afterEach(cleanupFakes);
test('an attempted park return reads only its saved target and cannot start the next write', async () => {
    const f = fakeGitHub(),
        job = f.candidate({ status: 'blocked', parked: { published: true } as any }),
        key = 'release-comment:' + job.steps.length;
    const marker = 'Office release ' + job.id + ':' + job.steps.length,
        body = marker + ': returned',
        id = 'harness:' + job.id + ':' + key;
    const effect: any = {
        id,
        status: 'uncertain',
        operation: 'github-issue-comment',
        work: { id: job.id, kind: 'delivery', projectId: f.store.project.id },
        attemptId: job.id,
        dispatchedAt: '2026-11-01',
        target: f.issueUrl,
        authorization: 'office-harness',
        expectedState: { key },
        payload: { marker },
        receipt: null
    };
    f.store.putEffect(effect);
    const execute = async (_program: string, args: string[]) => {
        expect(args).toContain('--paginate');
        return JSON.stringify([[{ body, user: { login: 'JFusco' }, id: 7, html_url: f.issueUrl + '#issuecomment-7' }]]);
    };
    await expect(readAttemptedReturn(f.store, execute, job)).rejects.toThrow(/attributable/);
    effect.payload = { marker, body, author: 'JFusco' };
    f.store.putEffect(effect);
    await readAttemptedReturn(f.store, execute, job);
    expect(f.store.getEffect(id)?.status).toBe('verified');
    expect(f.store.getEffect('harness:' + job.id + ':release-lane:' + job.steps.length)).toBeUndefined();
});
