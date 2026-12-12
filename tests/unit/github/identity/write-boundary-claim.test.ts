import { afterEach, expect, test } from 'vitest';
import { executeGitHubWrite } from '../../../../server/github/identity/write-boundary';
import { WriterRefused } from '../../../../server/store/effects';
import { appConfig, closeId, issueUrl, JOB, routeFixture, type RouteFixture } from './support/route-fixture';

let f: RouteFixture;
afterEach(() => f?.cleanup());

test('the strict App option refuses an unregistered operation before any fallback', async () => {
    f = routeFixture();
    const run = executeGitHubWrite(f.store, {
        id: 'unregistered', work: { projectId: f.store.project.id, kind: 'delivery', id: JOB.id },
        operation: 'not-registered', attemptId: 'one', authorization: 'fixture', target: 'unknown',
        payload: {}, expectedState: {}, preflight: async () => {}, dispatch: async () => true, verify: async () => true,
    }, { appOnly: { issuer: f.tokens, authorize: () => { throw Error('unexpected admission'); } } });
    await expect(run).rejects.toThrow('fixed App route');
    expect(f.store.getEffect('unregistered')).toBeUndefined();
});

test.each(['feature-assign','github-issue-assign'] as const)('a competing %s that appears in preflight prevents the other assignment from sending', async competing => {
    f = routeFixture();
    const other = competing === 'feature-assign' ? 'github-issue-assign' : 'feature-assign';
    const target = (operation: string) => operation === 'feature-assign' ? f.store.project.repository : issueUrl(5);
    const payload = (operation: string) => operation === 'feature-assign' ? { key: 'GH-5', operation: { kind: 'assign', payload: { assignees: ['bob'] } } } : { assignees: ['alice'] };
    const work = { projectId: f.store.project.id, kind: 'issue' as const, id: '5' };
    let writes = 0;
    await expect(executeGitHubWrite(f.store, { id: 'current', operation: other, work, attemptId: 'one', target: target(other),
        authorization: 'fixture', payload: payload(other), expectedState: {}, preflight: async () => {
            f.store.putEffect({ id: 'previous', operation: competing, work, attemptId: 'older', target: target(competing), authorization: 'fixture',
                payload: payload(competing), expectedState: {}, status: 'uncertain', dispatchedAt: 'sent', createdAt: '', verifiedAt: '', receipt: null, error: '', elapsedMs: null });
        }, dispatch: async () => { writes++; return {}; }, verify: async () => true })).rejects.toThrow('awaits read-back');
    expect(writes).toBe(0);
    expect(f.store.getEffect('current')).toMatchObject({ status: 'rejected', dispatchedAt: '' });
});

/** One issue close through the boundary, with a caller claim and a preflight hook; counts dispatches and claim calls. */
function close(issue: number, claim: () => string | undefined, preflight: () => void = () => {}) {
    const calls = { dispatched: 0, claimed: 0 };
    const run = executeGitHubWrite(f.store, {
        id: closeId(issue), work: { projectId: f.store.project.id, kind: 'delivery', id: JOB.id }, attemptId: JOB.id, operation: 'github-issue-close',
        target: issueUrl(issue), authorization: 'office-harness', payload: { issue }, expectedState: { key: `issue-close:${issue}` },
        preflight: async () => preflight(),
        claim: () => { calls.claimed++; return claim(); },
        dispatch: async () => { calls.dispatched++; return { issue, closed: true }; },
        verify: async () => true,
    }, { preState: async () => null });
    return { run, calls };
}

test('a caller claim runs after the writer checks and its refusal rejects the intent unsent', async () => {
    f = routeFixture();
    const refused = close(5, () => 'the caller refused at the claim');
    await expect(refused.run).rejects.toThrow(WriterRefused);
    expect(refused.calls).toEqual({ dispatched: 0, claimed: 1 });
    expect(f.store.getEffect(closeId(5))).toMatchObject({ status: 'rejected', dispatchedAt: '', error: 'the caller refused at the claim', writerRefusedAt: expect.any(String) });
    const admitted = close(6, () => undefined);
    await expect(admitted.run).resolves.toEqual({ issue: 6, closed: true });
    expect(admitted.calls).toEqual({ dispatched: 1, claimed: 1 });
});

test('a writer the route no longer authorizes is refused first: the caller claim is never asked', async () => {
    f = routeFixture();
    f.setConfig(appConfig({ 'issue-close': f.qualify(5) }));
    const { run, calls } = close(5, () => undefined, () => f.setConfig(undefined));
    await expect(run).rejects.toThrow(/the route now selects the operator/);
    expect(calls).toEqual({ dispatched: 0, claimed: 0 });
});
